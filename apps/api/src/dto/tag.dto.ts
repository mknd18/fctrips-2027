// src/dto/tag.dto.ts
import Joi from "joi";
import { Types } from "mongoose";
import { ETagType } from "../constants/application";

export interface CreateTagDto {
  name: string;
  description?: string;
  type?: ETagType;
  featuredImage?: string;
  seoTitle?: string;
  seoDescription?: string;
}

export interface UpdateTagDto {
  name?: string;
  description?: string;
  type?: ETagType;
  featuredImage?: string;
  seoTitle?: string;
  seoDescription?: string;
}

export interface TagResponse {
  _id: Types.ObjectId;
  name: string;
  slug: string;
  description?: string;
  type: ETagType;
  featuredImage?: string;
  seoTitle?: string;
  seoDescription?: string;
  createdAt: Date;
  updatedAt: Date;
}

export const createTagSchema = Joi.object<CreateTagDto>({
  name: Joi.string().required().max(30).messages({
    "string.empty": "Tag name is required",
    "string.max": "Tag name cannot be more than 30 characters",
  }),
  description: Joi.string().optional().max(200).messages({
    "string.max": "Description cannot be more than 200 characters",
  }),
  type: Joi.string()
    .valid(...Object.values(ETagType))
    .default(ETagType.POST),
  featuredImage: Joi.string().optional(),
  // featuredImage: Joi.string().uri().optional(),
  seoTitle: Joi.string().optional(),
  seoDescription: Joi.string().optional(),
}).options({ abortEarly: false });

export const updateTagSchema = Joi.object<UpdateTagDto>({
  name: Joi.string().optional().max(30).messages({
    "string.max": "Tag name cannot be more than 30 characters",
  }),
  description: Joi.string().optional().max(200).messages({
    "string.max": "Description cannot be more than 200 characters",
  }),
  type: Joi.string()
    .valid(...Object.values(ETagType))
    .optional(),
  featuredImage: Joi.string().uri().optional(),
  seoTitle: Joi.string().optional(),
  seoDescription: Joi.string().optional(),
}).options({ abortEarly: false });

export interface TagPaginatedResponse {
  result: TagResponse[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
