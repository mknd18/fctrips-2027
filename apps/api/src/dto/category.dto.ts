import Joi from "joi";
import { ECategory } from "../constants/application";
import { Types } from "mongoose";

export interface CreateCategoryDto {
  name: string;
  title: string;
  description?: string;
  type?: ECategory;
  featuredImage?: string;
  seoTitle?: string;
  seoDescription?: string;
}

export interface UpdateCategoryDto {
  name?: string;
  title?: string;
  description?: string;
  type?: ECategory;
  featuredImage?: string;
  seoTitle?: string;
  seoDescription?: string;
}

export const createCategorySchema = Joi.object<CreateCategoryDto>({
  name: Joi.string().required().max(50).messages({
    "string.empty": "Category name is required",
    "string.max": "Category name cannot be more than 50 characters",
  }),
  title: Joi.string().required().max(100).messages({
    "string.empty": "Title is required",
    "string.max": "Title cannot be more than 100 characters",
  }),
  description: Joi.string().optional().max(200).messages({
    "string.max": "Description cannot be more than 200 characters",
  }),
  type: Joi.string()
    .valid(...Object.values(ECategory))
    .default(ECategory.POST),
  featuredImage: Joi.string().optional(),
  seoTitle: Joi.string().optional(),
  seoDescription: Joi.string().optional(),
}).options({ abortEarly: false });

export const updateCategorySchema = Joi.object<UpdateCategoryDto>({
  name: Joi.string().optional().max(50).messages({
    "string.max": "Category name cannot be more than 50 characters",
  }),
  description: Joi.string().optional().max(200).messages({
    "string.max": "Description cannot be more than 200 characters",
  }),
  type: Joi.string()
    .valid(...Object.values(ECategory))
    .optional(),
  featuredImage: Joi.string().uri().optional(),
  seoTitle: Joi.string().optional(),
  seoDescription: Joi.string().optional(),
}).options({ abortEarly: false });

export interface CategoryResponse {
  _id: Types.ObjectId;
  name: string;
  title: string;
  slug: string;
  description?: string;
  type: ECategory;
  featuredImage?: string;
  seoTitle?: string;
  seoDescription?: string;
  createdAt: Date;
  updatedAt: Date;
}
