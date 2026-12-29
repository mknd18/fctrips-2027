import mongoose, { Model } from "mongoose";
import slugify from "slugify";
import {
  IDestination,
  IFaq,
  IFaqQnA,
  IHighlight,
  ILocation,
  IPopularAttractionItem,
  IThingsToCarry,
} from "../types/DestinationTypes";
import { ECurrency, EDestinationType, EStatus } from "../constants/application";

interface IDestinationModel extends Model<IDestination, object> {
  softDelete(destinationId: string): Promise<IDestination | null>;
  restore(destinationId: string): Promise<IDestination | null>;
}

const HighlightSchema = new mongoose.Schema<IHighlight>({
  name: { type: String, required: true },
  caption: { type: String, required: true },
  description: { type: String, required: true },
  imgSrc: { type: String, required: true },
});

const LocationSchema = new mongoose.Schema<ILocation>(
  {
    country: { type: String, required: true },
    region: { type: String, required: true },
    city: { type: String, required: true },
    coordinates: { type: [Number] },
  },
  { _id: false },
);

const popularAttractionItemSchemaSchema =
  new mongoose.Schema<IPopularAttractionItem>({
    name: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String },
    openingHours: { type: String },
    entryFee: { type: String },
  });

const ThingsToCarrySchema = new mongoose.Schema<IThingsToCarry>({
  title: { type: String, required: true },
  list: { type: [String], required: true },
});

const FaqQnASchema = new mongoose.Schema<IFaqQnA>({
  ques: { type: String, required: true },
  ans: { type: String, required: true },
});

const FaqSchema = new mongoose.Schema<IFaq>({
  title: { type: String, required: true },
  list: { type: [FaqQnASchema], required: true },
});

const DestinationSchema = new mongoose.Schema<IDestination, IDestinationModel>(
  {
    name: {
      type: String,
      required: [true, "Please add a destination Name"],
      trim: true,
      maxlength: [100, "Title cannot be more than 100 characters"],
      unique: true,
      index: true,
    },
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
      default: "default-destination.jpg",
    },
    images: [
      {
        type: String,
      },
    ],
    highlights: { type: [HighlightSchema] },
    currency: {
      type: String,
      enum: Object.values(ECurrency),
    },
    weather: { type: String },
    popularAttractions: {
      type: [popularAttractionItemSchemaSchema],
    },
    bestTimeToVisit: { type: String },
    localLanguages: { type: [String] },
    localCuisine: { type: [String] },
    timeDifference: { type: String },

    location: { type: LocationSchema, required: true, index: true },
    thingsToCarry: { type: ThingsToCarrySchema },
    faq: { type: [FaqSchema] },

    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    tags: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Tag",
        index: true,
      },
    ],
    seoTitle: {
      type: String,
      maxlength: [100, "SEO title cannot be more than 100 characters"],
    },
    seoDescription: {
      type: String,
      maxlength: [200, "SEO description cannot be more than 200 characters"],
    },
    destinationType: {
      type: String,
      enum: Object.values(EDestinationType),
      default: EDestinationType.WORLD,
    },
    status: {
      type: String,
      enum: Object.values(EStatus),
      default: EStatus.DRAFT,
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
    publishedAt: {
      type: Date,
      index: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

// Indexes
// A slug is unique among destinations that are not deleted
DestinationSchema.index(
  { slug: 1 },
  {
    name: "slug_live",
    unique: true,
    partialFilterExpression: { isDeleted: false },
  },
);
// DestinationSchema.index({ status: 1, publishedAt: -1 });
DestinationSchema.index({
  status: 1,
  isDeleted: 1,
  publishedAt: -1,
});
DestinationSchema.index({
  name: "text",
  title: "text",
  content: "text",
  excerpt: "text",
});
DestinationSchema.index({ tags: 1, publishedAt: -1 });

// Generate slug before saving
DestinationSchema.pre("save", function () {
  if (!this.isModified("name")) return;
  this.slug = slugify(this.name, { lower: true, strict: true });
});

// Set publishedAt when status changes to published
DestinationSchema.pre("save", function () {
  if (
    this.isModified("status") &&
    this.status === EStatus.PUBLISHED &&
    !this.publishedAt
  ) {
    this.publishedAt = new Date();
  }
});

// DestinationSchema.pre("findOneAndUpdate", function (next) {
//   if (this.getUpdate()?.isDeleted === true) {
//     this.setUpdate({
//       ...this.getUpdate(),
//       status: EStatus.ARCHIVED,
//     });
//   }
//   next();
// });

// Virtual for author details (without sensitive info)
DestinationSchema.virtual("authorDetails", {
  ref: "User",
  localField: "author",
  foreignField: "_id",
  justOne: true,
  options: {
    select: "fullname email role createdAt", // Customize as needed
  },
});

// Static method for soft delete
DestinationSchema.statics.softDelete = async function (postId: string) {
  return this.findByIdAndUpdate(
    postId,
    { isDeleted: true, deletedAt: new Date() },
    { new: true },
  );
};

// Static method for restore
DestinationSchema.statics.restore = async function (postId: string) {
  return this.findByIdAndUpdate(
    postId,
    { isDeleted: false, deletedAt: null },
    { new: true },
  );
};

export default mongoose.model<IDestination, IDestinationModel>(
  "Destination",
  DestinationSchema,
);
