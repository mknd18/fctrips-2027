import { Request, Response, NextFunction } from "express";
import createHttpError from "../utils/createHttpError";
import AppError from "../utils/appError";

/**
 * Global Error Handler Middleware
 */
const errorHandler = (
  err: Error | AppError,
  req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  let statusCode = 500;

  if (err instanceof AppError) {
    statusCode = err.statusCode;
  } else if (err instanceof SyntaxError && "body" in err) {
    statusCode = 400; // JSON Parsing Error
  } else if (err.name === "ValidationError") {
    statusCode = 422; // Schema Validation Error (e.g., Joi, Mongoose)
  } else if (err.name === "UnauthorizedError") {
    statusCode = 401; // JWT Authentication Error
  }

  const errorResponse = createHttpError(err, req, statusCode);

  res.status(errorResponse.statusCode).json(errorResponse);
};

export default errorHandler;

/*
// src/middleware/errorHandler.ts
import { Request, Response, NextFunction } from 'express';
import createHttpError from '../utils/createHttpError';
import { responseMessages } from '../constants/responseMessages';
import config from '../config/config';
import { ApplicationEnvironment } from '../constants/application';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Handle known AppError instances
  if (err instanceof AppError) {
    const httpError = createHttpError(err, req, err.statusCode);
    return res.status(err.statusCode).json(httpError);
  }

  // Handle Mongoose validation errors
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e: any) => ({
      field: e.path,
      message: e.message
    }));
    const httpError = createHttpError(
      new AppError(responseMessages.VALIDATION_ERROR, 400, true, errors),
      req,
      400
    );
    return res.status(400).json(httpError);
  }

  // Handle duplicate key errors
  if (err.name === 'MongoError' && err.code === 11000) {
    const httpError = createHttpError(
      new AppError(responseMessages.DUPLICATE_KEY_ERROR, 409),
      req,
      409
    );
    return res.status(409).json(httpError);
  }

  // Handle ObjectId errors
  if (err.name === 'CastError') {
    const httpError = createHttpError(
      new AppError(responseMessages.INVALID_ID, 400),
      req,
      400
    );
    return res.status(400).json(httpError);
  }

  // Handle other unexpected errors
  const httpError = createHttpError(
    new AppError(
      config.ENV === ApplicationEnvironment.PRODUCTION
        ? responseMessages.SOMETHING_WENT_WRONG
        : err.message,
      500,
      false
    ),
    req,
    500
  );

  return res.status(500).json(httpError);
};
*/
