import { ECurrency, EDestinationType } from "./enums";
import { PopulatedTag } from "./tag";
import { PopulatedAuthor } from "./user";

export interface IHighlight {
  _id: string;
  name: string;
  caption: string;
  description: string;
  imgSrc: string;
}

export interface ILocation {
  _id: string;
  country: string;
  region: string;
  city: string;
  coordinates?: number[];
}

export interface IThingsToCarry {
  _id: string;
  title: string;
  list: string[];
}

export interface IFaqQnA {
  _id: string;
  ques: string;
  ans: string;
}

export interface IFaq {
  _id: string;
  title: string;
  list: IFaqQnA[];
}

export interface IDestination {
  _id: string;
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
  bestTimeToVisit?: string;
  localLanguages?: string[];
  localCuisine?: string[];
  timeDifference?: string;
  location: ILocation;
  thingsToCarry?: IThingsToCarry;
  faq?: IFaq[];
  author: string | IUser;
  tags: string[] | ITag[];
  seoTitle?: string;
  seoDescription?: string;
  destinationType: EDestinationType;
  status: EStatus;
  isDeleted: boolean;
  deletedAt: string | null;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

// Type for populated Destination document
export type PopulatedDestination = Omit<IDestination, "author" | "tags"> & {
  _id: Types.ObjectId;
  author: PopulatedAuthor;
  tags: PopulatedTag[];
};

export interface IRelatedPackageBody {
  packageId: string;
  limit: number | 5;
}
