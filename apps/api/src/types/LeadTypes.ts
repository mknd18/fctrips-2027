import { Types } from "mongoose";
import { IPackage, PopulatedPackage } from "./PackageTypes";
import {
  ELeadAction,
  ELeadSource,
  ELeadStatus,
  ERoomType,
} from "../constants/application";
import { IUser } from "./UserTypes";
import { PopulatedAuthor } from "./BlogTypes";

export interface IPhoneNumber {
  isoCode: string;
  countryCode: string;
  internationalNumber: string;
  nationalNumber?: string;
}

export interface ITravellerCount {
  adults: number;
  children?: number;
  infants?: number;
}

export interface IPackageQuery {
  duration?: string;
  travelDate?: Date;
  destination?: string;
  budget?: string;
  inclusions?: string[];
  exclusions?: string[];
  specialRequests?: string;
  preferredAirlines?: string[];
  preferredRoomType?: ERoomType;
  preferredMealType?: string;
  additionalServices?: string[];
  preferredActivities?: string[];
  preferredTransport?: string;
}

// geoLocation Interface
export interface IGeoLocation {
  loc?: string; // Latitude and Longitude as "lat,long"
  country?: string;
  state?: string;
  city?: string;
  postalCode?: string;
  ip?: string;
  timezone?: string;
  allowBrowserGeolocation?: boolean;
  browserCoordinates?: [number, number];
}

// Meta Information Interface
export interface IMetaInfo {
  browser?: string;
  os?: string;
  device?: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  userAgent?: string;
}

// Notes Interface
export interface INote {
  content: string;
  author: Types.ObjectId | IUser;
  createdAt?: Date;
}

export type PopulatedNote = Omit<INote, "author"> & {
  author: PopulatedAuthor;
};

// Lead Log Interface
export interface ILeadLog {
  action: ELeadAction | ELeadStatus;
  details?: string;
  author?: Types.ObjectId | IUser;
  previousStatus?: ELeadAction | ELeadStatus;
  leadStatus: ELeadAction | ELeadStatus;
  timestamp: Date;
}

export type PopulatedLeadLog = Omit<ILeadLog, "author"> & {
  author?: PopulatedAuthor;
};

export interface ILead {
  fullname: string;
  email: string;
  phone: IPhoneNumber;
  message?: string;
  travellerCount?: ITravellerCount;
  package?: Types.ObjectId | IPackage;
  packageQuery?: IPackageQuery;
  travelDate?: Date;
  geoLocation?: IGeoLocation;
  meta?: IMetaInfo;
  notes?: INote[];
  assigned?: Types.ObjectId | IUser;
  priority?: number;
  source: ELeadSource;
  logs: ILeadLog[];
  status: ELeadStatus;
  isDeleted: boolean;
  deletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export type PopulatedPackageForLead = Omit<
  PopulatedPackage,
  | "excerpt"
  | "content"
  | "itinerary"
  | "template"
  | "isDeleted"
  | "deletedAt"
  | "createdAt"
  | "updatedAt"
>;

export type PopulatedLead = Omit<
  ILead,
  "package" | "assigned" | "notes" | "logs"
> & {
  _id: Types.ObjectId;
  package?: PopulatedPackageForLead;
  assigned?: PopulatedAuthor;
  notes?: PopulatedNote[];
  logs: PopulatedLeadLog[];
};
// export type PopulatedLeadWithPackage = Omit<PopulatedLead, "package"> & {
//   package?: IPackage;
//   packageQuery?: IPackageQuery;
//   travelDate?: Date;
//   geoLocation?: IGeoLocation;
//   meta?: IMetaInfo;
//   travellerCount?: ITravellerCount;
//   phone: IPhoneNumber;
//   priority?: number;
//   source: ELeadSource;
//   status: ELeadStatus;
//   isDeleted: boolean;
//   deletedAt: Date | null;
//   createdAt: Date;
//   updatedAt: Date;
// };
