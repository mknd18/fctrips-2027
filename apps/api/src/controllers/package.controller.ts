import { NextFunction, Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import httpResponse from "../utils/httpResponse";
import Package from "../models/package.model";
import Tag from "../models/tag.model";
import Destination from "../models/destination.model";
import { Types, Model } from "mongoose";
import slugify from "slugify";
import AppError from "../utils/appError";
import responseMessages from "../constants/responseMessages";
import { AuthenticatedRequest } from "../middlewares/auth.middleware";
import {
  CreatePackageDto,
  createPackageValidationSchema,
  PackageListResponseDto,
  PackageListSlugsResponseDto,
  PackageResponseDto,
  PaginatedPackageResponse,
  UpdatePackageDto,
  updatePackageValidationSchema,
} from "../dto/package.dto";
import {
  PopulatedPackage,
  PopulatedDestinationInPackage,
} from "../types/PackageTypes";
import {
  EPackageCategoryNames,
  EStatus,
  EUserRole,
  PaginationConfig,
} from "../constants/application";
import { validateJoiSchema } from "../services/validation.service";
// // import { PopulatedDestination } from "../types/DestinationTypes";
import { PopulatedAuthor, PopulatedTag } from "../types/BlogTypes";

import {
  isPopulatedAuthor,
  isPopulatedDestination,
  isPopulatedTag,
} from "../utils/populatedCheck";

// Helper function to build package response
const buildPackageResponse = (pkg: PopulatedPackage): PackageResponseDto => {
  if (!isPopulatedDestination(pkg.destination)) {
    throw new Error("Destination was not properly populated");
  }
  if (!isPopulatedAuthor(pkg.author)) {
    throw new Error("Author was not properly populated");
  }
  return {
    _id: pkg._id,
    title: pkg.title,
    slug: pkg.slug,
    excerpt: pkg.excerpt,
    content: pkg.content,
    durationNights: pkg.durationNights,
    featuredImage: pkg.featuredImage,
    images: Array.isArray(pkg.images) ? pkg.images : [], // Old records hold an object
    highlights: pkg.highlights,
    itinerary: pkg.itinerary,
    inclusions: pkg.inclusions,
    exclusions: pkg.exclusions,
    termsAndConditions: pkg.termsAndConditions,
    packageCategory: pkg.packageCategory,
    tradeFair: pkg.tradeFair,
    offer: pkg.offer,
    rating: pkg.rating,
    stay: pkg.stay,
    flight: pkg.flight,
    price: pkg.price,
    occupancyPrice: pkg.occupancyPrice,
    label: pkg.label,
    template: pkg.template,
    destination: {
      _id: pkg.destination._id,
      name: pkg.destination.name,
      slug: pkg.destination.slug,
      location: pkg.destination.location,
    },
    author: {
      _id: pkg.author._id,
      fullname: pkg.author.fullname,
      email: pkg.author.email,
      role: pkg.author.role,
    },
    tags: pkg.tags?.map((tag) => {
      if (!isPopulatedTag(tag)) {
        throw new Error("Tag was not properly populated");
      }
      return {
        _id: tag._id,
        name: tag.name,
        slug: tag.slug,
      };
    }),
    seoTitle: pkg.seoTitle,
    seoDescription: pkg.seoDescription,
    status: pkg.status,
    publishedAt: pkg.publishedAt,
    createdAt: pkg.createdAt,
    updatedAt: pkg.updatedAt,
  };
};

// Helper function to build package list response
const buildPackageListResponse = (
  pkg: PopulatedPackage, // Temporary any type, will refine with proper types
): PackageListResponseDto => {
  // Verify all required populations
  if (!isPopulatedDestination(pkg.destination)) {
    throw new Error("Destination was not properly populated");
  }
  return {
    _id: pkg._id,
    name: pkg.title, // Using title as name for list view
    title: pkg.title,
    slug: pkg.slug,
    excerpt: pkg.excerpt,
    durationNights: pkg.durationNights,
    featuredImage: pkg.featuredImage,
    inclusions: pkg.inclusions,
    packageCategory: pkg.packageCategory,
    tradeFair: pkg.tradeFair,
    price: pkg.price,
    offer: pkg.offer,
    rating: pkg.rating,
    destination: pkg.destination,
    label: pkg.label,
    tags: pkg.tags?.map((tag) => {
      if (!isPopulatedTag(tag)) {
        throw new Error("Tag was not properly populated");
      }
      return {
        _id: tag._id,
        name: tag.name,
        slug: tag.slug,
      };
    }),
  };
};

/**
 * Validates that referenced documents exist in the database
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

async function ensureSlugIsFree(
  slug: string,
  exceptId?: string,
): Promise<void> {
  const taken = await Package.exists({
    slug,
    isDeleted: false,
    ...(exceptId && { _id: { $ne: new Types.ObjectId(exceptId) } }),
  });
  if (taken) {
    throw new AppError(responseMessages.ALREADY_EXIST("Package", slug), 409);
  }
}

// Reads a number from the query string. Anything else is ignored.
const toNumber = (value: unknown): number | undefined => {
  const parsed = typeof value === "string" && value ? Number(value) : NaN;
  return Number.isFinite(parsed) ? parsed : undefined;
};

export default {
  /**
   * Create a new package
   */
  createPackage: asyncHandler(
    async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
      // Validate request body
      const { error, value } = validateJoiSchema<CreatePackageDto>(
        createPackageValidationSchema,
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

      // Check authentication
      if (!req.user) {
        return next(new AppError(responseMessages.UNAUTHORIZED_ACCESS, 401));
      }

      // Prepare package data with proper typing
      const createPackageDto: CreatePackageDto = {
        ...value,
        slug: value.slug ?? slugify(value.title, { lower: true, strict: true }),
        author: new Types.ObjectId(req.user.id),
        status:
          req.user.role === EUserRole.ADMIN ? value.status : EStatus.DRAFT,
      };

      // Validate references in parallel
      await Promise.all([
        validateReferences(
          Tag,
          createPackageDto.tags || [],
          responseMessages.INVALID_TAG_ID,
          { isDeleted: false },
        ),
        validateReferences(
          Destination,
          [createPackageDto.destination],
          responseMessages.INVALID_DESTINATION_ID,
          { isDeleted: false },
        ),
        ensureSlugIsFree(createPackageDto.slug!),
      ]);

      // console.log("create package DTO", createPackageDto);

      // Create package with population in one operation
      const pkg = await Package.create(createPackageDto);
      const populatedPackage = await Package.findById(pkg._id)
        .populate<{
          author: PopulatedAuthor;
          tags: PopulatedTag[];
          destination: PopulatedDestinationInPackage;
        }>([
          { path: "author", select: "fullname email" },
          { path: "tags", select: "name slug" },
          { path: "destination", select: "name slug location" },
        ])
        .lean();

      // console.log("create package pkg==>", pkg);

      if (!populatedPackage) {
        return next(new AppError("Package creation failed", 400));
      }

      return httpResponse(
        req,
        res,
        201,
        responseMessages.PACKAGE_CREATED,
        buildPackageResponse(populatedPackage),
      );
    },
  ),
  /**
   * Get package by slug
   */
  getPackageBySlug: asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
      const { slug } = req.params;

      // Validate slug input
      if (!slug?.trim()) {
        return next(new AppError("Slug is required", 400));
      }

      // First fetch the package
      const pkg = await Package.findOne({
        slug: slug.trim(),
        status: EStatus.PUBLISHED,
        isDeleted: false,
      })
        .populate<{ author: PopulatedAuthor }>("author", "fullname email role")
        .populate<{ tags: PopulatedTag[] }>("tags", "name slug")
        .populate<{ destination: PopulatedDestinationInPackage }>(
          "destination",
          "name slug location",
        )
        .lean();

      if (!pkg) {
        return next(new AppError(responseMessages.NOT_FOUND("Package"), 404));
      }

      const response = buildPackageResponse(pkg as PopulatedPackage);

      return httpResponse(
        req,
        res,
        200,
        "Package fetched successfully",
        response,
      );
    },
  ),
  /**
   * Get package by ID
   */
  getPackageById: asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
      const { id } = req.params;

      // Validate ObjectId format
      if (!Types.ObjectId.isValid(id)) {
        return next(new AppError("Invalid Package ID format", 400));
      }

      // First fetch the package
      const pkg = await Package.findOne({
        _id: new Types.ObjectId(id),
        isDeleted: false,
      })
        .populate<{
          author: PopulatedAuthor;
          tags: PopulatedTag[];
          destination: PopulatedDestinationInPackage;
        }>([
          { path: "author", select: "fullname email" },
          { path: "tags", select: "name slug" },
          { path: "destination", select: "name slug location" },
        ])
        .lean();

      if (!pkg) {
        return next(new AppError(responseMessages.NOT_FOUND("Package"), 404));
      }

      return httpResponse(
        req,
        res,
        200,
        responseMessages.PACKAGE_FETCHED,
        buildPackageResponse(pkg),
      );
    },
  ),
  /**
   * Get paginated packages (cursor-based pagination with filtering)
   */
  getPaginatedPackages: asyncHandler(async (req: Request, res: Response) => {
    const {
      cursor,
      limit = PaginationConfig.DEFAULT_PAGE_LIMIT,
      category,
      destination,
      minPrice,
      maxPrice,
      duration,
      search,
    } = req.query;

    // Validate and parse input
    const parsedLimit = Math.min(
      Number(limit),
      PaginationConfig.MAX_POSTS_PER_PAGE,
    );

    // Define query type
    type PackageQuery = {
      status: EStatus;
      isDeleted: boolean;
      publishedAt?: { $lt: Date };
      "packageCategory.name"?: EPackageCategoryNames;
      destination?: Types.ObjectId;
      $or?: Array<{
        "price.discountedPrice": { $gte?: number; $lte?: number } | null;
        "price.listPrice"?: { $gte?: number; $lte?: number };
      }>;
      durationNights?: number;
      $text?: { $search: string };
    };

    const query: PackageQuery = {
      status: EStatus.PUBLISHED,
      isDeleted: false,
    };

    // Validate cursor
    if (cursor && typeof cursor === "string" && !isNaN(Date.parse(cursor))) {
      query.publishedAt = { $lt: new Date(cursor) };
    }

    // Apply filters
    if (category) {
      query["packageCategory.name"] = category as EPackageCategoryNames;
    }

    if (destination && Types.ObjectId.isValid(destination as string)) {
      query.destination = new Types.ObjectId(destination as string);
    }

    // The price a visitor pays: the discounted price if there is one
    const min = toNumber(minPrice);
    const max = toNumber(maxPrice);
    if (min !== undefined || max !== undefined) {
      const range = {
        ...(min !== undefined && { $gte: min }),
        ...(max !== undefined && { $lte: max }),
      };
      query.$or = [
        { "price.discountedPrice": range },
        { "price.discountedPrice": null, "price.listPrice": range },
      ];
    }

    if (duration) {
      query.durationNights = Number(duration);
    }

    if (search) {
      query.$text = { $search: String(search) };
    }

    // Execute parallel queries
    const [packages, total] = await Promise.all([
      Package.find(query)
        .sort({ publishedAt: -1 })
        .limit(parsedLimit + 1)
        .populate<{
          author: {
            _id: Types.ObjectId;
            fullname: string;
            email: string;
            role: string;
          };
          destination: PopulatedDestinationInPackage;
          tags: {
            _id: Types.ObjectId;
            name: string;
            slug: string;
          }[];
        }>([
          { path: "author", select: "fullname email role" },
          { path: "destination", select: "name slug location" },
          { path: "tags", select: "name slug" },
        ])
        .select(
          "title slug excerpt durationNights featuredImage packageCategory tradeFair inclusions price offer rating destination label tags publishedAt",
        )
        .lean(),
      Package.countDocuments(query),
    ]);

    // Process pagination data
    const hasMore = packages.length > parsedLimit;
    const result = hasMore ? packages.slice(0, -1) : packages;
    const nextCursor = hasMore
      ? result[result.length - 1]?.publishedAt?.toISOString()
      : null;

    // Build response
    const response: PaginatedPackageResponse = {
      result: result.map(buildPackageListResponse),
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
      "Packages fetched successfully",
      response,
    );
  }),
  /**
   * Get paginated packages (cursor-based pagination with filtering)
   */
  getPackageSlugs: asyncHandler(async (req: Request, res: Response) => {
    // Define query type
    type PackageQuery = {
      status: EStatus;
      isDeleted: boolean;
    };

    const query: PackageQuery = {
      status: EStatus.PUBLISHED,
      isDeleted: false,
    };

    // Execute parallel queries
    const packages: {
      _id: Types.ObjectId;
      title: string;
      slug: string;
      updatedAt: Date;
    }[] = await Package.find(query).select("title slug updatedAt").lean();

    // Build response
    const response: PackageListSlugsResponseDto = {
      result: packages,
    };

    return httpResponse(
      req,
      res,
      200,
      "Packages fetched successfully",
      response,
    );
  }),
  /**
   * Get similar packages based on category or destination
   */
  getSimilarPaginatedPackages: asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
      const { packageId, limit = 5 } = req.query;

      // Validate packageId
      if (!packageId || !Types.ObjectId.isValid(packageId as string)) {
        return next(new AppError("Valid packageId is required", 400));
      }

      // First get the current package to determine similarity
      const currentPackage = await Package.findById(packageId)
        .select("packageCategory destination")
        .lean();

      if (!currentPackage) {
        return next(new AppError(responseMessages.NOT_FOUND("Package"), 404));
      }

      // Build query for similar packages
      const query = {
        _id: { $ne: new Types.ObjectId(packageId as string) },
        status: EStatus.PUBLISHED,
        isDeleted: false,
        $or: [
          {
            "packageCategory.name": currentPackage.packageCategory.name,
          },
          {
            destination: currentPackage.destination,
          },
        ],
      };

      // Execute query
      const similarPackages = await Package.find(query)
        .limit(Number(limit))
        .populate<{
          destination: PopulatedDestinationInPackage;
        }>("destination", "name slug location")
        .select(
          "title slug excerpt durationNights featuredImage packageCategory tradeFair price offer rating destination",
        )
        .lean();

      return httpResponse(
        req,
        res,
        200,
        "Similar packages fetched successfully",
        (similarPackages as unknown as PopulatedPackage[]).map(
          buildPackageListResponse,
        ),
      );
    },
  ),
  /**
   * Update a package
   */
  updatePackage: asyncHandler(
    async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
      const { id } = req.params;

      // Validate ObjectId format
      if (!Types.ObjectId.isValid(id)) {
        return next(new AppError("Invalid Package ID format", 400));
      }

      // Validate request body
      const { error, value } = validateJoiSchema<UpdatePackageDto>(
        updatePackageValidationSchema,
        req.body,
      );
      if (error) {
        const errors = error.details.map((err) => ({
          field: err.path.join("."),
          message: err.message,
        }));

        return next(
          new AppError(
            responseMessages.VALIDATION_ERROR,
            400,
            true,
            errors,
            null,
          ),
        );
      }

      const updatePackageDto: UpdatePackageDto = value;

      // Check package existence and ownership
      const existingPackage = await Package.findOne({
        _id: new Types.ObjectId(id),
        isDeleted: false,
      });

      if (!existingPackage) {
        return next(new AppError(responseMessages.NOT_FOUND("Package"), 404));
      }

      // Authorization check
      if (
        req.user?.role !== EUserRole.ADMIN &&
        existingPackage.author.toString() !== req.user?.id
      ) {
        return next(new AppError(responseMessages.UNAUTHORIZED_ACCESS, 403));
      }

      // Validate references in parallel
      await Promise.all([
        validateReferences(
          Tag,
          updatePackageDto.tags || [],
          responseMessages.INVALID_TAG_ID,
          { isDeleted: false },
        ),
        validateReferences(
          Destination,
          [updatePackageDto.destination].filter(
            (id): id is string | Types.ObjectId => id !== undefined,
          ),
          responseMessages.INVALID_DESTINATION_ID,
          { isDeleted: false },
        ),
        updatePackageDto.slug && ensureSlugIsFree(updatePackageDto.slug, id),
      ]);

      // Prepare update data
      const updateData: Partial<UpdatePackageDto> = {
        ...updatePackageDto,
        ...(updatePackageDto.tags && {
          tags: updatePackageDto.tags.map((id) => new Types.ObjectId(id)),
        }),
        ...(updatePackageDto.destination && {
          destination: new Types.ObjectId(updatePackageDto.destination),
        }),
      };

      // save() runs the model's publish checks and sets publishedAt.
      // findByIdAndUpdate skips them.
      existingPackage.set(updateData);
      await existingPackage.save();

      const updatedPackage = await Package.findById(id)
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
          destination: PopulatedDestinationInPackage;
        }>([
          { path: "author", select: "fullname email role" },
          { path: "tags", select: "name slug" },
          { path: "destination", select: "name slug location" },
        ])
        .lean();

      if (!updatedPackage) {
        throw new Error("Package update failed");
      }

      // Build response
      const response = buildPackageResponse(updatedPackage);
      return httpResponse(
        req,
        res,
        200,
        responseMessages.PACKAGE_UPDATED,
        response,
      );
    },
  ),
  /**
   * Delete a package (soft delete)
   */
  deletePackage: asyncHandler(
    async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
      const { id } = req.params;

      // Validate ObjectId format
      if (!Types.ObjectId.isValid(id)) {
        return next(new AppError("Invalid Package ID", 400));
      }

      // Check Package existence and ownership in one query
      const pkg = await Package.findOne({
        _id: new Types.ObjectId(id),
        isDeleted: false,
      });

      if (!pkg) {
        return next(new AppError(responseMessages.NOT_FOUND("Package"), 404));
      }

      // Authorization check
      if (
        req.user?.role !== EUserRole.ADMIN &&
        pkg.author.toString() !== req.user?.id
      ) {
        return next(new AppError(responseMessages.UNAUTHORIZED_ACCESS, 403));
      }

      // Perform soft delete
      const deletedPackage = await Package.findByIdAndUpdate(
        id,
        {
          isDeleted: true,
          deletedAt: new Date(),
          status: EStatus.ARCHIVED,
        },
        { new: true },
      );

      if (!deletedPackage) {
        throw new Error("Package deletion failed");
      }

      return httpResponse(req, res, 200, responseMessages.PACKAGE_DELETED, {
        _id: deletedPackage._id,
      });
    },
  ),
};
