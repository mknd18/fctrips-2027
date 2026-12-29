import Joi from "joi";
import { IPreferencesNewsletter } from "../types/NewsletterTypes";

export interface CreateNewsLetterSubscriberDto {
  email: string;
  name?: string;
  isActive: boolean;
  preferences: IPreferencesNewsletter;
  unsubscribedAt?: Date;
}

export const preferencesValidation = Joi.object<IPreferencesNewsletter>({
  blog: Joi.boolean().default(true).optional(),
  promotions: Joi.boolean().default(true).optional(),
});

export const createNewsletterSubscriberValidationSchema =
  Joi.object<CreateNewsLetterSubscriberDto>({
    email: Joi.string().email().required().messages({
      "string.empty": "Email is required",
      "string.email": "Invalid email format",
    }),
    name: Joi.string()
      .max(100)
      .messages({
        "string.max": "Name cannot exceed 100 characters",
      })
      .optional(),
  });
