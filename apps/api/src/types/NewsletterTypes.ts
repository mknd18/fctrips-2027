import { Types } from "mongoose";
import { IDestination, PopulatedDestinationShort } from "./DestinationTypes";

export interface IPreferencesNewsletter {
  promotions?: boolean;
  blog?: boolean;
  destinationSpecific?: Types.ObjectId | IDestination;
}

export interface INewsletterSubscriber {
  email: string;
  name?: string;
  isActive: boolean;
  preferences?: IPreferencesNewsletter;
  unsubscribedAt?: Date;
}

export type CreateNewsletterSubscriber = Omit<
  INewsletterSubscriber,
  "isActive" | "unsubscribedAt"
>;
export type UpdateNewsletterSubscriber = Partial<CreateNewsletterSubscriber> & {
  isActive?: boolean;
};

export type PopulateNewsletterSubscriber = Omit<
  INewsletterSubscriber,
  "isActive" | "unsubscribedAt" | "preferences"
> & {
  _id: Types.ObjectId;
  preferences: {
    promotions?: boolean;
    blog?: boolean;
    destinationSpecific?: PopulatedDestinationShort;
  };
};
