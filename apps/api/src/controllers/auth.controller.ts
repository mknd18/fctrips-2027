import { NextFunction, Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import httpResponse from "../utils/httpResponse";
import responseMessages from "../constants/responseMessages";
import {
  IChangePasswordRequestBody,
  IForgotPasswordRequestBody,
  ILoginUserRequestBody,
  IRegisterRequestBody,
  IResetPasswordRequestBody,
  IUser,
  IUserWithId,
} from "../types/UserTypes";
import {
  validateRegisterBody,
  validateJoiSchema,
  validateLoginBody,
  ValidateForgotPasswordBody,
  ValidateResetPasswordBody,
  ValidateChangePasswordBody,
} from "../services/validation.service";
import AppError from "../utils/appError";
import quicker from "../utils/quicker";
import User from "../models/user.model";
import { ApplicationEnvironment, EUserRole } from "../constants/application";
import config from "../config/config";
import {
  EmailJobData,
  ResetPasswordEmailData,
  WelcomeEmailData,
} from "../utils/emailTemplates";
import { addEmailQueue } from "../queues/emailQueue";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import {
  deleteRefreshToken,
  generateAccessToken,
  generateRefreshToken,
  getRefreshToken,
  IAccessTokenPayload,
  storeRefreshToken,
  verifyToken,
} from "../services/jwt.service";
import ms from "ms";
import { JwtPayload } from "jsonwebtoken";
import { AuthenticatedRequest } from "../middlewares/auth.middleware";

dayjs.extend(utc);

interface IRegisterRequest extends Request {
  body: IRegisterRequestBody;
}

interface IVerificationRequest extends Request {
  params: {
    token: string;
  };
  query: {
    code: string;
  };
}

interface ILoginRequest extends Request {
  body: ILoginUserRequestBody;
}

interface IForgotPasswordRequest extends Request {
  body: IForgotPasswordRequestBody;
}

interface IResetPasswordRequest extends Request {
  params: {
    token: string;
  };
  body: IResetPasswordRequestBody;
}

interface IChangePasswordRequest extends Request {
  authenticatedUser: IUserWithId;
  body: IChangePasswordRequestBody;
}

export default {
  register: asyncHandler(
    async (req: Request, res: Response, _next: NextFunction) => {
      const { body } = req as IRegisterRequest;

      // Validate Body
      const { value, error } = validateJoiSchema<IRegisterRequestBody>(
        validateRegisterBody,
        body,
      );

      if (error) throw new AppError("Validation Error", 422, true, error);

      const { fullname, email, phone, password, consent } = value;

      // Phone Validation
      const phoneData = quicker.parsePhoneNumber(`+${phone}`);

      if (
        !phoneData.countryCode ||
        !phoneData.isoCode ||
        !phoneData.internationalNumber
      ) {
        throw new AppError(responseMessages.INVALID_PHONE_NUMBER, 422);
      }

      const timezone = quicker.countryTimezone(phoneData.isoCode);
      if (!timezone?.length) {
        throw new AppError(responseMessages.INVALID_PHONE_NUMBER, 422);
      }

      // Check if User Already Exists
      const existingUser = await User.exists({ email });
      if (existingUser) {
        throw new AppError(responseMessages.ALREADY_EXIST("User", email), 403);
      }

      // * Preparing Object
      const payload: IUser = {
        fullname,
        password,
        email,
        phone: {
          countryCode: phoneData.countryCode,
          isoCode: phoneData.isoCode,
          internationalNumber: phoneData.internationalNumber,
        },
        accountConfirmation: {
          status: false,
          token: quicker.generateRandomId(),
          code: quicker.generateOtp(6),
          timestamp: null,
        },
        passwordReset: {
          token: null,
          expiry: null,
          lastResetAt: null,
        },
        lastLoginAt: null,
        role: EUserRole.USER,
        timezone: timezone[0].name,
        consent,
      };

      const user = new User(payload);
      await user.save();

      // Send Verification Email (Using Queue)
      await addEmailQueue({
        type: "verification",
        data: {
          mailto: user.email,
          subject: "Verify your email",
          fullname: user.fullname,
          verificationCode: user.accountConfirmation.code,
          verificationSlug: `${config.FRONTEND_URL}/verification/${user.accountConfirmation.token}?code=${user.accountConfirmation.code}`,
        },
      });

      httpResponse(req, res, 201, responseMessages.USER_CREATED_SUCCESSFULLY, {
        id: user.id,
        fullname: user.fullname,
        email: user.email,
      });
    },
  ),
  verification: asyncHandler(
    async (req: Request, res: Response, _next: NextFunction) => {
      const { params, query } = req as IVerificationRequest;

      const { token } = params;
      const { code } = query;

      // TODO
      // Fetch user by token
      const user = await User.findOne({
        "accountConfirmation.token": token,
        "accountConfirmation.code": code,
      });
      if (!user)
        throw new AppError(responseMessages.INVALID_ACCOUNT_TOKEN_OR_CODE, 400);

      // Check if account already verified
      if (user.accountConfirmation.status)
        return httpResponse(
          req,
          res,
          200,
          responseMessages.ACCOUNT_ALREADY_VERIFIED,
        );

      // Account verify
      user.accountConfirmation.status = true;
      user.accountConfirmation.timestamp = dayjs().utc().toDate();
      user.save();

      // Account confirmaton mail
      const welcomeEmailData: WelcomeEmailData = {
        id: user.id,
        mailto: user.email,
        subject: `Welcome to ${config.WEBSITE.brandName}`,
        fullname: user.fullname,
      };

      await addEmailQueue({ type: "welcome", data: welcomeEmailData });

      httpResponse(req, res, 200, responseMessages.USER_VERIFIED_SUCCESSFULLY, {
        id: user.id,
        fullname: user.fullname,
      });
    },
  ),
  login: asyncHandler(
    async (req: Request, res: Response, _next: NextFunction) => {
      // Validate and parse body
      const { body } = req as ILoginRequest;
      const { error, value } = validateJoiSchema<ILoginUserRequestBody>(
        validateLoginBody,
        body,
      );
      if (error) throw new AppError(responseMessages.INVALID_CREDENTIALS, 400);

      const { email, password } = value;

      // Find User and Select Password Field
      const user = await User.findOne({ email }).select("+password");
      if (!user || !(await user.comparePassword(password))) {
        throw new AppError(responseMessages.INVALID_CREDENTIALS, 400);
      }

      // Checked after the password, so a stranger cannot learn an account's state
      if (user.isBlocked) {
        throw new AppError(responseMessages.ACCOUNT_INACTIVE, 403);
      }
      if (!user.accountConfirmation.status) {
        throw new AppError(responseMessages.ACCOUNT_CONFIRMATION_REQUIRED, 403);
      }

      // Generate Tokens
      const accessToken = await generateAccessToken({
        id: user.id,
        // email: user.email,
        // fullname: user.fullname,
        // role: user.role,
      });
      const refreshToken = await generateRefreshToken(user.id);

      // Update Last Login and Store Refresh Token
      await Promise.all([
        storeRefreshToken(user.id, refreshToken),
        User.updateOne(
          { _id: user.id },
          { lastLoginAt: dayjs().utc().toDate() },
        ),
      ]);

      // Set Cookies Securely
      const DOMAIN = quicker.getDomainFromUrl(config.SERVER_URL);
      res.cookie("accessToken", accessToken, {
        path: "/api/v1",
        domain: DOMAIN,
        sameSite: "strict",
        maxAge: ms(config.ACCESS_TOKEN_EXPIRY as ms.StringValue),
        httpOnly: true,
        secure: config.ENV !== ApplicationEnvironment.DEVELOPMENT,
      });
      res.cookie("refreshToken", refreshToken, {
        path: "/api/v1",
        domain: DOMAIN,
        sameSite: "strict",
        maxAge: ms(config.REFRESH_TOKEN_EXPIRY as ms.StringValue),
        httpOnly: true,
      });

      return httpResponse(req, res, 200, responseMessages.SUCCESS);
    },
  ),
  forgotPassword: asyncHandler(
    async (req: Request, res: Response, _next: NextFunction) => {
      // 1. Parsing Body
      const { body } = req as IForgotPasswordRequest;

      // 2. Validate Body
      const { error, value } = validateJoiSchema<IForgotPasswordRequestBody>(
        ValidateForgotPasswordBody,
        body,
      );
      if (error) throw new AppError(responseMessages.INVALID_CREDENTIALS, 422);

      const { email } = value;

      // 3. Find User by Email Address
      const user = await User.findOne({ email });
      if (!user) throw new AppError(responseMessages.NOT_FOUND("user"), 404);

      // 4. Check if user account is confirmed
      if (!user.accountConfirmation.status)
        throw new AppError(responseMessages.ACCOUNT_CONFIRMATION_REQUIRED, 400);

      // 5. Password Reset token & expiry
      const token = quicker.generateRandomId();
      const expiry = quicker.generateResetPasswordExpiry(15);

      // 6. Update User
      user.passwordReset.token = token;
      user.passwordReset.expiry = expiry;

      await user.save();

      // 7. Send Email
      const resetLink = `${config.FRONTEND_URL}/reset-password/${token}`;
      const resetEmailData: ResetPasswordEmailData = {
        mailto: user.email,
        subject: "Account Password Reset Requested",
        fullname: user.fullname,
        resetLink,
      };

      await addEmailQueue({
        type: "resetPassword",
        data: resetEmailData,
      });

      httpResponse(req, res, 200, responseMessages.SUCCESS);
    },
  ),
  resetPassword: asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
      // Todo
      // * Body Parsing & Validation
      const { body, params } = req as IResetPasswordRequest;

      const { token } = params;
      const { error, value } = validateJoiSchema<IResetPasswordRequestBody>(
        ValidateResetPasswordBody,
        body,
      );
      if (error) return next(error);

      const { newPassword } = value;

      // * Fetch user by token
      const user = await User.findOne({
        "passwordReset.token": token,
      });

      if (!user) throw new AppError(responseMessages.NOT_FOUND("user"), 404);

      // * Check if user account is confirmed
      if (!user.accountConfirmation.status)
        throw new AppError(responseMessages.ACCOUNT_CONFIRMATION_REQUIRED, 400);

      // * Check expiry of the url
      const storedExpiry = user.passwordReset.expiry;
      const currentTimestamp = dayjs().valueOf();

      if (!storedExpiry)
        throw new AppError(responseMessages.INVALID_REQUEST, 400);

      if (currentTimestamp > storedExpiry)
        throw new AppError(responseMessages.EXPIRED_URL, 400);

      // * User update
      user.password = newPassword;

      user.passwordReset.token = null;
      user.passwordReset.expiry = null;
      user.passwordReset.lastResetAt = dayjs().utc().toDate();
      await user.save();

      // * Email send
      const emailData: EmailJobData = {
        type: "default",
        data: {
          mailto: user.email,
          fullname: user.fullname,
          subject: "Account Password Reset",
          message: `You account password has been reset successfully.`,
        },
      };

      await addEmailQueue(emailData);
      httpResponse(req, res, 200, responseMessages.SUCCESS);
    },
  ),
  changePassword: asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
      // Todo
      // * Body Parsing & Validation
      const { body, authenticatedUser } = req as IChangePasswordRequest;

      const { error, value } = validateJoiSchema<IChangePasswordRequestBody>(
        ValidateChangePasswordBody,
        body,
      );
      if (error) return next(error);

      // * Find User by id
      const user = await User.findById(authenticatedUser.id).select(
        "+password",
      );
      if (!user) throw new AppError(responseMessages.NOT_FOUND("user"), 404);

      const { newPassword, oldPassword } = value;

      // * Check if old password is matching with stored password
      const isPasswordMatching = await user.comparePassword(oldPassword);

      if (!isPasswordMatching)
        throw new AppError(responseMessages.INVALID_OLD_PASSWORD, 400);

      if (newPassword === oldPassword)
        throw new AppError(
          responseMessages.PASSWORD_MATCHING_WITH_OLD_PASSWORD,
          400,
        );

      // * User update
      user.password = newPassword;
      await user.save();

      // * Email Send
      const emailData: EmailJobData = {
        type: "default",
        data: {
          mailto: user.email,
          fullname: user.fullname,
          subject: "Password Changed",
          message: `You account password has been changed successfully.`,
        },
      };

      await addEmailQueue(emailData);

      httpResponse(
        req,
        res,
        201,
        "You account password has been changed successfully.",
      );
    },
  ),
  refreshToken: asyncHandler(
    async (req: Request, res: Response, _next: NextFunction) => {
      const { cookies } = req;

      const { refreshToken, accessToken } = cookies as {
        refreshToken: string | undefined;
        accessToken: string | undefined;
      };

      if (accessToken) {
        return httpResponse(req, res, 200, responseMessages.SUCCESS, {
          accessToken,
        });
      }

      if (!refreshToken)
        throw new AppError(responseMessages.UNAUTHORIZED_ACCESS, 401);

      let userId: null | string = null;
      const decoded = (await verifyToken(
        refreshToken,
        "refresh",
      )) as JwtPayload;

      userId = decoded._id;

      if (!userId)
        throw new AppError(responseMessages.UNAUTHORIZED_ACCESS, 401);

      const redisRefreshToken = await getRefreshToken(userId);

      if (!redisRefreshToken)
        throw new AppError(responseMessages.UNAUTHORIZED_ACCESS, 401);

      const user = await User.findById(userId);
      if (!user) throw new AppError(responseMessages.UNAUTHORIZED_ACCESS, 401);
      // const { id, email, fullname, role } = user;
      const { id } = user;

      const tokenPayload: IAccessTokenPayload = {
        id: id as string,
        // email,
        // fullname,
        // role,
      };
      const newAccessToken = await generateAccessToken(tokenPayload);
      const DOMAIN = quicker.getDomainFromUrl(config.SERVER_URL);

      // Generate new Access Token
      res.cookie("accessToken", newAccessToken, {
        path: "/api/v1",
        domain: DOMAIN,
        sameSite: "strict",
        maxAge: ms(config.ACCESS_TOKEN_EXPIRY as ms.StringValue),
        httpOnly: true,
        secure: !(config.ENV === ApplicationEnvironment.DEVELOPMENT),
      });

      return httpResponse(req, res, 200, responseMessages.SUCCESS, {
        accessToken,
      });
    },
  ),
  selfIdentification: asyncHandler(
    async (req: AuthenticatedRequest, res: Response, _next: NextFunction) => {
      httpResponse(req, res, 200, responseMessages.SUCCESS, req.user);
    },
  ),
  logout: asyncHandler(
    async (req: Request, res: Response, _next: NextFunction) => {
      const { cookies } = req;
      const { refreshToken } = cookies as {
        refreshToken: string | undefined;
      };
      if (!refreshToken)
        throw new AppError(responseMessages.UNAUTHORIZED_ACCESS, 401);

      let userId: null | string = null;
      const decoded = (await verifyToken(
        refreshToken,
        "refresh",
      )) as JwtPayload;

      userId = decoded._id;

      if (!userId)
        throw new AppError(responseMessages.UNAUTHORIZED_ACCESS, 401);

      await deleteRefreshToken(userId);

      const DOMAIN = quicker.getDomainFromUrl(config.SERVER_URL);

      // Cookies clear
      res.clearCookie("accessToken", {
        path: "/api/v1",
        domain: DOMAIN,
        sameSite: "strict",
        maxAge: ms(config.ACCESS_TOKEN_EXPIRY as ms.StringValue),
        httpOnly: true,
        secure: !(config.ENV === ApplicationEnvironment.DEVELOPMENT),
      });

      res.clearCookie("refreshToken", {
        path: "/api/v1",
        domain: DOMAIN,
        sameSite: "strict",
        maxAge: ms(config.REFRESH_TOKEN_EXPIRY as ms.StringValue),
        httpOnly: true,
        secure: !(config.ENV === ApplicationEnvironment.DEVELOPMENT),
      });

      httpResponse(req, res, 200, responseMessages.SUCCESS);
    },
  ),
};
