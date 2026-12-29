import mongoose from "mongoose";
import slugify from "slugify";
import { ICategory } from "../types/CategoryTypes";
import { ECategory } from "../constants/application";

const CategorySchema = new mongoose.Schema<ICategory>(
  {
    name: {
      type: String,
      required: [true, "Please add a category name"],
      unique: true,
      trim: true,
      maxlength: [50, "Category name cannot be more than 50 characters"],
    },
    title: {
      type: String,
      required: [true, "Please add a title"],
      trim: true,
      maxlength: [100, "Title cannot be more than 100 characters"],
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
      default: ECategory.POST,
    },
    featuredImage: String,
    seoTitle: String,
    seoDescription: String,
  },
  { timestamps: true },
);

// Slugify before saving
CategorySchema.pre<ICategory>("save", function () {
  this.slug = slugify(this.name, { lower: true, strict: true });
});

export default mongoose.model<ICategory>("Category", CategorySchema);
