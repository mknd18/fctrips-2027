// src/dto/destination.dto.ts
import Joi from "joi";
import { Types } from "mongoose";
import { ECurrency, EDestinationType, EStatus } from "../constants/application";
import { PopulatedAuthor, PopulatedTag } from "../types/BlogTypes";
import {
  IFaq,
  IHighlight,
  ILocation,
  IPopularAttractionItem,
  IThingsToCarry,
} from "../types/DestinationTypes";
// import { IPost, PopulatedPost } from "../types/BlogTypes";

// Create DTO
export interface CreateDestinationDto {
  name: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage?: string;
  images?: string[];
  currency?: ECurrency;
  weather?: string;
  popularAttractions?: IPopularAttractionItem[];
  bestTimeToVisit?: string;
  localLanguages?: string[];
  localCuisine?: string[];
  timeDifference?: string;
  highlights?: IHighlight[];
  location: ILocation;
  thingsToCarry?: IThingsToCarry;
  faq?: IFaq[];
  author: string | Types.ObjectId;
  tags?: (string | Types.ObjectId)[];
  seoTitle?: string;
  seoDescription?: string;
  destinationType: EDestinationType;
  status?: EStatus;
}

// Update DTO
export interface UpdateDestinationDto extends Partial<CreateDestinationDto> {
  _id: Types.ObjectId;
}

// Base schemas for nested objects
const highlightSchema = Joi.object<IHighlight>({
  name: Joi.string().required().max(100).messages({
    "string.empty": "Highlight name is required",
    "string.max": "Highlight name cannot exceed 100 characters",
  }),
  caption: Joi.string().required().max(200).messages({
    "string.empty": "Highlight caption is required",
    "string.max": "Highlight caption cannot exceed 200 characters",
  }),
  description: Joi.string().required().messages({
    "string.empty": "Highlight description is required",
  }),
  imgSrc: Joi.string().required().uri().messages({
    "string.empty": "Highlight image source is required",
    "string.uri": "Highlight image must be a valid URI",
  }),
});

const locationSchema = Joi.object<ILocation>({
  country: Joi.string().required().max(100).messages({
    "string.empty": "Country is required",
    "string.max": "Country cannot exceed 100 characters",
  }),
  region: Joi.string().required().max(100).messages({
    "string.empty": "Region is required",
    "string.max": "Region cannot exceed 100 characters",
  }),
  city: Joi.string().required().max(100).messages({
    "string.empty": "City is required",
    "string.max": "City cannot exceed 100 characters",
  }),
  coordinates: Joi.array().items(Joi.number()).length(2).optional().messages({
    "array.base": "Coordinates must be an array",
    "array.length":
      "Coordinates must contain exactly 2 numbers [longitude, latitude]",
    "number.base": "Coordinates must be numbers",
  }),
});

const popularAttractionItemSchema = Joi.object<IPopularAttractionItem>({
  name: Joi.string().required().max(100).messages({
    "string.empty": "Attraction name is required",
    "string.max": "Attraction name cannot exceed 100 characters",
  }),
  description: Joi.string().required().max(500).messages({
    "string.empty": "Attraction description is required",
    "string.max": "Attraction description cannot exceed 500 characters",
  }),
  image: Joi.string().optional().messages({
    "string.uri": "Attraction image must be a valid URI",
  }),
  openingHours: Joi.string().max(100).optional().messages({
    "string.max": "Opening hours cannot exceed 100 characters",
  }),
  entryFee: Joi.string().max(100).optional().messages({
    "string.max": "Entry fee cannot exceed 100 characters",
  }),
});

const thingsToCarrySchema = Joi.object<IThingsToCarry>({
  title: Joi.string().required().max(100).messages({
    "string.empty": "Things to carry title is required",
    "string.max": "Title cannot exceed 100 characters",
  }),
  list: Joi.array().items(Joi.string().max(200)).required().min(1).messages({
    "array.base": "Things to carry must be an array",
    "array.min": "At least one item is required",
    "string.max": "Each item cannot exceed 200 characters",
  }),
});

const faqQnASchema = Joi.object({
  ques: Joi.string().required().max(200).messages({
    "string.empty": "FAQ question is required",
    "string.max": "Question cannot exceed 200 characters",
  }),
  ans: Joi.string().required().messages({
    "string.empty": "FAQ answer is required",
  }),
});

const faqSchema = Joi.object<IFaq>({
  title: Joi.string().required().max(100).messages({
    "string.empty": "FAQ section title is required",
    "string.max": "Title cannot exceed 100 characters",
  }),
  list: Joi.array().items(faqQnASchema).required().min(1).messages({
    "array.base": "FAQ items must be an array",
    "array.min": "At least one FAQ item is required",
  }),
});

export const createDestinationSchema = Joi.object<CreateDestinationDto>({
  name: Joi.string().required().max(100).messages({
    "string.empty": "Name is required",
    "string.max": "Name cannot exceed 100 characters",
  }),
  title: Joi.string().required().max(100).messages({
    "string.empty": "Title is required",
    "string.max": "Title cannot exceed 100 characters",
  }),
  excerpt: Joi.string().required().max(200).messages({
    "string.empty": "Excerpt is required",
    "string.max": "Excerpt cannot exceed 200 characters",
  }),
  content: Joi.string().required().messages({
    "string.empty": "Content is required",
  }),
  featuredImage: Joi.string().optional(),
  images: Joi.array().items(Joi.string()).optional(),
  currency: Joi.string()
    .valid(...Object.values(ECurrency))
    .messages({
      "any.only": `Currency must be one of ${Object.values(ECurrency).join(", ")}`,
    })
    .optional(),
  weather: Joi.string()
    .max(100)
    .messages({
      "string.max": "Weather description cannot exceed 100 characters",
    })
    .optional(),
  bestTimeToVisit: Joi.string()
    .max(100)
    .messages({
      "string.max": "Best time to visit cannot exceed 100 characters",
    })
    .optional(),
  localLanguages: Joi.array()
    .items(
      Joi.string().max(50).messages({
        "string.max": "Each language cannot exceed 50 characters",
      }),
    )
    .optional(),
  localCuisine: Joi.array()
    .items(Joi.string().max(100))
    .messages({
      "string.max": "Each cuisine item cannot exceed 100 characters",
    })
    .optional(),
  timeDifference: Joi.string()
    .max(100)
    .messages({
      "string.max": "Time difference cannot exceed 100 characters",
    })
    .optional(),

  highlights: Joi.array()
    .items(highlightSchema)
    .messages({
      "array.base": "Highlights must be an array",
    })
    .optional(),
  location: locationSchema.required().messages({
    "object.base": "Location must be an object",
  }),
  popularAttractions: Joi.array()
    .items(popularAttractionItemSchema)
    .messages({
      "array.base": "Popular attractions must be an array",
    })
    .optional(),
  thingsToCarry: thingsToCarrySchema
    .messages({
      "object.base": "Things to carry must be an object",
    })
    .optional(),
  faq: Joi.array()
    .items(faqSchema)
    .messages({
      "array.base": "FAQ must be an array",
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
  destinationType: Joi.string()
    .valid(...Object.values(EDestinationType))
    .required()
    .messages({
      "any.only": `Destination type must be one of ${Object.values(EDestinationType).join(", ")}`,
      "string.empty": "Destination type is required",
    }),
  status: Joi.string()
    .valid(...Object.values(EStatus))
    .default(EStatus.DRAFT)
    .messages({
      "any.only": `Status must be one of ${Object.values(EStatus).join(", ")}`,
    }),
}).options({ abortEarly: false });

export const updateDestinationSchema = Joi.object<UpdateDestinationDto>({
  // _id: Joi.string().hex().length(24).required().messages({
  //   "string.empty": "ID is required",
  //   "string.hex": "ID must be a valid MongoDB ID",
  //   "string.length": "ID must be 24 characters",
  // }),
  name: Joi.string().max(100).messages({
    "string.max": "Name cannot exceed 100 characters",
  }),
  title: Joi.string().max(100).messages({
    "string.max": "Title cannot exceed 100 characters",
  }),
  slug: Joi.string()
    .pattern(/^[a-z0-9-]+$/)
    .messages({
      "string.pattern.base":
        "Slug can only contain lowercase letters, numbers and hyphens",
    }),
  excerpt: Joi.string().max(200).messages({
    "string.max": "Excerpt cannot exceed 200 characters",
  }),
  content: Joi.string(),
  featuredImage: Joi.string().uri().messages({
    "string.uri": "Featured image must be a valid URI",
  }),
  images: Joi.array().items(Joi.string().uri()).messages({
    "string.uri": "Each image must be a valid URI",
  }),
  currency: Joi.string()
    .valid(...Object.values(ECurrency))
    .messages({
      "any.only": `Currency must be one of ${Object.values(ECurrency).join(", ")}`,
    }),
  weather: Joi.string().max(100).messages({
    "string.max": "Weather description cannot exceed 100 characters",
  }),
  popularAttractions: Joi.array()
    .items(popularAttractionItemSchema)
    .messages({
      "array.base": "Popular attractions must be an array",
    })
    .optional(),
  bestTimeToVisit: Joi.string().max(100).messages({
    "string.max": "Best time to visit cannot exceed 100 characters",
  }),
  localLanguages: Joi.array().items(Joi.string().max(50)).messages({
    "string.max": "Each language cannot exceed 50 characters",
  }),
  localCuisine: Joi.array().items(Joi.string().max(100)).messages({
    "string.max": "Each cuisine item cannot exceed 100 characters",
  }),
  timeDifference: Joi.string().max(50).messages({
    "string.max": "Time difference cannot exceed 50 characters",
  }),
  highlights: Joi.array().items(highlightSchema).messages({
    "array.base": "Highlights must be an array",
  }),
  location: locationSchema.messages({
    "object.base": "Location must be an object",
  }),
  thingsToCarry: thingsToCarrySchema.messages({
    "object.base": "Things to carry must be an object",
  }),
  faq: Joi.array().items(faqSchema).messages({
    "array.base": "FAQ must be an array",
  }),
  author: Joi.string().hex().length(24).messages({
    "string.hex": "Author ID must be a valid MongoDB ID",
    "string.length": "Author ID must be 24 characters",
  }),
  tags: Joi.array().items(Joi.string().hex().length(24)).messages({
    "string.hex": "Each tag ID must be a valid MongoDB ID",
    "string.length": "Each tag ID must be 24 characters",
  }),
  seoTitle: Joi.string().max(100).messages({
    "string.max": "SEO title cannot exceed 100 characters",
  }),
  seoDescription: Joi.string().max(200).messages({
    "string.max": "SEO description cannot exceed 200 characters",
  }),
  destinationType: Joi.string()
    .valid(...Object.values(EDestinationType))
    .messages({
      "any.only": `Destination type must be one of ${Object.values(EDestinationType).join(", ")}`,
    }),
  status: Joi.string()
    .valid(...Object.values(EStatus))
    .messages({
      "any.only": `Status must be one of ${Object.values(EStatus).join(", ")}`,
    }),
}).options({ abortEarly: false });

// Response DTOs
export interface DestinationResponseDto<
  TAuthor = Types.ObjectId | PopulatedAuthor,
  TTags = Types.ObjectId[] | PopulatedTag[],
> {
  _id: Types.ObjectId;
  name: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage?: string;
  images?: string[];
  currency?: ECurrency;
  weather?: string;
  bestTimeToVisit?: string;
  localLanguages?: string[];
  localCuisine?: string[];
  timeDifference?: string;
  highlights?: IHighlight[];
  location: ILocation;
  thingsToCarry?: IThingsToCarry;
  popularAttractions?: IPopularAttractionItem[];
  faq?: IFaq[];
  author: TAuthor;
  tags: TTags;
  seoTitle?: string;
  seoDescription?: string;
  destinationType: EDestinationType;
  status: EStatus;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface DestinationListResponseDto {
  _id: Types.ObjectId;
  name: string;
  title: string;
  slug: string;
  excerpt: string;
  featuredImage?: string;
  destinationType: EDestinationType;
  location: ILocation;
  //   status: EStatus;
  publishedAt?: Date;
  tags: PopulatedTag[];
}

export interface CursorPaginatedResponse<T> {
  results: T[];
  nextCursor: string | null;
  hasMore: boolean;
  total?: number;
}

export interface PaginatedDestinationResponse {
  result: DestinationListResponseDto[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  nextCursor?: string | null;
  hasMore?: boolean;
}

export interface DestinationResponseDtpWithDeletedAt
  extends DestinationResponseDto {
  deletedAt: Date | null;
}
