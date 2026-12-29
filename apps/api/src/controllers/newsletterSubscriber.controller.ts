import { NextFunction, Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { validateJoiSchema } from "../services/validation.service";
import {
  CreateNewsLetterSubscriberDto,
  createNewsletterSubscriberValidationSchema,
} from "../dto/newsletterSubscriber.dto";
import AppError from "../utils/appError";
import responseMessages from "../constants/responseMessages";
import { NewsletterSubscriber } from "../models/subscribe.model";
import httpResponse from "../utils/httpResponse";

export default {
  /** create newsletter subscriber */
  createNewsletterSubscriber: asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
      const { error, value } = validateJoiSchema<CreateNewsLetterSubscriberDto>(
        createNewsletterSubscriberValidationSchema,
        req.body,
      );

      if (error) {
        const errors = error.details.map((err) => ({
          field: err.path.join("."),
          message: err.message,
        }));

        return next(
          new AppError(responseMessages.VALIDATION_ERROR, 400, true, errors),
        );
      }

      // Prepare subscriber data with proper typing
      const createNewsletterSubscriberDto: CreateNewsLetterSubscriberDto = {
        ...value,
      };

      // Create subscriber with population in one operation
      const newsletterSubscriber = await NewsletterSubscriber.create(
        createNewsletterSubscriberDto,
      );
      const checkSubscriber = await NewsletterSubscriber.findById(
        newsletterSubscriber._id,
      ).lean();

      if (!checkSubscriber) {
        return next(new AppError("Newsletter Subscriber creation failed", 400));
      }

      const response = {
        _id: checkSubscriber._id,
        name: checkSubscriber.name,
        email: checkSubscriber.email,
        preferences: checkSubscriber.preferences,
        isActive: checkSubscriber.isActive,
      };

      return httpResponse(
        req,
        res,
        201,
        responseMessages.NEWSLETTER_SUBSCRIBER_CREATED,
        response,
      );
    },
  ),
};
