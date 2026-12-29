import { NextFunction, Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import httpResponse from "../utils/httpResponse";
import Destination from "../models/destination.model";
import Tag from "../models/tag.model";
import { Model, Types } from "mongoose";
import AppError from "../utils/appError";
import responseMessages from "../constants/responseMessages";
import { AuthenticatedRequest } from "../middlewares/auth.middleware";
import {
  CreateDestinationDto,
  createDestinationSchema,
  DestinationResponseDto,
  PaginatedDestinationResponse,
  UpdateDestinationDto,
  updateDestinationSchema,
} from "../dto/destination.dto";
import { PopulatedAuthor, PopulatedTag } from "../types/BlogTypes";
import {
  ILocation,
  PopulatedDestination,
  //   IRelatedPackageBody,
} from "../types/DestinationTypes";

import {
  EDestinationType,
  EStatus,
  EUserRole,
  PaginationConfig,
} from "../constants/application";

import { validateJoiSchema } from "../services/validation.service";

// // Type for paginated post response
const buildPostResponse = (
  destination: PopulatedDestination,
): DestinationResponseDto => {
  return {
    _id: destination._id,
    name: destination.name,
    title: destination.title,
    slug: destination.slug,
    excerpt: destination.excerpt,
    content: destination.content,
    featuredImage: destination.featuredImage,
    images: destination.images,
    currency: destination.currency,
    weather: destination.weather,
    bestTimeToVisit: destination.bestTimeToVisit,
    localLanguages: destination.localLanguages,
    localCuisine: destination.localCuisine,
    timeDifference: destination.timeDifference,
    highlights: destination.highlights,
    location: destination.location,
    thingsToCarry: destination.thingsToCarry,
    popularAttractions: destination.popularAttractions,
    faq: destination.faq,
    status: destination.status,
    author: {
      _id: destination.author._id,
      fullname: destination.author.fullname,
      email: destination.author.email,
      role: destination.author.role,
    },
    tags: destination.tags.map((tag) => ({
      _id: tag._id,
      name: tag.name,
      slug: tag.slug,
    })),
    destinationType: destination.destinationType,
    seoTitle: destination.seoTitle,
    seoDescription: destination.seoDescription,
    publishedAt: destination.publishedAt,
    createdAt: destination.createdAt,
    updatedAt: destination.updatedAt,
  };
};

/**
 * Validates that referenced documents exist in the database
 * @param model - Mongoose model to validate against
 * @param ids - Array of document IDs to validate
 * @param errorMessage - Error message to throw if validation fails
 * @param conditions - Additional query conditions (optional)
 */
async function validateReferences<T>(
  model: Model<T>,
  ids: (string | Types.ObjectId)[],
  errorMessage: string,
  conditions?: Record<string, unknown>,
): Promise<void> {
  if (!ids?.length) return;

  const objectIds = ids.map((id) =>
    id instanceof Types.ObjectId ? id : new Types.ObjectId(id),
  );

  const count = await model.countDocuments({
    _id: { $in: objectIds },
    ...conditions,
  });

  if (count !== ids.length) {
    throw new AppError(errorMessage, 400);
  }
}

// // Define request type for related posts
// interface IRelatedPackageRequest extends Request {
//   body: IRelatedPackageBody;
// }

export default {
  /**
   * Create a new destination
   */
  createDestination: asyncHandler(
    async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
      // Validate request body
      const { error, value } = validateJoiSchema<CreateDestinationDto>(
        createDestinationSchema,
        req.body,
      );

      if (error) {
        const errors = error.details.map((err) => ({
          field: err.path.join("."),
          message: err.message,
        }));

        // console.log("Error ==> ", errors);

        return next(
          new AppError(responseMessages.VALIDATION_ERROR, 400, true, errors),
        );
      }

      // Check authentication
      if (!req.user) {
        return next(new AppError(responseMessages.UNAUTHORIZED_ACCESS, 401));
      }

      // Prepare destination data with proper typing
      const createDestinationDto: CreateDestinationDto = {
        ...value,
        author: new Types.ObjectId(req.user.id),
        status:
          req.user.role === EUserRole.ADMIN ? value.status : EStatus.DRAFT,
      };

      // Validate references in parallel
      await Promise.all([
        validateReferences(
          Tag,
          createDestinationDto.tags || [],
          responseMessages.INVALID_TAG_ID,
          { isDeleted: false },
        ),
      ]);

      // Create destination with population in one operation
      const destination = await Destination.create(createDestinationDto);
      const populatedDestination = await Destination.findById(destination._id)
        .populate<{
          author: PopulatedAuthor;
          tags: PopulatedTag[];
        }>([
          { path: "author", select: "fullname email" },
          { path: "tags", select: "name slug" },
        ])
        .lean();

      if (!populatedDestination) {
        return next(new AppError("Destination creation failed", 400));
      }

      return httpResponse(
        req,
        res,
        201,
        responseMessages.DESTINATION_FETCHED,
        buildPostResponse(populatedDestination),
      );
    },
  ),
  /**
   * Get destination by slug
   */
  getDestinationBySlug: asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
      const { slug } = req.params;

      // Validate slug input
      if (!slug?.trim()) {
        return next(new AppError("Slug is required", 400));
      }
      // First fetch the destination
      const destination = await Destination.findOne({
        slug: slug.trim(),
        status: EStatus.PUBLISHED,
        isDeleted: false,
      })
        .populate<{ author: PopulatedAuthor }>("author", "fullname email role")
        .populate<{ tags: PopulatedTag[] }>("tags", "name slug")
        .lean();

      if (!destination) {
        return next(
          new AppError(responseMessages.NOT_FOUND("Destination"), 404),
        );
      }

      return httpResponse(
        req,
        res,
        200,
        `Destination fetched successfully`,
        buildPostResponse(destination),
      );
    },
  ),
  /**
   * Get destination by ID
   */
  getDestinationById: asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
      const { id } = req.params;
      // Validate ObjectId format
      if (!Types.ObjectId.isValid(id)) {
        return next(new AppError("Invalid Destination ID format", 400));
      }

      // First fetch the destination
      const populatedDestination = await Destination.findOne({
        _id: new Types.ObjectId(id),
        isDeleted: false,
      })
        .populate<{
          author: PopulatedAuthor;
          tags: PopulatedTag[];
        }>([
          { path: "author", select: "fullname email" },
          { path: "tags", select: "name slug" },
        ])
        .lean();

      if (!populatedDestination) {
        return next(
          new AppError(responseMessages.NOT_FOUND("Destination"), 404),
        );
      }

      return httpResponse(
        req,
        res,
        200,
        responseMessages.DESTINATIONS_FETCHED,
        buildPostResponse(populatedDestination),
      );
    },
  ),
  /**
   * Get paginated posts (cursor-based pagination)
   */
  getPaginatedDestinations: asyncHandler(
    async (req: Request, res: Response) => {
      const { cursor, limit = PaginationConfig.DEFAULT_PAGE_LIMIT } = req.query;

      // Validate and parse input
      const parsedLimit = Math.min(
        Number(limit),
        PaginationConfig.MAX_POSTS_PER_PAGE,
      );

      // Define query type explicitly
      type PaginationQuery = {
        status: EStatus;
        isDeleted: boolean;
        publishedAt?: { $lt: Date };
      };

      const query: PaginationQuery = {
        status: EStatus.PUBLISHED,
        isDeleted: false,
      };

      // Validate cursor
      if (cursor && typeof cursor === "string" && !isNaN(Date.parse(cursor))) {
        query.publishedAt = { $lt: new Date(cursor) };
      }

      // Define type for lean destination with populated fields
      type LeanDestinationWithPopulated = {
        _id: Types.ObjectId;
        name: string;
        title: string;
        slug: string;
        excerpt: string;
        featuredImage?: string;
        destinationType: EDestinationType;
        publishedAt?: Date;
        author: {
          _id: Types.ObjectId;
          fullname: string;
          email: string;
          role: string;
        };
        tags: {
          _id: Types.ObjectId;
          name: string;
          slug: string;
        }[];
        location: ILocation;
      };

      // Execute parallel queries
      const [destination, total] = await Promise.all([
        Destination.find(query)
          .sort({ publishedAt: -1 })
          .limit(parsedLimit + 1)
          .populate<{
            author: {
              _id: Types.ObjectId;
              fullname: string;
              email: string;
              role: string;
            };
            categories: { _id: Types.ObjectId; name: string; slug: string }[];
          }>([{ path: "author", select: "fullname email role" }])
          .select(
            "name title slug excerpt featuredImage destinationType tags location publishedAt",
          )
          .lean<LeanDestinationWithPopulated[]>(),
        Destination.countDocuments(query),
      ]);

      // Process pagination data
      const hasMore = destination.length > parsedLimit;
      const result = hasMore ? destination.slice(0, -1) : destination;
      const nextCursor = hasMore
        ? result[result.length - 1]?.publishedAt?.toISOString()
        : null;

      // Build response with proper typing
      const response: PaginatedDestinationResponse = {
        result: result.map((destination) => ({
          _id: destination._id,
          name: destination.name,
          title: destination.title,
          slug: destination.slug,
          excerpt: destination.excerpt,
          featuredImage: destination.featuredImage,
          destinationType: destination.destinationType,
          publishedAt: destination.publishedAt,
          location: destination.location,
          tags: destination.tags.map((tag) => ({
            _id: tag._id,
            name: tag.name,
            slug: tag.slug,
          })),
        })),
        pagination: {
          total,
          page: 1,
          limit: parsedLimit,
          totalPages: Math.ceil(total / parsedLimit),
        },
        nextCursor,
        hasMore,
      };

      return httpResponse(
        req,
        res,
        200,
        "Destination fetched successfully",
        response,
      );
    },
  ),
  /**
   * Update a post (with transaction support)
   */
  updateDestination: asyncHandler(
    async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
      const { id } = req.params;

      // Validate ObjectId format
      if (!Types.ObjectId.isValid(id)) {
        return next(new AppError("Invalid Destination ID format", 400));
      }

      // Validate request body
      const { error, value } = validateJoiSchema<UpdateDestinationDto>(
        updateDestinationSchema,
        req.body,
      );
      if (error) {
        const errors = error.details.map((err) => ({
          field: err.path.join("."),
          message: err.message,
        }));
        // console.log("Error ==>", errors);

        return next(
          new AppError(responseMessages.VALIDATION_ERROR, 400, true, errors),
        );
      }

      const updateDestinationDto: UpdateDestinationDto = value;
      // Check post existence and ownership
      const existingDestination = await Destination.findOne({
        _id: new Types.ObjectId(id),
        isDeleted: false,
      });

      if (!existingDestination) {
        return next(
          new AppError(responseMessages.NOT_FOUND("Destination"), 404),
        );
      }

      // Authorization check
      if (
        req.user?.role !== EUserRole.ADMIN &&
        existingDestination.author.toString() !== req.user?.id
      ) {
        return next(new AppError(responseMessages.UNAUTHORIZED_ACCESS, 403));
      }

      // Validate references in parallel
      await Promise.all([
        validateReferences(
          Tag,
          updateDestinationDto.tags || [],
          responseMessages.INVALID_TAG_ID,
          { isDeleted: false },
        ),
      ]);

      // Prepare update data
      const updateData: Partial<UpdateDestinationDto> = {
        ...updateDestinationDto,
        ...(updateDestinationDto.tags && {
          tags: updateDestinationDto.tags.map((id) => new Types.ObjectId(id)),
        }),
        ...(updateDestinationDto.status === EStatus.PUBLISHED &&
          !existingDestination.publishedAt && { publishedAt: new Date() }),
      };

      // Perform update with population
      const updatedDestination = await Destination.findByIdAndUpdate(
        id,
        updateData,
        {
          new: true,
        },
      )
        .populate<{
          author: {
            _id: Types.ObjectId;
            fullname: string;
            email: string;
            role: string;
          };
          tags: {
            _id: Types.ObjectId;
            name: string;
            slug: string;
          }[];
        }>([
          { path: "author", select: "fullname email role" },
          { path: "tags", select: "name slug" },
        ])
        .lean();

      if (!updatedDestination) {
        throw new Error("Destination update failed");
      }

      // Build response
      const response = buildPostResponse(updatedDestination);
      return httpResponse(
        req,
        res,
        200,
        responseMessages.DESTINATION_UPDATED,
        response,
      );
    },
  ),
  deleteDestination: asyncHandler(
    async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
      const { id } = req.params;

      // Validate ObjectId format
      if (!Types.ObjectId.isValid(id)) {
        return next(new AppError("Invalid Destination ID", 400));
      }

      // Check Destination existence and ownership in one query
      const destination = await Destination.findOne({
        _id: new Types.ObjectId(id),
        isDeleted: false,
      });

      if (!destination) {
        return next(
          new AppError(responseMessages.NOT_FOUND("Destination"), 404),
        );
      }

      // Authorization check
      if (
        req.user?.role !== EUserRole.ADMIN &&
        destination.author.toString() !== req.user?.id
      ) {
        return next(new AppError(responseMessages.UNAUTHORIZED_ACCESS, 403));
      }

      // Perform soft delete
      const deletedDestination = await Destination.findByIdAndUpdate(
        id,
        {
          isDeleted: true,
          deletedAt: new Date(),
          status: EStatus.ARCHIVED,
        },
        { new: true },
      );

      if (!deletedDestination) {
        throw new Error("Destination deletion failed");
      }

      return httpResponse(req, res, 200, responseMessages.DESTINATION_DELETED, {
        _id: deletedDestination._id,
      });
    },
  ),
};
