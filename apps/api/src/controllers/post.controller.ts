import { NextFunction, Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import httpResponse from "../utils/httpResponse";
import Post from "../models/post.model";
import Tag from "../models/tag.model";
import Category from "../models/category.model";
import { Model, Types } from "mongoose";
import AppError from "../utils/appError";
import responseMessages from "../constants/responseMessages";
import { AuthenticatedRequest } from "../middlewares/auth.middleware";
import {
  CreatePostDto,
  createPostSchema,
  PostResponseDto,
  PostPaginatedResponse,
  UpdatePostDto,
  updatePostSchema,
} from "../dto/post.dto";
import {
  PopulatedAuthor,
  PopulatedCategory,
  PopulatedTag,
  PopulatedPost,
  IRelatedPostsQuery,
} from "../types/BlogTypes";

import { EStatus, EUserRole, PaginationConfig } from "../constants/application";

import {
  validateJoiSchema,
  validateRelatedPostsQuery,
} from "../services/validation.service";

// // Type for paginated post response
const buildPostResponse = (post: PopulatedPost): PostResponseDto => {
  return {
    _id: post._id,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    content: post.content,
    featuredImage: post.featuredImage,
    status: post.status,
    author: {
      _id: post.author._id,
      fullname: post.author.fullname,
      email: post.author.email,
      role: post.author.role,
    },
    categories: post.categories.map((cat) => ({
      _id: cat._id,
      name: cat.name,
      slug: cat.slug,
    })),
    tags: post.tags.map((tag) => ({
      _id: tag._id,
      name: tag.name,
      slug: tag.slug,
    })),
    meta: {
      views: post.meta.views,
      likes: post.meta.likes,
      shares: post.meta.shares,
      readingTime: post.meta.readingTime,
    },
    seoTitle: post.seoTitle,
    seoDescription: post.seoDescription,
    isFeatured: post.isFeatured,
    publishedAt: post.publishedAt,
    createdAt: post.createdAt,
    updatedAt: post.updatedAt,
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

// Define request type for related posts
// interface IRelatedPostsRequest extends Request {
//   body: IRelatedPostsBody;
// }

export default {
  /**
   * Create a new post
   */
  createPost: asyncHandler(
    async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
      // Validate request body
      const { error, value } = validateJoiSchema<CreatePostDto>(
        createPostSchema,
        req.body,
      );

      if (error) {
        const errors = error.details.map((err) => ({
          field: err.path.join("."),
          message: err.message,
        }));
        return next(
          new AppError(responseMessages.VALIDATION_ERROR, 400, true, errors),
        );
      }

      // Check authentication
      if (!req.user) {
        return next(new AppError(responseMessages.UNAUTHORIZED_ACCESS, 401));
      }

      // Prepare post data with proper typing
      const createPostDto: CreatePostDto = {
        ...value,
        author: new Types.ObjectId(req.user.id),
        status:
          req.user.role === EUserRole.ADMIN ? value.status : EStatus.DRAFT,
      };

      // Validate references in parallel
      await Promise.all([
        validateReferences(
          Category,
          createPostDto.categories || [],
          responseMessages.INVALID_CATEGORY_ID,
        ),
        validateReferences(
          Tag,
          createPostDto.tags || [],
          responseMessages.INVALID_TAG_ID,
          { isDeleted: false },
        ),
      ]);

      // Create post with population in one operation
      const post = await Post.create(createPostDto);
      const populatedPost = await Post.findById(post._id)
        .populate<{
          author: PopulatedAuthor;
          categories: PopulatedCategory[];
          tags: PopulatedTag[];
        }>([
          { path: "author", select: "fullname email" },
          { path: "categories", select: "name slug" },
          { path: "tags", select: "name slug" },
        ])
        .lean();

      if (!populatedPost) {
        return next(new AppError("Post creation failed", 400));
      }

      return httpResponse(
        req,
        res,
        201,
        responseMessages.POST_CREATED,
        buildPostResponse(populatedPost),
      );
    },
  ),
  /**
   * Get recent published posts (optimized for performance)
   */
  getRecentPosts: asyncHandler(
    async (req: Request, res: Response, _next: NextFunction) => {
      const posts = await Post.find({
        status: EStatus.PUBLISHED,
        isDeleted: false,
      })
        .sort({ publishedAt: -1 })
        .limit(PaginationConfig.RECENT_POSTS_LIMIT)
        .populate({
          path: "author",
          select: "fullname avatar",
        })
        .populate({
          path: "categories",
          select: "name slug",
          options: { lean: true },
        })
        .populate({
          path: "tags",
          select: "name slug",
          options: { lean: true },
        })
        .select("title slug excerpt meta featuredImage publishedAt")
        .lean();

      return httpResponse(req, res, 200, "Recent posts fetched", posts);
    },
  ),
  /**
   * Get related posts (optimized with caching consideration)
   */
  getRelatedPosts: asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
      const query = req.query;

      const { error, value } = validateJoiSchema<IRelatedPostsQuery>(
        validateRelatedPostsQuery,
        query,
      );

      if (error) {
        return next(new AppError(responseMessages.INVALID_INPUT, 400));
      }

      // const { postId, limit = PaginationConfig.RELATED_POSTS_LIMIT } = query;

      const { postId, limit = PaginationConfig.RELATED_POSTS_LIMIT } = value;

      if (!Types.ObjectId.isValid(postId)) {
        return next(new AppError("Invalid Post id", 400));
      }

      const currentPost = await Post.findById(postId)
        .select("categories tags")
        .lean();

      if (!currentPost) {
        return next(new AppError(responseMessages.NOT_FOUND("Post"), 404));
      }

      const posts = await Post.find({
        _id: { $ne: new Types.ObjectId(postId) },
        status: EStatus.PUBLISHED,
        isDeleted: false,
        $or: [
          { categories: { $in: currentPost.categories } },
          { tags: { $in: currentPost.tags } },
        ],
      })
        .sort({ publishedAt: -1 })
        .limit(Math.min(Number(limit), PaginationConfig.MAX_POSTS_PER_PAGE))
        .populate("author", "fullname role email")
        .select("title slug excerpt featuredImage meta publishedAt")
        .lean();

      return httpResponse(req, res, 200, "Related posts fetched", posts);
    },
  ),
  /**
   * Get post by slug (with view count increment)
   */
  getPostBySlug: asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
      const { slug } = req.params;

      // Validate slug input
      if (!slug?.trim()) {
        return next(new AppError("Slug is required", 400));
      }
      // First fetch the post without incrementing
      const post = await Post.findOne({
        slug: slug.trim(),
        status: EStatus.PUBLISHED,
        isDeleted: false,
      })
        .populate<{ author: PopulatedAuthor }>("author", "fullname email role")
        .populate<{
          categories: PopulatedCategory[];
        }>("categories", "name slug")
        .populate<{ tags: PopulatedTag[] }>("tags", "name slug")
        .lean();

      if (!post) {
        return next(new AppError(responseMessages.NOT_FOUND("Post"), 404));
      }

      return httpResponse(
        req,
        res,
        200,
        `Post fetched successfully`,
        buildPostResponse(post),
      );
    },
  ),
  /**
   * Get post by ID (with view count increment)
   */
  getPostById: asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
      const { id } = req.params;
      // Validate ObjectId format
      if (!Types.ObjectId.isValid(id)) {
        return next(new AppError("Invalid Post ID format", 400));
      }

      // First fetch the post without incrementing
      const populatedPost = await Post.findOne({
        _id: new Types.ObjectId(id),
        isDeleted: false,
      })
        .populate<{
          author: PopulatedAuthor;
          categories: PopulatedCategory[];
          tags: PopulatedTag[];
        }>([
          { path: "author", select: "fullname email" },
          { path: "categories", select: "name slug" },
          { path: "tags", select: "name slug" },
        ])
        .lean();

      if (!populatedPost) {
        return next(new AppError(responseMessages.NOT_FOUND("Post"), 404));
      }

      return httpResponse(
        req,
        res,
        200,
        responseMessages.POST_FETCHED,
        buildPostResponse(populatedPost),
      );
    },
  ),
  /**
   * Get paginated posts (cursor-based pagination)
   */
  getPaginatedPosts: asyncHandler(async (req: Request, res: Response) => {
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

    // Define type for lean posts with populated fields
    type LeanPostWithPopulated = {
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
      author: {
        _id: Types.ObjectId;
        fullname: string;
        email: string;
        role: string;
      };
      categories: {
        _id: Types.ObjectId;
        name: string;
        slug: string;
      }[];
    };

    // Execute parallel queries
    const [posts, total] = await Promise.all([
      Post.find(query)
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
        }>([
          { path: "author", select: "fullname email role" },
          { path: "categories", select: "name slug" },
        ])
        .select("title slug excerpt featuredImage meta publishedAt")
        .lean<LeanPostWithPopulated[]>(),
      Post.countDocuments(query),
    ]);

    // Process pagination data
    const hasMore = posts.length > parsedLimit;
    const result = hasMore ? posts.slice(0, -1) : posts;
    const nextCursor = hasMore
      ? result[result.length - 1]?.publishedAt?.toISOString()
      : null;

    // Build response with proper typing
    const response: PostPaginatedResponse = {
      result: result.map((post) => ({
        _id: post._id,
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        featuredImage: post.featuredImage,
        publishedAt: post.publishedAt,
        meta: post.meta,
        author: {
          _id: post.author._id,
          fullname: post.author.fullname,
          email: post.author.email,
          role: post.author.role,
        },
        categories: post.categories.map((cat) => ({
          _id: cat._id,
          name: cat.name,
          slug: cat.slug,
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

    return httpResponse(req, res, 200, "Posts fetched successfully", response);
  }),
  /**
   * Update a post (with transaction support)
   */
  updatePost: asyncHandler(
    async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
      const { id } = req.params;

      // Validate ObjectId format
      if (!Types.ObjectId.isValid(id)) {
        return next(new AppError("Invalid Post ID format", 400));
      }

      // Validate request body
      const { error, value } = validateJoiSchema<UpdatePostDto>(
        updatePostSchema,
        req.body,
      );
      if (error) {
        const errors = error.details.map((err) => ({
          field: err.path.join("."),
          message: err.message,
        }));
        return next(
          new AppError(responseMessages.VALIDATION_ERROR, 400, true, errors),
        );
      }

      const updatePostDto: UpdatePostDto = value;
      // Check post existence and ownership
      const existingPost = await Post.findOne({
        _id: new Types.ObjectId(id),
        isDeleted: false,
      });

      if (!existingPost) {
        return next(new AppError(responseMessages.NOT_FOUND("Post"), 404));
      }

      // Authorization check
      if (
        req.user?.role !== EUserRole.ADMIN &&
        existingPost.author.toString() !== req.user?.id
      ) {
        return next(new AppError(responseMessages.UNAUTHORIZED_ACCESS, 403));
      }

      // Validate references in parallel
      await Promise.all([
        validateReferences(
          Category,
          updatePostDto.categories || [],
          responseMessages.INVALID_CATEGORY_ID,
        ),
        validateReferences(
          Tag,
          updatePostDto.tags || [],
          responseMessages.INVALID_TAG_ID,
          { isDeleted: false },
        ),
      ]);

      // Prepare update data
      const updateData: Partial<UpdatePostDto> = {
        ...updatePostDto,
        ...(updatePostDto.categories && {
          categories: updatePostDto.categories.map(
            (id) => new Types.ObjectId(id),
          ),
        }),
        ...(updatePostDto.tags && {
          tags: updatePostDto.tags.map((id) => new Types.ObjectId(id)),
        }),
        ...(updatePostDto.status === EStatus.PUBLISHED &&
          !existingPost.publishedAt && { publishedAt: new Date() }),
      };

      // Perform update with population
      const updatedPost = await Post.findByIdAndUpdate(id, updateData, {
        new: true,
      })
        .populate<{
          author: {
            _id: Types.ObjectId;
            fullname: string;
            email: string;
            role: string;
          };
          categories: {
            _id: Types.ObjectId;
            name: string;
            slug: string;
          }[];
          tags: {
            _id: Types.ObjectId;
            name: string;
            slug: string;
          }[];
        }>([
          { path: "author", select: "fullname email role" },
          { path: "categories", select: "name slug" },
          { path: "tags", select: "name slug" },
        ])
        .lean();

      if (!updatedPost) {
        throw new Error("Post update failed");
      }

      // Build response
      const response = buildPostResponse(updatedPost);
      return httpResponse(
        req,
        res,
        200,
        responseMessages.POST_UPDATED,
        response,
      );
    },
  ),
  deletePost: asyncHandler(
    async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
      const { id } = req.params;

      // Validate ObjectId format
      if (!Types.ObjectId.isValid(id)) {
        return next(new AppError("Invalid Post ID", 400));
      }

      // Check post existence and ownership in one query
      const post = await Post.findOne({
        _id: new Types.ObjectId(id),
        isDeleted: false,
      });

      if (!post) {
        return next(new AppError(responseMessages.NOT_FOUND("Post"), 404));
      }

      // Authorization check
      if (
        req.user?.role !== EUserRole.ADMIN &&
        post.author.toString() !== req.user?.id
      ) {
        return next(new AppError(responseMessages.UNAUTHORIZED_ACCESS, 403));
      }

      // Perform soft delete
      const deletedPost = await Post.findByIdAndUpdate(
        id,
        {
          isDeleted: true,
          deletedAt: new Date(),
          status: EStatus.ARCHIVED,
        },
        { new: true },
      );

      if (!deletedPost) {
        throw new Error("Post deletion failed");
      }

      return httpResponse(req, res, 200, responseMessages.POST_DELETED, {
        _id: deletedPost._id,
      });
    },
  ),
};
