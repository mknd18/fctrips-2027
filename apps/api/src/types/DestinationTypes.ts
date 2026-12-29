import { Types } from "mongoose";
import { IUser } from "./UserTypes";
import { ITag } from "./TagTypes";
import { EStatus, EDestinationType, ECurrency } from "../constants/application";
import { PopulatedAuthor, PopulatedTag } from "./BlogTypes";

export interface IHighlight {
  name: string;
  caption: string;
  description: string;
  imgSrc: string;
}

export interface ILocation {
  country: string;
  region: string;
  city: string;
  coordinates?: number[];
}

export interface IThingsToCarry {
  title: string;
  list: string[];
}

export interface IPopularAttractionItem {
  name: string;
  description: string;
  image?: string; // Optional image for the attraction
  openingHours?: string; // Optional opening hours for the attraction
  entryFee?: string; // Optional entry fee for the attraction
}

export interface IFaqQnA {
  ques: string;
  ans: string;
}

export interface IFaq {
  title: string;
  list: IFaqQnA[];
}

export interface IDestination {
  name: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage?: string;
  images?: string[];
  highlights?: IHighlight[];
  currency?: ECurrency;
  weather?: string;
  popularAttractions?: IPopularAttractionItem[];
  bestTimeToVisit?: string;
  localLanguages?: string[];
  localCuisine?: string[];
  timeDifference?: string;
  location: ILocation;
  thingsToCarry?: IThingsToCarry;
  faq?: IFaq[];
  author: Types.ObjectId | IUser;
  tags: Types.ObjectId[] | ITag[];
  seoTitle?: string;
  seoDescription?: string;
  destinationType: EDestinationType;
  status: EStatus;
  isDeleted: boolean;
  deletedAt: Date | null;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Type for populated Destination document
export type PopulatedDestination = Omit<IDestination, "author" | "tags"> & {
  _id: Types.ObjectId;
  author: PopulatedAuthor;
  tags: PopulatedTag[];
};

// Define types for populated Author
export interface PopulatedDestinationShort {
  _id: Types.ObjectId;
  name: string;
  location: ILocation;
}

export interface IRelatedPackageBody {
  packageId: string;
  limit: number | 5;
}
