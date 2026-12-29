import { Request, Response, NextFunction } from "express";
import logger from "../config/logger";
import { IAccessTokenPayload, verifyToken } from "../services/jwt.service";
import { EUserRole } from "../constants/application";
import AppError from "../utils/appError";
import responseMessages from "../constants/responseMessages";
import User from "../models/user.model";

/**
 * Extending Request type to include authenticated user.
 */
export interface AuthenticatedRequest extends Request {
  authenticatedUser?: IAccessTokenPayload;
  user?: {
    id: string;
    email: string;
    fullname: string;
    role: EUserRole;
  };
}

export interface Permission {
  role: EUserRole;
  allowedFields?: string[]; // Optional field restrictions
}

export const rolePermissions: Record<EUserRole, Permission> = {
  [EUserRole.ADMIN]: {
    role: EUserRole.ADMIN, // Full access
  },
  [EUserRole.EDITOR]: {
    role: EUserRole.EDITOR,
    allowedFields: ["title", "content"], // Can edit only certain fields
  },
  [EUserRole.USER]: {
    role: EUserRole.USER,
    allowedFields: ["title"], // Read-only access to specific fields
  },
  [EUserRole.MANAGER]: {
    role: EUserRole.MANAGER,
  },
  [EUserRole.WORKER]: {
    role: EUserRole.WORKER,
  },
};

/**
 * Authentication Middleware
 * Verifies the access token and attaches the authenticated user to the request object.
 */
const extractToken = (req: Request): string | null => {
  // Check multiple possible token locations
  const authHeader = req.headers.authorization;
  if (authHeader?.startsWith("Bearer ")) {
    return authHeader.split(" ")[1];
  }

  // Check cookies if using cookie-based auth
  if (req.cookies?.accessToken) {
    return req.cookies.accessToken;
  }

  return null;
};

// Cache for frequently accessed user data
const userCache = new Map<
  string,
  { role: EUserRole; email: string; fullname: string }
>();

// Authenticate User
export const authenticateUser = async (
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction,
) => {
  try {
    const token = extractToken(req);

    if (!token) {
      logger.warn("Authentication attempt without token", {
        meta: { path: req.path },
      });
      return next(new AppError(responseMessages.UNAUTHORIZED_ACCESS, 401));
    }

    // Verify access token
    const decoded = (await verifyToken(token, "access")) as IAccessTokenPayload;
    if (!decoded) {
      logger.warn("Invalid token provided", { path: req.path });
      return next(new AppError(responseMessages.INVALID_TOKEN, 401));
    }

    // Check cache first
    let user = userCache.get(decoded.id);

    if (!user) {
      // Fetch the user from the database with only necessary fields
      const dbUser = await User.findById(decoded.id).select(
        "role email fullname isBlocked",
      );

      if (!dbUser) {
        logger.warn(`User not found in database: ${decoded.id}`, {
          path: req.path,
        });
        return next(new AppError(responseMessages.NOT_FOUND("user"), 404));
      }

      if (dbUser.isBlocked) {
        logger.warn(`Attempt to access with inactive account: ${decoded.id}`, {
          path: req.path,
        });
        return next(new AppError(responseMessages.ACCOUNT_INACTIVE, 403));
      }

      user = {
        role: dbUser.role,
        email: dbUser.email,
        fullname: dbUser.fullname,
      };

      // Cache user data with TTL (could use Redis in production)
      userCache.set(decoded.id, user);
      setTimeout(() => userCache.delete(decoded.id), 15 * 60 * 1000); // 15 minute TTL
    }

    // Attach minimal necessary user data to request
    req.authenticatedUser = decoded;
    req.user = {
      id: decoded.id,
      email: user.email,
      fullname: user.fullname,
      role: user.role,
    };

    next();
  } catch (error) {
    logger.error("Authentication error", { meta: { error, path: req.path } });
    next(new AppError(responseMessages.UNAUTHORIZED_ACCESS, 401, true));
  }
};

/**
 * Authorization Middleware
 * Ensures the authenticated user has the required role(s).
 * @param {EUserRole[]} allowedRoles - Array of roles that can access the route.
 */
export const authorizeRoles = (...allowedRoles: EUserRole[]) => {
  return (req: AuthenticatedRequest, _res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        logger.warn("Authorization attempt without authentication", {
          path: req.path,
        });
        throw new AppError(responseMessages.AUTHENTICATION_REQUIRED, 401);
      }

      const { role } = req.user;

      if (!allowedRoles.includes(role)) {
        logger.warn(`Unauthorized role attempt: ${role} for ${allowedRoles}`, {
          path: req.path,
          userId: req.user.id,
        });
        return next(new AppError(responseMessages.ACCESS_DENINED, 403));
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};

// Utility function to clear user cache (e.g., on role change)
export const clearUserCache = (userId: string) => {
  userCache.delete(userId);
};
