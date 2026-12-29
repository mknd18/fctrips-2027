// src/controllers/category.controller.ts
import { Request, Response, NextFunction } from "express";
import Category from "../models/category.model";
import {
  CreateCategoryDto,
  UpdateCategoryDto,
  createCategorySchema,
  updateCategorySchema,
  CategoryResponse,
} from "../dto/category.dto";
import { Types } from "mongoose";
import { ECategory } from "../constants/application";
import httpResponse from "../utils/httpResponse";
import AppError from "../utils/appError";
import { asyncHandler } from "../utils/asyncHandler";
// import createHttpError from "../utils/createHttpError";
import responseMessages from "../constants/responseMessages";
import logger from "../config/logger";

interface ICreateCategoryRequest extends Request {
  body: CreateCategoryDto;
}

type ICategoryPaginatedRequest = Request<
  object,
  object,
  object,
  {
    page?: string;
    limit?: string;
    type?: string;
  }
>;

export default {
  /**
   * Create a new category
   */
  createCategory: asyncHandler(
    async (req: Request, res: Response, _next: NextFunction) => {
      const { body } = req as ICreateCategoryRequest;

      // Validate request body
      const { error, value } = createCategorySchema.validate(body);

      if (error) {
        const errors = error.details.map((err) => ({
          field: err.path.join("."),
          message: err.message,
        }));
        logger.error("Validation Error", { meta: { errors } });
        throw new AppError(
          responseMessages.VALIDATION_ERROR,
          400,
          true,
          errors,
        );
      }

      const createCategoryDto: CreateCategoryDto = value;

      // Check if category already exists
      const existingCategory = await Category.findOne({
        name: createCategoryDto.name,
      });

      if (existingCategory) {
        throw new AppError(responseMessages.CATEGORY_EXISTS, 409);
      }

      // Create the category
      const category = await Category.create({
        name: createCategoryDto.name,
        title: createCategoryDto.title,
        description: createCategoryDto.description,
        type: createCategoryDto.type || ECategory.POST,
        featuredImage: createCategoryDto.featuredImage,
        seoTitle: createCategoryDto.seoTitle,
        seoDescription: createCategoryDto.seoDescription,
      });

      const response: CategoryResponse = {
        _id: category._id,
        name: category.name,
        title: category.title,
        slug: category.slug,
        description: category.description,
        type: category.type,
        featuredImage: category.featuredImage,
        seoTitle: category.seoTitle,
        seoDescription: category.seoDescription,
        createdAt: category.createdAt,
        updatedAt: category.updatedAt,
      };

      return httpResponse(
        req,
        res,
        201,
        responseMessages.CATEGORY_CREATED,
        response,
      );
    },
  ),
  /**
   * Get all categories with pagination
   */
  getCategories: asyncHandler(
    async (req: Request, res: Response, _next: NextFunction) => {
      const { query } = req as ICategoryPaginatedRequest;

      const page = parseInt(query.page as string) || 1;
      const limit = parseInt(query.limit as string) || 10;
      const skip = (page - 1) * limit;
      const type = query.type as ECategory | ECategory.POST;

      const queryParam: { type?: ECategory } = {};
      if (type) {
        queryParam.type = type;
      }

      const categories = await Category.find(queryParam)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean();

      const total = await Category.countDocuments(queryParam);

      const response = categories.map((category) => ({
        _id: category._id,
        name: category.name,
        title: category.title,
        slug: category.slug,
        description: category.description,
        type: category.type,
        featuredImage: category.featuredImage,
        seoTitle: category.seoTitle,
        seoDescription: category.seoDescription,
        createdAt: category.createdAt,
        updatedAt: category.updatedAt,
      }));

      return httpResponse(req, res, 200, responseMessages.CATEGORIES_FETCHED, {
        result: response,
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
      });
    },
  ),
  /**
   * Get single category by ID
   */
  getCategoryById: asyncHandler(
    async (req: Request, res: Response, _next: NextFunction) => {
      const { id } = req.params;

      if (!Types.ObjectId.isValid(id)) {
        throw new AppError(responseMessages.INVALID_CATEGORY_ID, 400);
      }

      const category = await Category.findById(id).lean();

      if (!category) {
        throw new AppError(responseMessages.NOT_FOUND("Category"), 404);
      }

      const response: CategoryResponse = {
        _id: category._id,
        name: category.name,
        title: category.title,
        slug: category.slug,
        description: category.description,
        type: category.type,
        featuredImage: category.featuredImage,
        seoTitle: category.seoTitle,
        seoDescription: category.seoDescription,
        createdAt: category.createdAt,
        updatedAt: category.updatedAt,
      };

      return httpResponse(
        req,
        res,
        200,
        responseMessages.CATEGORY_FETCHED,
        response,
      );
    },
  ),
  /**
   * Get single category by Slug
   */
  getCategoryBySlug: asyncHandler(
    async (req: Request, res: Response, _next: NextFunction) => {
      const { slug } = req.params;

      if (!slug) {
        throw new AppError(responseMessages.INVALID_CATEGORY_SLUG, 400);
      }

      const category = await Category.findOne({ slug }).lean();

      if (!category) {
        throw new AppError(responseMessages.NOT_FOUND("Category"), 404);
      }

      const response: CategoryResponse = {
        _id: category._id,
        name: category.name,
        title: category.title,
        slug: category.slug,
        description: category.description,
        type: category.type,
        featuredImage: category.featuredImage,
        seoTitle: category.seoTitle,
        seoDescription: category.seoDescription,
        createdAt: category.createdAt,
        updatedAt: category.updatedAt,
      };

      return httpResponse(
        req,
        res,
        200,
        responseMessages.CATEGORY_FETCHED,
        response,
      );
    },
  ),
  /**
   * Update a category
   */
  updateCategory: asyncHandler(
    async (req: Request, res: Response, _next: NextFunction) => {
      const { id } = req.params;

      if (!Types.ObjectId.isValid(id)) {
        throw new AppError(responseMessages.INVALID_CATEGORY_ID, 400);
      }

      // Validate request body
      const { error, value } = updateCategorySchema.validate(req.body);

      if (error) {
        const errors = error.details.map((err) => ({
          field: err.path.join("."),
          message: err.message,
        }));
        throw new AppError(
          responseMessages.VALIDATION_ERROR,
          400,
          true,
          errors,
        );
      }

      const updateCategoryDto: UpdateCategoryDto = value;

      // Check if category exists
      const category = await Category.findById(id);

      if (!category) {
        throw new AppError(responseMessages.NOT_FOUND("Category"), 404);
      }

      // Check if new name already exists (if name is being updated)
      if (updateCategoryDto.name && updateCategoryDto.name !== category.name) {
        const existingCategory = await Category.findOne({
          name: updateCategoryDto.name,
          _id: { $ne: id },
        });

        if (existingCategory) {
          throw new AppError(responseMessages.CATEGORY_EXISTS, 409);
        }
      }

      // Update the category
      if (updateCategoryDto.name) category.name = updateCategoryDto.name;
      if (updateCategoryDto.title) category.title = updateCategoryDto.title;
      if (updateCategoryDto.description)
        category.description = updateCategoryDto.description;
      if (updateCategoryDto.type) category.type = updateCategoryDto.type;
      if (updateCategoryDto.featuredImage)
        category.featuredImage = updateCategoryDto.featuredImage;
      if (updateCategoryDto.seoTitle)
        category.seoTitle = updateCategoryDto.seoTitle;
      if (updateCategoryDto.seoDescription)
        category.seoDescription = updateCategoryDto.seoDescription;

      await category.save();

      const response: CategoryResponse = {
        _id: category._id,
        name: category.name,
        title: category.title,
        slug: category.slug,
        description: category.description,
        type: category.type,
        featuredImage: category.featuredImage,
        seoTitle: category.seoTitle,
        seoDescription: category.seoDescription,
        createdAt: category.createdAt,
        updatedAt: category.updatedAt,
      };

      return httpResponse(
        req,
        res,
        200,
        responseMessages.CATEGORY_UPDATED,
        response,
      );
    },
  ),
  /**
   * Delete a category
   */
  deleteCategory: asyncHandler(
    async (req: Request, res: Response, _next: NextFunction) => {
      const { id } = req.params;

      if (!Types.ObjectId.isValid(id)) {
        throw new AppError(responseMessages.INVALID_CATEGORY_ID, 400);
      }

      // Check if category exists
      const category = await Category.findByIdAndDelete(id);

      if (!category) {
        throw new AppError(responseMessages.NOT_FOUND("Category"), 404);
      }

      // In production, you might want to:
      // 1. Check if the category is being used by any posts
      // 2. Either prevent deletion or handle cascading updates

      return httpResponse(req, res, 204, responseMessages.CATEGORY_DELETED);
    },
  ),
};
