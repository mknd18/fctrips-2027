import { ECurrency } from "@/constants/package.constants";
import {
  EStatus,
  ELabel,
  ERoomType,
  EPackageCategoryNames,
  EPackageCategoryGroup,
  ETradeFairRegion,
  EOfferName,
  ETemplate,
  EIcon,
} from "./enums";
import { IPagination } from "./pagination";
import { PopulatedTag } from "./tag";
import { PopulatedAuthor } from "./user";

export interface ISlugParam {
  params: Promise<{ slug: string }>;
}

export interface ISimilarPackage {
  id: string;
  title: string;
  duration: string;
  price: string;
  image: string;
  link: string;
}

export interface IPackagePageProps {
  params: {
    params: Promise<{ slug: string }>;
  };
}

// export default async function Page({
//   params,
// }: {
//   params: Promise<{ slug: string }>
// }) {
//   const { slug } = await params
//   return <div>My Post: {slug}</div>
// }

export interface IPackageLayoutProps {
  packageData: IPackageData;
}

export interface IQuickEnquiryFormProps {
  packageId: string;
}

export interface ILocation {
  country: string;
  region: string;
  city: string;
  coordinates?: number[];
}

// Define types for populated Destination
export interface PopulatedDestinationInPackage {
  _id: string;
  name: string;
  slug: string;
  location: ILocation;
}

export interface IPackageHighlight {
  _id: string;
  name: string;
  caption?: string;
  description?: string;
  image: string;
}

export interface IItineraryItem {
  _id: string;
  day: string;
  title?: string;
  subheading?: string;
  description: string;
  eventThumbnail?: string;
  meals?: string;
  stay?: string;
  icons?: EIcon[];
  highlights?: string[];
  images?: string[];
}
export interface ITimelineDayProps {
  itineraryItem: IItineraryItem;
  index: number;
  isNotLastDay: boolean;
}

// export interface IPrice {
//   _id: string;
//   listPrice: number;
//   discountedPrice?: number;
//   currency: ECurrency;
//   priceNote?: string;
// }

// export interface IOccupancyPrice {
//   _id: string;
//   single?: IPrice;
//   double?: IPrice;
//   triple?: IPrice;
// }

export interface IPackageOffer {
  _id: string;
  name: EOfferName;
  discount: number;
  offerNote?: string;
  offerStartDate?: string;
  offerEndDate?: string;
}

export interface IPackageStay {
  _id: string;
  name: string;
  rating: number;
  description?: string;
  address?: string;
  images: string[];
  roomType: ERoomType;
}

export type TFlightTiming = {
  _id: string;
  airportCode: string;
  airportOrigin: string;
  airportName: string;
  time: string;
};

export interface IPackageFlight {
  _id: string;
  airlineName: string;
  airlineCode: string;
  airlineNumber: string;
  departFrom: TFlightTiming;
  arriveTo: TFlightTiming;
}

export interface IPackageCategory {
  _id: string;
  name: EPackageCategoryNames;
  grouping: EPackageCategoryGroup;
}

export interface ITradeFair {
  fairName: string;
  startsOn: string;
  endsOn: string;
  city: string;
  country: string;
  venue?: string;
  region: ETradeFairRegion;
  exhibitorsNote?: string;
}

export interface IPackageData<
  TDestination = PopulatedDestinationInPackage,
  TAuthor = PopulatedAuthor,
  TTags = PopulatedTag[]
> {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  durationNights: number;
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

  stay?: IPackageStay[];
  flight?: IPackageFlight[];

  price?: IPrice;
  occupancyPrice?: IOccupancyPrice;
  label?: ELabel;
  template: ETemplate;

  destination: TDestination;
  author: TAuthor;
  tags: TTags;
  seoTitle?: string;
  seoDescription?: string;
  status?: EStatus;

  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface IPackageAPIResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IPackageData;
  request: {
    ip: string;
    method: string;
    url: string;
  };
}

export interface IPackageListResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    result: {
      _id: string;
      title: string;
      slug: string;
      updatedAt: string;
    }[];
  };
  request: {
    ip: string;
    method: string;
    url: string;
  };
}

export interface PackageListResponseDto<
  TDestination = string | PopulatedDestinationInPackage,
  TTags = string[] | PopulatedTag[]
> {
  _id: string;
  name: string;
  title: string;
  slug: string;
  excerpt: string;
  durationNights: number;
  featuredImage?: string;
  packageCategory: IPackageCategory;
  tradeFair?: ITradeFair;
  inclusions?: string[];
  price?: IPrice;
  offer?: IPackageOffer;
  rating?: number;
  label?: ELabel;
  destination: TDestination;
  tags: TTags;
}

export interface IPackagePaginatedResponse {
  succcess: boolean;
  statusCode: number;
  message: string;
  data: {
    result: PackageListResponseDto<PopulatedDestinationInPackage>[];
    pagination: IPagination;
    nextCursor: string | null;
    hasMore: boolean;
  };
  request: {
    ip: string;
    method: string;
    url: string;
  };
}

// Pakcage Price Interface
export interface IPrice {
  listPrice: number;
  discountedPrice?: number;
  currency: ECurrency;
  priceNote?: string;
}

// Occupancy Price Interface
export interface IOccupancyPrice {
  single?: IPrice;
  double?: IPrice;
  triple?: IPrice;
}

/*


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
  icons?: EIcon[];
  highlights?: string[];
  images?: string[];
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

export interface IPackage {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  durationNights: number;
  featuredImage?: string;
  images?: string[];
  highlights?: IPackageHighlight[];

  itinerary: IItineraryItem[];
  inclusions?: string[];
  exclusions?: string[];
  termsAndConditions?: string[];
  packageCategory: IPackageCategory;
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


export interface IRelatedPackageBody {
  packageId: string;
  limit: number | 5;
}

*/

/** A package in a list that has trade fair details */
export type ITradeFairPackage =
  PackageListResponseDto<PopulatedDestinationInPackage> & {
    tradeFair: ITradeFair;
  };

/** What a trade fair card shows. Without hasPage there is no /package/[slug] */
export type ITradeFairPackageCard = Pick<
  ITradeFairPackage,
  | "_id"
  | "slug"
  | "title"
  | "featuredImage"
  | "inclusions"
  | "price"
  | "tradeFair"
> & { hasPage: boolean };
