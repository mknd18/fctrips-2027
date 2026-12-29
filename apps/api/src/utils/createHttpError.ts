import { Request } from "express";
import responseMessages from "../constants/responseMessages";
import config from "../config/config";
import { ApplicationEnvironment, LogEventsKey } from "../constants/application";
import logger from "../config/logger";
import AppError from "./appError";

export type HttpError = {
  success: boolean;
  statusCode: number;
  message: string;
  data: unknown;
  trace?: object | null;
  cause?: Error | null;
  timestamp?: string;
  request?: {
    ip?: string | null;
    method: string;
    url: string;
  };
};

const createHttpError = (
  err: Error | AppError,
  req: Request,
  errorStatusCode: number = 500,
): HttpError => {
  const errorObject: HttpError = {
    success: false,
    statusCode: errorStatusCode,
    message:
      err instanceof Error
        ? err.message || responseMessages.SOMETHING_WENT_WRONG
        : responseMessages.SOMETHING_WENT_WRONG,
    data: null,
    timestamp: new Date().toISOString(),
  };

  // Log
  logger.error(LogEventsKey.CONTROLLER_ERROR, {
    meta: errorObject,
  });

  if (config.ENV !== ApplicationEnvironment.PRODUCTION) {
    errorObject.request = {
      ip: req.ip || null,
      method: req.method,
      url: req.originalUrl,
    };
    errorObject.trace = err instanceof Error ? { error: err.stack } : null;
    errorObject.cause = err instanceof AppError ? err.cause : null;
  }

  return errorObject;
};

export default createHttpError;
