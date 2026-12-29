import mongoose, { Model } from "mongoose";
import slugify from "slugify";
import { IPost } from "../types/BlogTypes";
import { EStatus } from "../constants/application";

interface IPostMethods {
  incrementViewCount(): Promise<void>;
  incrementLikeCount(): Promise<void>;
  incrementShareCount(): Promise<void>;
}

interface IPostModel extends Model<IPost, object, IPostMethods> {
  softDelete(postId: string): Promise<IPost | null>;
  restore(postId: string): Promise<IPost | null>;
}

const PostSchema = new mongoose.Schema<IPost, IPostModel, IPostMethods>(
  {
    title: {
      type: String,
      required: [true, "Please add a title"],
      trim: true,
      maxlength: [100, "Title cannot be more than 100 characters"],
    },
    slug: {
      type: String,
    },
    excerpt: {
      type: String,
      required: [true, "Please add an excerpt"],
      maxlength: [200, "Excerpt cannot be more than 200 characters"],
    },
    content: {
      type: String,
      required: [true, "Please add content"],
    },
    // featuredImage: {
    //   type: String,
    //   default: "default-post.jpg",
    //   validate: {
    //     validator: (value: string) => {
    //       // Basic URL validation (can be enhanced)
    //       return /^(https?:\/\/|\/).+/.test(value);
    //     },
    //     message: "Featured image must be a valid URL or path",
    //   },
    // },
    featuredImage: {
      type: String,
      default: "default-post.jpg",
    },
    status: {
      type: String,
      enum: Object.values(EStatus),
      default: EStatus.DRAFT,
      index: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    categories: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        index: true,
      },
    ],
    tags: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Tag",
        index: true,
      },
    ],
    meta: {
      views: {
        type: Number,
        default: 0,
        min: 0,
      },
      likes: {
        type: Number,
        default: 0,
        min: 0,
      },
      shares: {
        type: Number,
        default: 0,
        min: 0,
      },
      readingTime: {
        type: Number, // in minutes
        default: 0,
        min: 0,
      },
    },
    seoTitle: {
      type: String,
      maxlength: [100, "SEO title cannot be more than 100 characters"],
    },
    seoDescription: {
      type: String,
      maxlength: [200, "SEO description cannot be more than 200 characters"],
    },
    publishedAt: {
      type: Date,
      index: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
      index: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
      index: true,
    },
    deletedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

// Indexes
// A slug is unique among posts that are not deleted
PostSchema.index(
  { slug: 1 },
  {
    name: "slug_live",
    unique: true,
    partialFilterExpression: { isDeleted: false },
  },
);
PostSchema.index({ status: 1, publishedAt: -1 });
PostSchema.index({ title: "text", content: "text", excerpt: "text" });
PostSchema.index({ "meta.views": -1 });
PostSchema.index({ "meta.likes": -1 });
PostSchema.index({ categories: 1, publishedAt: -1 });
PostSchema.index({ tags: 1, publishedAt: -1 });
PostSchema.index({ isFeatured: 1, publishedAt: -1 });
PostSchema.index({ author: 1, publishedAt: -1 });

// Generate slug before saving
PostSchema.pre("save", function () {
  if (!this.isModified("title")) return;

  this.slug = slugify(this.title, { lower: true, strict: true });
  // const randomSuffix = Math.floor(Math.random() * 10000);
  // this.slug = `${slug}-${randomSuffix}`;
});

// Calculate reading time before saving
PostSchema.pre("save", function () {
  if (this.isModified("content")) {
    const wordsPerMinute = 200;
    const wordCount = this.content.split(/\s+/).length;
    this.meta.readingTime = Math.ceil(wordCount / wordsPerMinute);
  }
});

// Set publishedAt when status changes to published
PostSchema.pre("save", function () {
  if (
    this.isModified("status") &&
    this.status === EStatus.PUBLISHED &&
    !this.publishedAt
  ) {
    this.publishedAt = new Date();
  }
});

// Virtual for comments
PostSchema.virtual("comments", {
  ref: "Comment",
  localField: "_id",
  foreignField: "post",
  justOne: false,
});

// Virtual for author details (without sensitive info)
PostSchema.virtual("authorDetails", {
  ref: "User",
  localField: "author",
  foreignField: "_id",
  justOne: true,
  options: {
    select: "fullname email role createdAt", // Customize as needed
  },
});

// Method to increment view count
PostSchema.methods.incrementViewCount = async function () {
  this.meta.views += 1;
  await this.save();
};

// PostSchema.methods.incrementViewCount = async function() {
//   this.meta.views += 1;
//   await this.save();
// };

// Method to increment like count
PostSchema.methods.incrementLikeCount = async function () {
  this.meta.likes += 1;
  await this.save();
};

// Method to increment share count
PostSchema.methods.incrementShareCount = async function () {
  this.meta.shares += 1;
  await this.save();
};

// Static method for soft delete
PostSchema.statics.softDelete = async function (postId: string) {
  return this.findByIdAndUpdate(
    postId,
    { isDeleted: true, deletedAt: new Date() },
    { new: true },
  );
};

// Static method for restore
PostSchema.statics.restore = async function (postId: string) {
  return this.findByIdAndUpdate(
    postId,
    { isDeleted: false, deletedAt: null },
    { new: true },
  );
};

export default mongoose.model<IPost, IPostModel>("Post", PostSchema);
