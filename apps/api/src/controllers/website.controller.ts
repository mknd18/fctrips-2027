import { NextFunction, Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import httpResponse from "../utils/httpResponse";
import config from "../config/config";

const configController = asyncHandler(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { WEBSITE } = config;
    httpResponse(req, res, 200, "Here is your website setup details", WEBSITE);
  },
);

export const welcomeController = asyncHandler(
  async (req: Request, res: Response, _next: NextFunction) => {
    httpResponse(req, res, 200, "Welcome to First Choice Trips (FCTRIPS) API");
  },
);

export default configController;
