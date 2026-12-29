// src/dto/package.dto.ts
import Joi from "joi";
import { Types } from "mongoose";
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
import {
  IPackageFlight,
  IItineraryItem,
  IOccupancyPrice,
  IPackageOffer,
  IPackageCategory,
  IPackageHighlight,
  IPrice,
  IPackageStay,
  ITradeFair,
  // PopulatedDestinationInPackage,
  TFlightTiming,
  PopulatedDestinationInPackage,
} from "../types/PackageTypes";
import { PopulatedAuthor, PopulatedTag } from "../types/BlogTypes";

// Create DTO
export interface CreatePackageDto {
  title: string;
  slug?: string;
  excerpt?: string;
  content?: string;
  durationNights?: number;
  featuredImage?: string;
  images?: string[];
  highlights?: IPackageHighlight[];
  itinerary?: IItineraryItem[];
  inclusions?: string[];
  exclusions?: string[];
  termsAndConditions?: string[];
  packageCategory: IPackageCategory;
  tradeFair?: ITradeFair;
  offer?: IPackageOffer;
  rating?: number;

  stay?: IPackageStay[];
  flight?: IPackageFlight[];
  destination: string | Types.ObjectId;

  price?: IPrice;
  occupancyPrice?: IOccupancyPrice;
  label?: ELabel;
  template: ETemplate;

  author: string | Types.ObjectId;
  tags?: (string | Types.ObjectId)[];
  seoTitle?: string;
  seoDescription?: string;
  status?: EStatus;
}

// Update DTO
export interface UpdatePackageDto extends Partial<CreatePackageDto> {
  _id: Types.ObjectId;
  title?: string;
  content?: string;
  durationNights?: number;
  packageCategory?: IPackageCategory;
}

// Highlight Validation Schema
const highlightValidationSchema = Joi.object<IPackageHighlight>({
  name: Joi.string().required().max(50).messages({
    "string.empty": "Highlight name is required",
    "string.max": "Highlight name cannot exceed 50 characters",
  }),
  caption: Joi.string().optional().max(50).messages({
    "string.empty": "Highlight caption is required",
    "string.max": "Highlight caption cannot exceed 50 characters",
  }),
  description: Joi.string().optional().max(100).messages({
    "string.empty": "Highlight description is required",
    "string.max": "Highlight description cannot exceed 100 characters",
  }),
  image: Joi.string().required().messages({
    "string.empty": "Highlight image source is required",
  }),
});

// Itinerary Validation Schema
const itineraryValidationSchema = Joi.object<IItineraryItem>({
  day: Joi.string().required().max(15).messages({
    "string.empty": "Itinerary day is required",
    "string.max": "Itinerary day cannot exceed 15 characters",
  }),
  title: Joi.string().max(100).optional().messages({
    "string.max": "Itinerary title cannot exceed 100 characters",
  }),
  subheading: Joi.string().max(100).optional().messages({
    "string.max": "Itinerary subheading cannot exceed 100 characters",
  }),
  description: Joi.string().required().max(750).messages({
    "string.empty": "Itinerary description is required",
    "string.max": "Itinerary description cannot exceed 750 characters",
  }),
  meals: Joi.string().max(100).optional().messages({
    "string.max": "Meals cannot exceed 100 characters",
  }),
  stay: Joi.string().max(100).optional().messages({
    "string.max": "Itineray stay cannot exceed 100 characters",
  }),
  eventThumbnail: Joi.string().optional(),
  icons: Joi.array()
    .items(
      Joi.string()
        .valid(...Object.values(EIcon))
        .messages({
          "any.only": `Icon must be one of ${Object.values(EIcon).join(", ")}`,
        }),
    )
    .optional(),
  highlights: Joi.array()
    .items(
      Joi.string().max(50).messages({
        "string.max": "Each language cannot exceed 50 characters",
      }),
    )
    .optional(),
  images: Joi.array().items(Joi.string()).optional(),
}).options({ abortEarly: false });

// Package Category Validation Schema
const packageCategoryValidationSchema = Joi.object<IPackageCategory>({
  name: Joi.string()
    .required()
    .valid(...Object.values(EPackageCategoryNames))
    .default(EPackageCategoryNames.LEISURE)
    .messages({
      "any.only": `Category name must be one of ${Object.values(EPackageCategoryNames).join(", ")}`,
    }),
  grouping: Joi.string()
    .required()
    .valid(...Object.values(EPackageCategoryGroup))
    .default(EPackageCategoryGroup.INDIVIDUAL)
    .messages({
      "any.only": `Category group must be one of ${Object.values(EPackageCategoryGroup).join(", ")}`,
    }),
}).options({ abortEarly: false });

// Package Price Validation Schema
const packagePriceValidationSchema = Joi.object<IPrice>({
  listPrice: Joi.number().required().messages({
    "string.empty": "List Price is required",
  }),
  discountedPrice: Joi.number().optional(),
  currency: Joi.string()
    .valid(...Object.values(ECurrency))
    .default(ECurrency.INR)
    .messages({
      "any.only": `Currency must be one of ${Object.values(ECurrency).join(", ")}`,
    }),
  priceNote: Joi.string().optional(),
}).options({ abortEarly: false });

// Package Price as per occupancy Validation Schema
const packageOccupancyValidationSchema = Joi.object<IOccupancyPrice>({
  single: packagePriceValidationSchema
    .messages({
      "object.base": "Single occupency price must be an object",
    })
    .optional(),
  double: packagePriceValidationSchema
    .messages({
      "object.base": "Single occupency price must be an object",
    })
    .optional(),
  triple: packagePriceValidationSchema
    .messages({
      "object.base": "Single occupency price must be an object",
    })
    .optional(),
}).options({ abortEarly: false });

// Offer Validation Schema
const offerValidationSchema = Joi.object<IPackageOffer>({
  name: Joi.string()
    .valid(...Object.values(EOfferName))
    .required()
    .messages({
      "any.only": `Offer name must be one of ${Object.values(EOfferName).join(", ")}`,
    }),
  discount: Joi.number().required().messages({
    "number.empty": "Discount is required",
  }),
  offerNote: Joi.string().max(100).messages({
    "string.max": "Offer Nore cannot exceed 100 characters",
  }),
  offerStartDate: Joi.date().optional(),
  offerEndDate: Joi.date().optional(),
}).options({ abortEarly: false });

// Stay Validation Schema
const stayValidationSchema = Joi.object<IPackageStay>({
  name: Joi.string().required().max(100).messages({
    "string.empty": "Hotel name is required",
    "string.max": "Hotel name cannot exceed 100 characters",
  }),
  rating: Joi.number().required().max(5).messages({
    "number.empty": "Rating is required",
    "number.max": "Rating cannot greater than 5 characters",
  }),
  description: Joi.string()
    .max(100)
    .messages({
      "string.empty": "Name is required",
      "string.max": "Name cannot exceed 100 characters",
    })
    .optional(),
  address: Joi.string().max(100).messages({
    "string.max": "Address cannot exceed 100 characters",
  }),
  images: Joi.array().items(Joi.string()).optional(),
  roomType: Joi.string()
    .valid(...Object.values(ERoomType))
    .required()
    .messages({
      "any.only": `Room type must be one of ${Object.values(ERoomType).join(", ")}`,
    })
    .optional(),
}).options({ abortEarly: false });

// Flight Timing Validation Schema
const flightTimingValidationSchema = Joi.object<TFlightTiming>({
  airportCode: Joi.string().required().max(3).messages({
    "string.empty": "Airport Code is required",
    "string.max": "Airport code cannot exceed 3 characters",
  }),
  airportOrigin: Joi.string().required().max(25).messages({
    "string.empty": "Airport Origin is required",
    "string.max": "Airport Origin cannot exceed 25 characters",
  }),
  airportName: Joi.string().required().max(100).messages({
    "string.empty": "Airport name is required",
    "string.max": "Airport name cannot exceed 100 characters",
  }),
  time: Joi.date().required(),
}).options({ abortEarly: false });

// Flight Validation Schema
const flightValidationSchema = Joi.object<IPackageFlight>({
  airlineName: Joi.string().required().max(15).messages({
    "string.empty": "Airline name is required",
    "string.max": "Airline name cannot exceed 15 characters",
  }),
  airlineCode: Joi.string().required().max(5).messages({
    "string.empty": "Airline Code is required",
    "string.max": "Airline Code cannot exceed 5 characters",
  }),
  airlineNumber: Joi.string().required().max(5).messages({
    "string.empty": "Airline Number is required",
    "string.max": "Airline Number cannot exceed 5 characters",
  }),
  departFrom: flightTimingValidationSchema.required().messages({
    "object.base": "arriveTo must be an object",
  }),
  arriveTo: flightTimingValidationSchema.required().messages({
    "object.base": "arriveTo must be an object",
  }),
}).options({ abortEarly: false });

// Trade Fair Validation Schema
const tradeFairValidationSchema = Joi.object<ITradeFair>({
  fairName: Joi.string().required().max(100),
  startsOn: Joi.date().iso().required(),
  endsOn: Joi.date().iso().min(Joi.ref("startsOn")).required().messages({
    "date.min": "The fair cannot end before it starts",
  }),
  city: Joi.string().required().max(50),
  country: Joi.string().required().max(50),
  venue: Joi.string().max(150).optional(),
  region: Joi.string()
    .valid(...Object.values(ETradeFairRegion))
    .default(ETradeFairRegion.GLOBAL),
  exhibitorsNote: Joi.string().max(50).optional(),
}).options({ abortEarly: false });

const slugValidationSchema = Joi.string()
  .max(150)
  .pattern(/^[a-z0-9]+(-[a-z0-9]+)*$/)
  .messages({
    "string.pattern.base":
      "Slug can only have lowercase letters, numbers and single hyphens",
  });

export const createPackageValidationSchema = Joi.object<CreatePackageDto>({
  title: Joi.string().required().max(100).messages({
    "string.empty": "Title is required",
    "string.max": "Title cannot exceed 100 characters",
  }),
  // Only publishing requires excerpt, content, durationNights and itinerary.
  // The package model checks that.
  slug: slugValidationSchema.optional(),
  excerpt: Joi.string().max(200).messages({
    "string.empty": "Excerpt is required",
    "string.max": "Excerpt cannot exceed 200 characters",
  }),
  content: Joi.string().messages({
    "string.empty": "Content is required",
  }),
  durationNights: Joi.number().messages({
    "string.empty": "Duration is required (Night-number)",
  }),
  featuredImage: Joi.string().optional(),
  images: Joi.array()
    .items(Joi.string())
    .messages({
      "array.base": "Images must be an array",
    })
    .optional(),
  highlights: Joi.array()
    .items(highlightValidationSchema)
    .messages({
      "array.base": "Highlights must be an array",
    })
    .optional(),
  itinerary: Joi.array().items(itineraryValidationSchema).messages({
    "array.base": "Itinerary must be an array",
  }),
  inclusions: Joi.array()
    .items(Joi.string())
    .messages({
      "array.base": "Inclusions must be an array",
    })
    .optional(),
  exclusions: Joi.array()
    .items(Joi.string())
    .messages({
      "array.base": "Exclusions must be an array",
    })
    .optional(),
  termsAndConditions: Joi.array()
    .items(Joi.string())
    .messages({
      "array.base": "Terms and Conditions must be an array",
    })
    .optional(),

  packageCategory: packageCategoryValidationSchema.required().messages({
    "object.base": "packageCategory must be an object",
  }),
  tradeFair: tradeFairValidationSchema.optional(),
  offer: offerValidationSchema
    .messages({
      "object.base": "Offer must be an object",
    })
    .optional(),
  rating: Joi.number().optional(),

  stay: Joi.array()
    .items(
      stayValidationSchema.messages({
        "object.base": "Stay must be an object",
      }),
    )
    .optional(),
  flight: flightValidationSchema
    .messages({
      "object.base": "Flight must be an object",
    })
    .optional(),

  destination: Joi.string().hex().length(24).required().messages({
    "string.hex": "Destination ID must be a valid MongoDB ID",
    "string.length": "Destination ID must be 24 characters",
  }),
  price: packagePriceValidationSchema.messages({
    "object.base": "Price must be an object",
  }),
  occupancyPrice: packageOccupancyValidationSchema.messages({
    "object.base": "Occupancy price must be an object",
  }),
  label: Joi.string()
    .valid(...Object.values(ELabel))
    .messages({
      "any.only": `Label must be one of ${Object.values(ELabel).join(", ")}`,
    })
    .optional(),
  template: Joi.string()
    .valid(...Object.values(ETemplate))
    .default(ETemplate.DEFAULT)
    .messages({
      "any.only": `Template must be one of ${Object.values(ETemplate).join(", ")}`,
    }),
  tags: Joi.array()
    .items(Joi.string().hex().length(24))
    .messages({
      "string.hex": "Each tag ID must be a valid MongoDB ID",
      "string.length": "Each tag ID must be 24 characters",
    })
    .optional(),
  seoTitle: Joi.string()
    .max(100)
    .messages({
      "string.max": "SEO title cannot exceed 100 characters",
    })
    .optional(),
  seoDescription: Joi.string()
    .max(200)
    .messages({
      "string.max": "SEO description cannot exceed 200 characters",
    })
    .optional(),
  status: Joi.string()
    .valid(...Object.values(EStatus))
    .default(EStatus.DRAFT)
    .messages({
      "any.only": `Status must be one of ${Object.values(EStatus).join(", ")}`,
    }),
}).options({ abortEarly: false });

export const updatePackageValidationSchema = Joi.object<CreatePackageDto>({
  title: Joi.string()
    .max(100)
    .messages({
      "string.empty": "Title is required",
      "string.max": "Title cannot exceed 100 characters",
    })
    .optional(),
  slug: slugValidationSchema.optional(),
  excerpt: Joi.string()
    .max(200)
    .messages({
      "string.empty": "Excerpt is required",
      "string.max": "Excerpt cannot exceed 200 characters",
    })
    .optional(),
  content: Joi.string()
    .messages({
      "string.empty": "Content is required",
    })
    .optional(),
  durationNights: Joi.number()
    .messages({
      "string.empty": "Duration is required (Night-number)",
    })
    .optional(),
  featuredImage: Joi.string().optional(),
  images: Joi.array().items(Joi.string()).optional(),
  highlights: Joi.array()
    .items(highlightValidationSchema)
    .messages({
      "array.base": "Highlights must be an array",
    })
    .optional(),
  itinerary: Joi.array()
    .items(itineraryValidationSchema)
    .messages({
      "array.base": "Itinerary must be an array",
    })
    .optional(),
  inclusions: Joi.array()
    .items(Joi.string())
    .messages({
      "array.base": "Inclusions must be an array",
    })
    .optional(),
  exclusions: Joi.array()
    .items(Joi.string())
    .messages({
      "array.base": "Exclusions must be an array",
    })
    .optional(),
  termsAndConditions: Joi.array()
    .items(Joi.string())
    .messages({
      "array.base": "Terms and Conditions must be an array",
    })
    .optional(),

  packageCategory: packageCategoryValidationSchema
    .messages({
      "object.base": "packageCategory must be an object",
    })
    .optional(),
  tradeFair: tradeFairValidationSchema.optional(),
  offer: offerValidationSchema
    .messages({
      "object.base": "Offer must be an object",
    })
    .optional(),
  rating: Joi.number().optional(),

  stay: Joi.array()
    .items(
      stayValidationSchema.messages({
        "object.base": "Stay must be an object",
      }),
    )
    .optional(),
  flight: flightValidationSchema
    .messages({
      "object.base": "Flight must be an object",
    })
    .optional(),

  destination: Joi.string()
    .hex()
    .length(24)
    .messages({
      "string.hex": "Destination ID must be a valid MongoDB ID",
      "string.length": "Destination ID must be 24 characters",
    })
    .optional(),
  price: packagePriceValidationSchema
    .messages({
      "object.base": "Price must be an object",
    })
    .optional(),
  occupancyPrice: packageOccupancyValidationSchema
    .messages({
      "object.base": "Occupancy price must be an object",
    })
    .optional(),
  label: Joi.string()
    .valid(...Object.values(ELabel))
    .messages({
      "any.only": `Label must be one of ${Object.values(ELabel).join(", ")}`,
    })
    .optional(),
  template: Joi.string()
    .valid(...Object.values(ETemplate))
    .messages({
      "any.only": `Template must be one of ${Object.values(ETemplate).join(", ")}`,
    })
    .optional(),
  tags: Joi.array()
    .items(Joi.string().hex().length(24))
    .messages({
      "string.hex": "Each tag ID must be a valid MongoDB ID",
      "string.length": "Each tag ID must be 24 characters",
    })
    .optional(),
  seoTitle: Joi.string()
    .max(100)
    .messages({
      "string.max": "SEO title cannot exceed 100 characters",
    })
    .optional(),
  seoDescription: Joi.string()
    .max(200)
    .messages({
      "string.max": "SEO description cannot exceed 200 characters",
    })
    .optional(),
  status: Joi.string()
    .valid(...Object.values(EStatus))
    .messages({
      "any.only": `Status must be one of ${Object.values(EStatus).join(", ")}`,
    })
    .optional(),
}).options({ abortEarly: false });

// Response DTOs
export interface PackageResponseDto<
  TDestination = Types.ObjectId | PopulatedDestinationInPackage,
  TAuthor = Types.ObjectId | PopulatedAuthor,
  TTags = Types.ObjectId[] | PopulatedTag[],
> {
  _id: Types.ObjectId;
  title: string;
  slug: string;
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

  stay?: IPackageStay[];
  flight?: IPackageFlight[];

  price?: IPrice;
  occupancyPrice?: IOccupancyPrice;
  label?: ELabel;
  template: ETemplate;

  destination: TDestination;
  author: TAuthor;
  tags?: TTags;
  seoTitle?: string;
  seoDescription?: string;
  status?: EStatus;

  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface PackageListResponseDto<
  TDestination = Types.ObjectId | PopulatedDestinationInPackage,
  TTags = Types.ObjectId[] | PopulatedTag[],
> {
  _id: Types.ObjectId;
  name: string;
  title: string;
  slug: string;
  excerpt?: string;
  durationNights?: number;
  featuredImage?: string;
  inclusions?: string[];
  packageCategory: IPackageCategory;
  tradeFair?: ITradeFair;
  price?: IPrice;
  offer?: IPackageOffer;
  rating?: number;
  label?: ELabel;
  destination: TDestination;
  tags?: TTags;
}

export interface PaginatedPackageResponse {
  result: PackageListResponseDto[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  nextCursor?: string | null;
  hasMore?: boolean;
}

export interface PackageListSlugsResponseDto {
  result: {
    _id: Types.ObjectId;
    title: string;
    slug: string;
    updatedAt: Date;
  }[];
}

export interface PackageResponseDtpWithDeletedAt extends PackageResponseDto {
  deletedAt: Date | null;
}
