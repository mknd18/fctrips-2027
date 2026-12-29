import { Types } from "mongoose";
import { IUser } from "./UserTypes";
import { IDestination, ILocation } from "./DestinationTypes";
import {
  ECurrency,
  EIcon,
  ELabel,
  EOfferName,
  EPackageCategoryGroup,
  EPackageCategoryNames,
  ERoomType,
  EStatus,
  ETemplate,
  ETradeFairRegion,
} from "../constants/application";
import { PopulatedAuthor, PopulatedTag } from "./BlogTypes";

export interface IPackageHighlight {
  name: string;
  caption?: string;
  description?: string;
  image: string;
}

export interface IItineraryItem {
  day: string;
  title?: string;
  subheading?: string;
  description: string;
  eventThumbnail?: string;
  stay?: string;
  meals?: string;
  icons?: EIcon[];
  highlights?: string[];
  images?: string[];
}

export interface IPrice {
  listPrice: number;
  discountedPrice?: number;
  currency: ECurrency;
  priceNote?: string;
}

export interface IOccupancyPrice {
  single?: IPrice;
  double?: IPrice;
  triple?: IPrice;
}

export interface IPackageOffer {
  name: EOfferName;
  discount: number;
  offerNote?: string;
  offerStartDate?: Date;
  offerEndDate?: Date;
}

export interface IPackageStay {
  name: string;
  rating: number;
  description?: string;
  address?: string;
  images: string[];
  roomType: ERoomType;
}

export type TFlightTiming = {
  airportCode: string;
  airportOrigin: string;
  airportName: string;
  time: Date;
};

export interface IPackageFlight {
  airlineName: string;
  airlineCode: string;
  airlineNumber: string;
  departFrom: TFlightTiming;
  arriveTo: TFlightTiming;
}

export interface IPackageCategory {
  name: EPackageCategoryNames;
  grouping: EPackageCategoryGroup;
}

export interface ITradeFair {
  fairName: string;
  startsOn: Date;
  endsOn: Date;
  city: string;
  country: string;
  venue?: string;
  region: ETradeFairRegion;
  exhibitorsNote?: string;
}

export interface IPackage {
  title: string;
  slug: string;
  // Drafts may leave these out; publishing requires them
  excerpt?: string;
  content?: string;
  durationNights?: number;
  featuredImage?: string;
  images?: string[];
  highlights?: IPackageHighlight[];

  itinerary: IItineraryItem[];
  inclusions?: string[];
  exclusions?: string[];
  termsAndConditions?: string[];
  packageCategory: IPackageCategory;
  tradeFair?: ITradeFair;
  offer?: IPackageOffer;
  rating?: number;

  seoTitle?: string;
  seoDescription?: string;

  stay?: IPackageStay[];
  flight?: IPackageFlight[];
  tags?: Types.ObjectId[];
  author: Types.ObjectId | IUser;
  destination: Types.ObjectId | IDestination;

  price?: IPrice;
  occupancyPrice?: IOccupancyPrice;

  label?: ELabel;
  template: ETemplate;
  status: EStatus;
  isDeleted: boolean;
  deletedAt: Date | null;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Define types for populated Destination
export interface PopulatedDestinationInPackage {
  _id: Types.ObjectId;
  name: string;
  slug: string;
  location: ILocation;
}

// Type for populated Package document
export type PopulatedPackage = Omit<
  IPackage,
  "destination" | "author" | "tags"
> & {
  _id: Types.ObjectId;
  destination: PopulatedDestinationInPackage;
  author: PopulatedAuthor;
  tags?: PopulatedTag[];
};

// export type PopulatedPackage = {
//   _id: Types.ObjectId;
//   title: string;
//   slug: string;
//   excerpt: string;
//   content: string;
//   durationNights: number;
//   featuredImage?: string;
//   images?: string[];
//   highlights?: IPackageHighlight[];
//   itinerary: IItineraryItem[];
//   inclusions?: string[];
//   exclusions?: string[];
//   termsAndConditions?: string[];
//   packageCategory: IPackageCategory;
//   offer?: IPackageOffer;
//   rating?: number;
//   stay?: IPackageStay[];
//   flight?: IPackageFlight[];
//   price?: IPrice;
//   occupancyPrice?: IOccupancyPrice;
//   label?: ELabel;
//   template: ETemplate;
//   // destination: PopulatedDestinationInPackage | Types.ObjectId;
//   author: PopulatedAuthor | Types.ObjectId;
//   tags?: (PopulatedTag | Types.ObjectId)[];
//   seoTitle?: string;
//   seoDescription?: string;
//   status: EStatus;
//   publishedAt?: Date;
//   createdAt: Date;
//   updatedAt: Date;
// } & {
//   _id: Types.ObjectId;
//   // destination: PopulatedDestinationInPackage;
//   author: PopulatedAuthor;
//   tags: PopulatedTag[];
// };

export interface IRelatedPackageBody {
  packageId: string;
  limit: number | 5;
}
