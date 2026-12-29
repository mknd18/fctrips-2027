// src/dto/createPost.dto.ts
import Joi from "joi";
import { Types } from "mongoose";
import { EStatus } from "../constants/application";
import {
  PopulatedAuthor,
  PopulatedCategory,
  PopulatedTag,
} from "../types/BlogTypes";
// import { IPost, PopulatedPost } from "../types/BlogTypes";

// Create DTO
export interface CreatePostDto {
  title: string;
  excerpt: string;
  content: string;
  featuredImage?: string;
  status?: EStatus;
  author: string | Types.ObjectId;
  categories?: (string | Types.ObjectId)[];
  tags?: (string | Types.ObjectId)[];
  seoTitle?: string;
  seoDescription?: string;
  isFeatured?: boolean;
}

// Update DTO
export interface UpdatePostDto {
  title?: string;
  excerpt?: string;
  content?: string;
  featuredImage?: string;
  status?: EStatus;
  categories?: (string | Types.ObjectId)[];
  tags?: (string | Types.ObjectId)[];
  seoTitle?: string;
  seoDescription?: string;
  isFeatured?: boolean;
}

export interface CursorPaginatedResponse<T> {
  results: T[];
  nextCursor: string | null;
  hasMore: boolean;
  total?: number; // Optional if you want to keep total count
}

export interface PaginatedPost {
  _id: Types.ObjectId;
  title: string;
  slug: string;
  excerpt: string;
  featuredImage?: string;
  publishedAt?: Date;
  meta: {
    views: number;
    likes: number;
    shares: number;
    readingTime: number;
  };
  author: PopulatedAuthor;
  categories: PopulatedCategory[];
}

// Update the PostPaginatedResponse to use PaginatedPost instead of PopulatedPost
export interface PostPaginatedResponse {
  result: PaginatedPost[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  nextCursor?: string | null; // Optional if you want to keep total count
  hasMore?: boolean; // Optional if you want to keep total count
}

export const createPostSchema = Joi.object<CreatePostDto>({
  title: Joi.string().required().max(100).messages({
    "string.empty": "Title is required",
    "string.max": "Title cannot be more than 100 characters",
  }),
  excerpt: Joi.string().required().max(200).messages({
    "string.empty": "Excerpt is required",
    "string.max": "Excerpt cannot be more than 200 characters",
  }),
  content: Joi.string().required().messages({
    "string.empty": "Content is required",
  }),
  featuredImage: Joi.string().optional(),
  status: Joi.string()
    .valid(...Object.values(EStatus))
    .default(EStatus.DRAFT),
  // author: Joi.string().hex().length(24).required().messages({
  //   "string.hex": "Author ID must be a valid MongoDB ID",
  //   "string.length": "Author ID must be 24 characters long",
  // }),
  categories: Joi.array().items(Joi.string().hex().length(24)).optional(),
  tags: Joi.array().items(Joi.string().hex().length(24)).optional(),
  seoTitle: Joi.string().optional().max(100).messages({
    "string.max": "SEO title cannot be more than 100 characters",
  }),
  seoDescription: Joi.string().optional().max(200).messages({
    "string.max": "SEO description cannot be more than 200 characters",
  }),
  isFeatured: Joi.boolean().default(false),
}).options({ abortEarly: false });

export const updatePostSchema = Joi.object<UpdatePostDto>({
  title: Joi.string().optional().max(100).messages({
    "string.max": "Title cannot be more than 100 characters",
  }),
  excerpt: Joi.string().optional().max(200).messages({
    "string.max": "Excerpt cannot be more than 200 characters",
  }),
  content: Joi.string().optional(),
  featuredImage: Joi.string().optional(),
  status: Joi.string()
    .valid(...Object.values(EStatus))
    .optional(),
  categories: Joi.array().items(Joi.string().hex().length(24)).optional(),
  tags: Joi.array().items(Joi.string().hex().length(24)).optional(),
  seoTitle: Joi.string().optional().max(100).messages({
    "string.max": "SEO title cannot be more than 100 characters",
  }),
  seoDescription: Joi.string().optional().max(200).messages({
    "string.max": "SEO description cannot be more than 200 characters",
  }),
  isFeatured: Joi.boolean().optional(),
}).options({ abortEarly: false });

//Response Types
export interface PostResponseDto<
  TAuthor = Types.ObjectId | PopulatedAuthor,
  TCategories = Types.ObjectId[] | PopulatedCategory[],
  TTags = Types.ObjectId[] | PopulatedTag[],
> {
  _id: Types.ObjectId;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage?: string;
  status: EStatus;
  author: TAuthor;
  categories: TCategories;
  tags: TTags;
  meta: {
    views: number;
    likes: number;
    shares: number;
    readingTime: number;
  };
  seoTitle?: string;
  seoDescription?: string;
  isFeatured: boolean;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
export interface PostResponseDtpWithDeletedAt extends PostResponseDto {
  deletedAt: Date | null;
}

export interface PostCursorPaginatedResponse {
  result: PostResponseDto[];
  nextCursor: string | null;
  hasMore: boolean;
  total?: number;
}
