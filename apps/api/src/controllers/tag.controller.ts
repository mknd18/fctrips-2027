// src/controllers/tag.controller.ts
import { Request, Response } from "express";
import Tag from "../models/tag.model";
import {
  CreateTagDto,
  UpdateTagDto,
  createTagSchema,
  updateTagSchema,
  TagResponse,
  TagPaginatedResponse,
} from "../dto/tag.dto";
import { Types } from "mongoose";
import httpResponse from "../utils/httpResponse";
import AppError from "../utils/appError";
import { asyncHandler } from "../utils/asyncHandler";
import responseMessages from "../constants/responseMessages";
import Post from "../models/post.model";
import { ETagType } from "../constants/application";

interface ICreateTagRequest extends Request {
  body: CreateTagDto;
}

interface ITagPaginatedRequest extends Request {
  query: {
    page?: string;
    limit?: string;
    type?: string;
  };
}

export default {
  /**
   * Create a new tag
   */
  createTag: asyncHandler(async (req: ICreateTagRequest, res: Response) => {
    // Validate request body
    const { error, value } = createTagSchema.validate(req.body);

    if (error) {
      const errors = error.details.map((err) => ({
        field: err.path.join("."),
        message: err.message,
      }));
      throw new AppError(responseMessages.VALIDATION_ERROR, 400, true, errors);
    }

    const createTagDto: CreateTagDto = value;

    // Check if tag already exists
    const existingTag = await Tag.findOne({
      name: createTagDto.name,
      isDeleted: false,
    });

    if (existingTag) {
      throw new AppError(responseMessages.TAG_EXISTS, 409);
    }

    // Create the tag
    const tag = await Tag.create({
      name: createTagDto.name,
      description: createTagDto.description,
      type: createTagDto.type,
      featuredImage: createTagDto.featuredImage,
      seoTitle: createTagDto.seoTitle,
      seoDescription: createTagDto.seoDescription,
    });

    const response: TagResponse = {
      _id: tag._id,
      name: tag.name,
      slug: tag.slug,
      description: tag.description,
      type: tag.type,
      featuredImage: tag.featuredImage,
      seoTitle: tag.seoTitle,
      seoDescription: tag.seoDescription,
      createdAt: tag.createdAt,
      updatedAt: tag.updatedAt,
    };

    return httpResponse(req, res, 201, responseMessages.TAG_CREATED, response);
  }),

  /**
   * Get all tags with pagination
   */
  getTags: asyncHandler(async (req: ITagPaginatedRequest, res: Response) => {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;
    const type = req.query.type as ETagType | ETagType.POST;

    const queryParam: { type?: ETagType; isDeleted: boolean } = {
      isDeleted: false,
    };
    if (type) {
      queryParam.type = type;
    }

    const tags = await Tag.find(queryParam)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Tag.countDocuments(queryParam);

    const response: TagResponse[] = tags.map((tag) => ({
      _id: tag._id,
      name: tag.name,
      slug: tag.slug,
      description: tag.description,
      type: tag.type,
      featuredImage: tag.featuredImage,
      seoTitle: tag.seoTitle,
      seoDescription: tag.seoDescription,
      createdAt: tag.createdAt,
      updatedAt: tag.updatedAt,
    }));

    const paginatedResponse: TagPaginatedResponse = {
      result: response,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };

    return httpResponse(
      req,
      res,
      200,
      responseMessages.TAGS_FETCHED,
      paginatedResponse,
    );
  }),

  /**
   * Get single tag by ID
   */
  getTagById: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    if (!Types.ObjectId.isValid(id)) {
      throw new AppError(responseMessages.INVALID_TAG_ID, 400);
    }

    const tag = await Tag.findOne({ _id: id, isDeleted: false }).lean();

    if (!tag) {
      throw new AppError(responseMessages.NOT_FOUND("Tag"), 404);
    }

    const response: TagResponse = {
      _id: tag._id,
      name: tag.name,
      slug: tag.slug,
      description: tag.description,
      type: tag.type,
      featuredImage: tag.featuredImage,
      seoTitle: tag.seoTitle,
      seoDescription: tag.seoDescription,
      createdAt: tag.createdAt,
      updatedAt: tag.updatedAt,
    };

    return httpResponse(req, res, 200, responseMessages.TAG_FETCHED, response);
  }),

  /**
   * Get single tag by Slug
   */
  getTagBySlug: asyncHandler(async (req: Request, res: Response) => {
    const { slug } = req.params;

    if (!slug) {
      throw new AppError(responseMessages.INVALID_TAG_SLUG, 400);
    }

    const tag = await Tag.findOne({ slug, isDeleted: false }).lean();

    if (!tag) {
      throw new AppError(responseMessages.NOT_FOUND("Tag"), 404);
    }

    const response: TagResponse = {
      _id: tag._id,
      name: tag.name,
      slug: tag.slug,
      description: tag.description,
      type: tag.type,
      featuredImage: tag.featuredImage,
      seoTitle: tag.seoTitle,
      seoDescription: tag.seoDescription,
      createdAt: tag.createdAt,
      updatedAt: tag.updatedAt,
    };

    return httpResponse(req, res, 200, responseMessages.TAG_FETCHED, response);
  }),

  /**
   * Update a tag
   */
  updateTag: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    if (!Types.ObjectId.isValid(id)) {
      throw new AppError(responseMessages.INVALID_TAG_ID, 400);
    }

    // Validate request body
    const { error, value } = updateTagSchema.validate(req.body);

    if (error) {
      const errors = error.details.map((err) => ({
        field: err.path.join("."),
        message: err.message,
      }));
      throw new AppError(responseMessages.VALIDATION_ERROR, 400, true, errors);
    }

    const updateTagDto: UpdateTagDto = value;

    // Check if tag exists
    const tag = await Tag.findOne({ _id: id, isDeleted: false });

    if (!tag) {
      throw new AppError(responseMessages.NOT_FOUND("Tag"), 404);
    }

    // Check if new name already exists (if name is being updated)
    if (updateTagDto.name && updateTagDto.name !== tag.name) {
      const existingTag = await Tag.findOne({
        name: updateTagDto.name,
        _id: { $ne: id },
        isDeleted: false,
      });

      if (existingTag) {
        throw new AppError(responseMessages.TAG_EXISTS, 409);
      }
    }

    // Update the tag
    if (updateTagDto.name) tag.name = updateTagDto.name;
    if (updateTagDto.description) tag.description = updateTagDto.description;
    if (updateTagDto.type) tag.type = updateTagDto.type;
    if (updateTagDto.featuredImage)
      tag.featuredImage = updateTagDto.featuredImage;
    if (updateTagDto.seoTitle) tag.seoTitle = updateTagDto.seoTitle;
    if (updateTagDto.seoDescription)
      tag.seoDescription = updateTagDto.seoDescription;

    await tag.save();

    const response: TagResponse = {
      _id: tag._id,
      name: tag.name,
      slug: tag.slug,
      description: tag.description,
      type: tag.type,
      featuredImage: tag.featuredImage,
      seoTitle: tag.seoTitle,
      seoDescription: tag.seoDescription,
      createdAt: tag.createdAt,
      updatedAt: tag.updatedAt,
    };

    return httpResponse(req, res, 200, responseMessages.TAG_UPDATED, response);
  }),

  /**
   * Delete a tag (soft delete)
   */
  deleteTag: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    if (!Types.ObjectId.isValid(id)) {
      throw new AppError(responseMessages.INVALID_TAG_ID, 400);
    }

    // Check if tag is being used by any posts
    const isUsed = await Post.exists({ tags: id });
    if (isUsed) {
      throw new AppError(responseMessages.TAG_IN_USE, 400);
    }

    // Perform soft delete
    const tag = await Tag.findByIdAndUpdate(
      id,
      { isDeleted: true, deletedAt: new Date() },
      { new: true },
    );

    if (!tag) {
      throw new AppError(responseMessages.NOT_FOUND("Tag"), 404);
    }

    return httpResponse(req, res, 200, responseMessages.TAG_DELETED, {
      _id: tag._id,
      isDeleted: tag.isDeleted,
      deletedAt: tag.deletedAt,
    });
  }),

  /**
   * Health check endpoint
   */
  healthCheck: asyncHandler(async (req: Request, res: Response) => {
    // Simple database ping check
    await Tag.findOne().limit(1);
    return httpResponse(req, res, 200, "Tag service is healthy");
  }),
};
