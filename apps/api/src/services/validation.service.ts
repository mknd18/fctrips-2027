import joi from "joi";
import {
  IChangePasswordRequestBody,
  IForgotPasswordRequestBody,
  ILoginUserRequestBody,
  IRegisterRequestBody,
  IResetPasswordRequestBody,
} from "../types/UserTypes";
import { IRelatedPostsQuery } from "../types/BlogTypes";

export const validateRegisterBody = joi.object<IRegisterRequestBody, true>({
  fullname: joi.string().trim().min(3).max(72).required(),
  email: joi.string().email().required(),
  phone: joi.string().min(10).max(20).required(),
  password: joi.string().trim().min(6).max(24).required(),
  consent: joi.boolean().valid(true).required(),
});

export const validateLoginBody = joi.object<ILoginUserRequestBody, true>({
  email: joi.string().email().required(),
  password: joi.string().trim().min(6).max(24).required(),
});

export const ValidateForgotPasswordBody = joi.object<
  IForgotPasswordRequestBody,
  true
>({
  email: joi.string().email().trim().required(),
});

export const ValidateResetPasswordBody = joi.object<
  IResetPasswordRequestBody,
  true
>({
  newPassword: joi.string().min(8).max(24).trim().required(),
});

export const ValidateChangePasswordBody = joi.object<
  IChangePasswordRequestBody,
  true
>({
  oldPassword: joi.string().min(8).max(24).trim().required(),
  newPassword: joi.string().min(8).max(24).trim().required(),
  confirmNewPassword: joi
    .string()
    .min(8)
    .max(24)
    .trim()
    .valid(joi.ref("newPassword"))
    .required(),
});

export const validateRelatedPostsQuery = joi.object<IRelatedPostsQuery, true>({
  postId: joi.string().required(),
  limit: joi.number().required(),
});

export const validatePaginatedPostQueryParam = joi.object<
  {
    cursor?: string;
    limit?: string;
  },
  true
>({
  cursor: joi.string().default(null),
  limit: joi.string().default(10),
});

export const validateJoiSchema = <T>(schema: joi.Schema, value: unknown) => {
  const result = schema.validate(value);
  return {
    value: result.value as T,
    error: result.error,
  };
};
