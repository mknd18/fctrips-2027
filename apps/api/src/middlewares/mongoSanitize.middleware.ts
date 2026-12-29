import { Request, Response, NextFunction } from "express";
import mongoSanitize from "mongo-sanitize";

// Recursively sanitize objects, arrays, and primitives
function sanitizeObject<T>(obj: T): T {
  if (Array.isArray(obj)) {
    return obj.map((item) => sanitizeObject(item)) as unknown as T;
  }

  if (obj !== null && typeof obj === "object") {
    const sanitized = {} as T;
    for (const key of Object.keys(obj) as (keyof T)[]) {
      const value = obj[key];
      sanitized[key] = sanitizeObject(value) as T[keyof T];
    }
    return sanitized;
  }

  return mongoSanitize(obj) as T;
}

// Middleware function
const ExpressMongoSanitize = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  req.body = sanitizeObject(req.body);
  req.query = sanitizeObject(req.query);
  req.params = sanitizeObject(req.params);
  next();
};

export default ExpressMongoSanitize;
