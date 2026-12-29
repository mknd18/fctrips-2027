// src/models/tag.model.ts
import mongoose from "mongoose";
import slugify from "slugify";
import { ITag } from "../types/TagTypes";

import { ETagType } from "../constants/application";

const TagSchema = new mongoose.Schema<ITag>(
  {
    name: {
      type: String,
      required: [true, "Please add a tag name"],
      unique: true,
      trim: true,
      maxlength: [30, "Tag name cannot be more than 30 characters"],
    },
    slug: {
      type: String,
      unique: true,
      index: true,
    },
    description: {
      type: String,
      maxlength: [200, "Description cannot be more than 200 characters"],
    },
    type: {
      type: String,
      enum: Object.values(ETagType),
      default: ETagType.POST,
    },
    featuredImage: String,
    seoTitle: String,
    seoDescription: String,
    isDeleted: {
      type: Boolean,
      default: false,
    },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);

// Slugify before saving
TagSchema.pre<ITag>("save", function () {
  this.slug = slugify(this.name, { lower: true, strict: true });
});

// Indexes for better query performance
TagSchema.index({ name: 1, isDeleted: 1 });
TagSchema.index({ slug: 1, isDeleted: 1 });
TagSchema.index({ type: 1, isDeleted: 1 });
TagSchema.index({ createdAt: -1 });

export default mongoose.model<ITag>("Tag", TagSchema);
