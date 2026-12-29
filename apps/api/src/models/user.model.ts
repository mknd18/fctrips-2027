import mongoose, { Document } from "mongoose";
import bcrypt from "bcrypt";
import { IUser } from "../types/UserTypes";
import { EUserRole } from "../constants/application";
// import jwt, { Secret } from "jsonwebtoken";
// import config from "../config/config";
// import ms from "ms";

export interface IUserSchema extends IUser, Document {
  comparePassword: (candidatePassword: string) => Promise<boolean>;
  generateAccessToken: () => string;
  generateRefreshToken: () => string;
  createPasswordResetToken: () => string;
}

const UserSchema = new mongoose.Schema<IUserSchema>(
  {
    fullname: {
      type: String,
      minlength: 3,
      maxlength: 72,
      required: true,
    },
    email: {
      type: String,
      unique: true,
      required: true,
    },
    phone: {
      _id: false,
      isoCode: {
        type: String,
        required: true,
      },
      countryCode: {
        type: String,
        required: true,
      },
      internationalNumber: {
        type: String,
        required: true,
      },
    },
    timezone: {
      type: String,
      trim: true,
      required: true,
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
    role: {
      type: String,
      default: EUserRole.USER,
      enum: EUserRole,
      required: true,
    },
    accountConfirmation: {
      _id: false,
      status: {
        type: Boolean,
        default: false,
        required: true,
      },
      token: {
        type: String,
        required: true,
      },
      code: {
        type: String,
        required: true,
      },
      timestamp: {
        type: Date,
        default: null,
      },
    },
    passwordReset: {
      _id: false,
      token: {
        type: String,
        default: null,
      },
      expiry: {
        type: Number,
        default: null,
      },
      lastResetAt: {
        type: Date,
        default: null,
      },
    },
    lastLoginAt: {
      type: Date,
      default: null,
    },
    consent: {
      type: Boolean,
      required: true,
    },
    isBlocked: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

// Hash password before saving
UserSchema.pre<IUserSchema>("save", async function () {
  if (!this.isModified("password")) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Compare password with hashed password
UserSchema.methods.comparePassword = async function (
  candidatePassword: string,
): Promise<boolean> {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Generate access token
// UserSchema.methods.generateAccessToken = function (): string {
//   return jwt.sign(
//     {
//       id: this._id.toString(),
//       role: this.role,
//       fullname: this.fullname,
//       email: this.email,
//     },
//     config.ACCESS_TOKEN_SECRET as Secret,
//     { expiresIn: config.ACCESS_TOKEN_EXPIRY as ms.StringValue },
//   );
// };

// Generate Refresh Token
// UserSchema.methods.generateRefreshToken = function (): string {
//   return jwt.sign({ id: this._id }, config.REFRESH_TOKEN_SECRET as Secret, {
//     expiresIn: config.REFRESH_TOKEN_EXPIRY as ms.StringValue,
//   });
// };

// Generate Verification

export default mongoose.model<IUserSchema>("User", UserSchema);
