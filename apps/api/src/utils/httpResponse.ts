import { Request, Response } from "express";
import config from "../config/config";
import { ApplicationEnvironment } from "../constants/application";

export type HttpResponse = {
  succcess: boolean;
  statusCode: number;
  message: string;
  data: unknown;
  request?: {
    ip?: string | null;
    method: string;
    url: string;
  };
};

export default (
  req: Request,
  res: Response,
  responseStatusCode: number,
  responseMessage: string,
  data: unknown = null,
): void => {
  const response: HttpResponse = {
    succcess: true,
    statusCode: responseStatusCode,
    message: responseMessage,
    data,
    request: {
      ip: req.ip || null,
      method: req.method,
      url: req.originalUrl,
    },
  };

  // Log request information

  if (config.ENV == ApplicationEnvironment.PRODUCTION) {
    delete response.request;
  }

  res.status(responseStatusCode).json(response);
};
