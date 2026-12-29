import mongoose, { Document } from "mongoose";
import {
  INewsletterSubscriber,
  IPreferencesNewsletter,
} from "../types/NewsletterTypes";

interface INewsletterSubscriberDocument
  extends INewsletterSubscriber,
    Document {}

const PreferenceSchema = new mongoose.Schema<IPreferencesNewsletter>({
  blog: {
    type: Boolean,
    default: true,
  },
  promotions: {
    type: Boolean,
    default: true,
  },
  destinationSpecific: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Destination",
    index: true,
  },
});

const NewsletterSubscriberSchema =
  new mongoose.Schema<INewsletterSubscriberDocument>(
    {
      email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
      },
      name: { type: String },
      isActive: { type: Boolean, default: true },
      preferences: PreferenceSchema,
      unsubscribedAt: { type: Date },
    },
    { timestamps: true },
  );

// Indexes for better query performance
NewsletterSubscriberSchema.index({ email: 1, preferences: 1 });
NewsletterSubscriberSchema.index({ createdAt: -1 });

export const NewsletterSubscriber =
  mongoose.model<INewsletterSubscriberDocument>(
    "NewsletterSubscriber",
    NewsletterSubscriberSchema,
  );
