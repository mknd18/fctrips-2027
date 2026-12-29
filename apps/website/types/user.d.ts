import { EUserRole } from "./enums";

// export interface IUser {
//   fullname: string;
//   email: string;
//   phone: {
//     isoCode: string;
//     countryCode: string;
//     internationalNumber: string;
//   };
//   timezone: string;
//   password: string;
//   role: EUserRole;
//   accountConfirmation: {
//     status: boolean;
//     token: string;
//     code: string;
//     timestamp: Date | null;
//   };
//   passwordReset: {
//     token: string | null;
//     expiry: number | null;
//     lastResetAt: Date | null;
//   };
//   lastLoginAt: Date | null;
//   consent: boolean;
//   isBlocked?: boolean;
// }
// export interface IUserWithId extends IUserPayload {
//   id: string;
// }

// export interface IRefreshToken {
//   token: string;
// }

// export interface IRegisterRequestBody {
//   fullname: string;
//   email: string;
//   phone: string;
//   password: string;
//   consent: boolean;
// }

// export interface ILoginUserRequestBody {
//   email: string;
//   password: string;
// }

// export interface IDecryptedJwt extends JwtPayload {
//   userId: string;
// }

// export interface IForgotPasswordRequestBody {
//   email: string;
// }

// export interface IResetPasswordRequestBody {
//   newPassword: string;
// }

// export interface IChangePasswordRequestBody {
//   oldPassword: string;
//   newPassword: string;
//   confirmNewPassword: string;
// }

// Define types for populated Author

export interface PopulatedAuthor {
  _id: Types.ObjectId;
  fullname: string;
  email: string;
  role: EUserRole;
}
