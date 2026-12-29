import mongoose, { Model } from "mongoose";
// import mongoose from "mongoose";
import slugify from "slugify";
import AppError from "../utils/appError";
import {
  ECurrency,
  EIcon,
  ELabel,
  EOfferName,
  EPackageCategoryGroup,
  EPackageCategoryNames,
  ERoomType,
  EStatus,
  ETemplate,
  ETradeFairRegion,
} from "../constants/application";
import {
  IPackageFlight,
  IItineraryItem,
  IOccupancyPrice,
  IPackageOffer,
  IPackage,
  IPackageCategory,
  IPackageHighlight,
  IPrice,
  IPackageStay,
  ITradeFair,
  TFlightTiming,
} from "../types/PackageTypes";

interface IPackageModel extends Model<IPackage, object> {
  softDelete(packageId: string): Promise<IPackage | null>;
  restore(packageId: string): Promise<IPackage | null>;
}

const PackageHighlightSchema = new mongoose.Schema<IPackageHighlight>({
  name: {
    type: String,
    required: [true, "Please add a highlight attraction name"],
    trim: true,
    maxlength: [50, "Highlight name cannot be more than 50 characters"],
  },
  caption: {
    type: String,
    trim: true,
    maxlength: [50, "Highlight Caption cannot be more than 50 characters"],
  },
  description: {
    type: String,
    trim: true,
    maxlength: [
      100,
      "Highlight Description cannot be more than 100 characters",
    ],
  },
  image: { type: String, required: true, trim: true },
});

const ItinerarySchema = new mongoose.Schema<IItineraryItem>({
  day: {
    type: String,
    required: [true, "Please add a itinerary day "],
    trim: true,
    max: [15, "Itinerary day cannot be more than 15 characters"],
  },
  title: {
    type: String,
    trim: true,
    max: [100, "Itinerary title cannot be more than 100 characters"],
  },
  subheading: {
    type: String,
    trim: true,
    max: [100, "Itinerary subheading cannot be more than 100 characters"],
  },
  description: {
    type: String,
    required: [true, "Please add a itinerary decription"],
    trim: true,
    max: [750, "Itinerary description cannot be more than 750 characters"],
  },
  meals: {
    type: String,
    trim: true,
    max: [100, "Itinerary meals cannot be more than 100 characters"],
  },
  stay: {
    type: String,
    trim: true,
    max: [100, "Itinerary stay cannot be more than 100 characters"],
  },
  eventThumbnail: {
    type: String,
    trim: true,
  },
  icons: {
    type: [String],
    enum: Object.values(EIcon),
    default: undefined,
  },
  highlights: {
    type: [String],
  },
  images: {
    type: [String],
    default: undefined,
  },
});

const PriceSchema = new mongoose.Schema<IPrice>(
  {
    listPrice: {
      type: Number,
      required: [true, "List Price is required"],
    },
    discountedPrice: {
      type: Number,
    },
    currency: {
      type: String,
      enum: Object.values(ECurrency),
      required: true,
      default: ECurrency.INR,
    },
    priceNote: {
      type: String,
      trim: true,
    },
  },
  { _id: false },
);

const OccupancyPriceSchema = new mongoose.Schema<IOccupancyPrice>(
  {
    single: { type: PriceSchema, default: undefined },
    double: { type: PriceSchema, default: undefined },
    triple: { type: PriceSchema, default: undefined },
  },
  { _id: false },
);

const OfferSchema = new mongoose.Schema<IPackageOffer>(
  {
    name: {
      type: String,
      enum: Object.values(EOfferName),
      required: [true, "Offer name is required"],
    },
    discount: {
      type: Number,
      required: [true, "Offer discount amount is required"],
    },
    offerNote: { type: String },
    offerStartDate: { type: Date },
    offerEndDate: { type: Date },
  },
  { _id: false },
);

const StaySchema = new mongoose.Schema<IPackageStay>({
  name: {
    type: String,
    required: [true, "Hotel name is required"],
    max: [100, "Hotel name cannot be more than 100 characters"],
  },
  rating: {
    type: Number,
    required: [true, "Please enter hotel rating start in number"],
  },
  description: {
    type: String,
    max: [100, "Hotel description cannot be more than 100 characters"],
  },
  address: {
    type: String,
    required: [true, "Hotel address is required"],
    max: [100, "Hotel address cannot be more than 100 characters"],
  },
  images: {
    type: [String],
  },
  roomType: {
    type: String,
    enum: Object.values(ERoomType),
    default: ERoomType.DOUBLE,
    required: [true, "Room type is required"],
  },
});

const FlightTimingSchema = new mongoose.Schema<TFlightTiming>({
  airportCode: {
    type: String,
    required: [true, "Airport Code is required"],
    max: [3, "Airport code cannot be more than 3 characters"],
    uppercase: true,
  },
  airportOrigin: {
    type: String,
    required: [true, "Airport Origin is required"],
    max: [25, "Airport Origin cannot exceed 25 characters"],
  },
  airportName: {
    type: String,
    required: [true, "Airport Name is required"],
    max: [100, "Airport name cannot exceed 100 characters"],
  },
  time: {
    type: Date,
    required: [true, "Flight timing is required"],
  },
});

const FlightSchema = new mongoose.Schema<IPackageFlight>({
  airlineName: {
    type: String,
    required: [true, "Please add airline name"],
    trim: true,
    maxlength: [15, "Airline name cannot be more than 15 characters"],
  },
  airlineCode: {
    type: String,
    required: [true, "Please add airline code"],
    trim: true,
    maxlength: [5, "Airline code cannot be more than 5 characters"],
  },
  airlineNumber: {
    type: String,
    required: [true, "Please add airline number"],
    trim: true,
    maxlength: [5, "Airline Number cannot be more than 5 characters"],
  },
  departFrom: {
    type: FlightTimingSchema,
    required: true,
  },
  arriveTo: {
    type: FlightTimingSchema,
    required: true,
  },
});

const PackageCategorySchema = new mongoose.Schema<IPackageCategory>(
  {
    name: {
      type: String,
      enum: Object.values(EPackageCategoryNames),
      default: EPackageCategoryNames.LEISURE,
      required: true,
    },
    grouping: {
      type: String,
      enum: Object.values(EPackageCategoryGroup),
      default: EPackageCategoryGroup.INDIVIDUAL,
      required: true,
    },
  },
  { _id: false },
);

const TradeFairSchema = new mongoose.Schema<ITradeFair>(
  {
    fairName: { type: String, required: true, trim: true, maxlength: 100 },
    startsOn: { type: Date, required: true },
    endsOn: { type: Date, required: true },
    city: { type: String, required: true, trim: true, maxlength: 50 },
    country: { type: String, required: true, trim: true, maxlength: 50 },
    venue: { type: String, trim: true, maxlength: 150 },
    region: {
      type: String,
      enum: Object.values(ETradeFairRegion),
      default: ETradeFairRegion.GLOBAL,
    },
    exhibitorsNote: { type: String, trim: true, maxlength: 50 },
  },
  { _id: false },
);

const PackageSchema = new mongoose.Schema<IPackage, IPackageModel>(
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
      maxlength: [200, "Excerpt cannot be more than 200 characters"],
    },
    content: {
      type: String,
    },
    durationNights: {
      type: Number,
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
    },
    images: {
      type: [String],
    },
    highlights: {
      type: [PackageHighlightSchema],
    },

    itinerary: {
      type: [ItinerarySchema],
    },
    inclusions: {
      type: [String],
    },
    exclusions: {
      type: [String],
    },
    termsAndConditions: {
      type: [String],
    },
    packageCategory: {
      type: PackageCategorySchema,
      required: [true, "Package Category is required"],
      index: true,
    },
    tradeFair: {
      type: TradeFairSchema,
    },
    price: {
      type: PriceSchema,
    },
    occupancyPrice: {
      type: OccupancyPriceSchema,
    },
    offer: {
      type: OfferSchema,
    },
    label: {
      type: String,
      enum: Object.values(ELabel),
    },
    template: {
      type: String,
      enum: Object.values(ETemplate),
    },
    rating: {
      type: Number,
    },
    seoTitle: {
      type: String,
      maxlength: [100, "SEO title cannot be more than 100 characters"],
    },
    seoDescription: {
      type: String,
      maxlength: [200, "SEO description cannot be more than 200 characters"],
    },

    stay: {
      type: [StaySchema],
      default: undefined,
    },
    flight: {
      type: [FlightSchema],
      default: undefined,
    },

    tags: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Tag",
        index: true,
      },
    ],
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    destination: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Destination",
      required: true,
      index: true,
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
// A slug is unique among packages that are not deleted
PackageSchema.index(
  { slug: 1 },
  {
    name: "slug_live",
    unique: true,
    partialFilterExpression: { isDeleted: false },
  },
);
PackageSchema.index(
  { status: 1, isDeleted: 1, publishedAt: -1 },
  { name: "public_list" },
);
PackageSchema.index(
  { title: "text", excerpt: "text", content: "text" },
  { name: "package_search" },
);
PackageSchema.index({ tags: 1, publishedAt: -1 });
// Generate a slug only when none is set, so a live page keeps its address
PackageSchema.pre("save", function () {
  if (this.slug) return;
  this.slug = slugify(this.title, { lower: true, strict: true });
});
// Drafts may be incomplete. Publishing needs everything the page shows.
PackageSchema.pre("validate", function () {
  if (!this.isModified("status") || this.status !== EStatus.PUBLISHED) {
    return;
  }
  const missing = [
    !this.excerpt && "excerpt",
    !this.content && "content",
    this.durationNights == null && "durationNights",
    !this.itinerary?.length && "itinerary",
  ].filter(Boolean);
  if (missing.length) {
    throw new AppError(`Cannot publish. Missing: ${missing.join(", ")}`, 400);
  }
});
// Set publishedAt when status changes to published
PackageSchema.pre("save", function () {
  if (
    this.isModified("status") &&
    this.status === EStatus.PUBLISHED &&
    !this.publishedAt
  ) {
    this.publishedAt = new Date();
  }
});
// Static method for soft delete
PackageSchema.statics.softDelete = async function (postId: string) {
  return this.findByIdAndUpdate(
    postId,
    { isDeleted: true, deletedAt: new Date() },
    { new: true },
  );
};

// Static method for restore
PackageSchema.statics.restore = async function (postId: string) {
  return this.findByIdAndUpdate(
    postId,
    { isDeleted: false, deletedAt: null },
    { new: true },
  );
};

export default mongoose.model<IPackage, IPackageModel>(
  "Package",
  PackageSchema,
);
