import { isIP } from "node:net";
import mongoose, { Model } from "mongoose";
import {
  IGeoLocation,
  ILead,
  ILeadLog,
  IMetaInfo,
  INote,
  IPackageQuery,
  IPhoneNumber,
  ITravellerCount,
} from "../types/LeadTypes";
import {
  ELeadAction,
  ELeadSource,
  ELeadStatus,
  ERoomType,
} from "../constants/application";

interface ILeadModel extends Model<ILead, object> {
  softDelete(leadId: string): Promise<ILead | null>;
  restore(leadId: string): Promise<ILead | null>;
}

const PhoneNumberSchema = new mongoose.Schema<IPhoneNumber>(
  {
    isoCode: {
      type: String,
      required: [true, "ISO code is required"],
      trim: true,
      uppercase: true,
      maxlength: [2, "ISO code cannot exceed 2 characters"],
    },
    countryCode: {
      type: String,
      required: [true, "Country code is required"],
      trim: true,
      match: [/^\+\d{1,4}$/, "Invalid country code format"],
    },
    internationalNumber: {
      type: String,
      required: [true, "International number is required"],
      trim: true,
      match: [/^\+[\d\s-]+$/, "Invalid phone number format"],
    },
    nationalNumber: {
      type: String,
      trim: true,
      maxlength: [10, "National number cannot exceed 10 characters"],
    },
  },
  { _id: false },
);

const TravellerCountSchema = new mongoose.Schema<ITravellerCount>(
  {
    adults: {
      type: Number,
      required: [true, "Number of adults is required"],
      min: [1, "At least one adult is required"],
      default: 1,
    },
    children: {
      type: Number,
      min: [0, "Number of children cannot be negative"],
      default: 0,
    },
    infants: {
      type: Number,
      min: [0, "Number of infants cannot be negative"],
      default: 0,
    },
  },
  { _id: false },
);

const PackageQuerySchema = new mongoose.Schema<IPackageQuery>(
  {
    duration: {
      type: String,
      trim: true,
      maxlength: [50, "Duration cannot exceed 50 characters"],
    },
    travelDate: {
      type: Date,
    },
    destination: {
      type: String,
      trim: true,
      maxlength: [100, "Destination cannot exceed 100 characters"],
    },
    budget: {
      type: String,
      trim: true,
      maxlength: [100, "Budget cannot exceed 100 characters"],
    },
    inclusions: {
      type: [String],
      trim: true,
    },
    exclusions: {
      type: [String],
      trim: true,
    },
    specialRequests: {
      type: String,
      trim: true,
    },
    preferredAirlines: {
      type: [String],
      trim: true,
    },
    preferredRoomType: {
      type: String,
      enum: Object.values(ERoomType),
    },
    preferredMealType: {
      type: String,
      trim: true,
    },
    additionalServices: {
      type: [String],
      trim: true,
    },
    preferredActivities: {
      type: [String],
      trim: true,
    },
    preferredTransport: {
      type: String,
      trim: true,
    },
  },
  { _id: false },
);

const GeoLocationSchema = new mongoose.Schema<IGeoLocation>(
  {
    loc: {
      type: String, // Latitude and Longitude as "lat,long"
      trim: true,
      match: [/^-?\d+(\.\d+)?,\s*-?\d+(\.\d+)?$/, "Invalid coordinates format"],
    },
    country: {
      type: String,
      trim: true,
    },
    state: {
      type: String,
      trim: true,
    },
    city: {
      type: String,
      trim: true,
    },
    postalCode: {
      type: String,
      trim: true,
      maxlength: [20, "Postal code cannot exceed 20 characters"],
    },
    ip: {
      type: String,
      trim: true,
      validate: {
        validator: (v: string) => isIP(v) !== 0, // IPv4 or IPv6
        message: "Invalid IP address format",
      },
    },
    timezone: {
      type: String,
      trim: true,
      maxlength: [50, "Timezone cannot exceed 50 characters"],
    },
    allowBrowserGeolocation: {
      type: Boolean,
      default: false,
    },
    browserCoordinates: {
      type: [String],
      validate: {
        validator: function (v: string[]) {
          // Empty when the visitor did not share a location
          return (
            v.length === 0 ||
            (v.length === 2 &&
              v.every((coord) => /^-?\d+(\.\d+)?$/.test(coord)))
          );
        },
        message:
          "Browser coordinates must be an array of two valid numbers (latitude, longitude)",
      },
    },
  },
  { _id: false },
);

const MetaInfoSchema = new mongoose.Schema<IMetaInfo>(
  {
    browser: {
      type: String,
      trim: true,
    },
    os: {
      type: String,
      trim: true,
    },
    device: {
      type: String,
      trim: true,
    },
    userAgent: {
      type: String,
      trim: true,
    },
    referrer: {
      type: String,
      trim: true,
    },
    utmSource: {
      type: String,
      trim: true,
    },
    utmMedium: {
      type: String,
      trim: true,
    },
    utmCampaign: {
      type: String,
      trim: true,
    },
  },
  { _id: false },
);

const NoteSchema = new mongoose.Schema<INote>(
  {
    content: {
      type: String,
      required: [true, "Note content is required"],
      trim: true,
      maxlength: [1000, "Note content cannot exceed 1000 characters"],
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Created by is required"],
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false },
);

const LeadLogSchema = new mongoose.Schema<ILeadLog>(
  {
    action: {
      type: String,
      enum: [...Object.values(ELeadStatus), ...Object.values(ELeadAction)],
      required: [true, "Action is required"],
    },
    details: {
      type: String,
      trim: true,
      maxlength: [500, "Details cannot exceed 500 characters"],
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    previousStatus: {
      type: String,
      enum: Object.values(ELeadStatus),
      default: ELeadStatus.NEW,
    },
    leadStatus: {
      type: String,
      enum: Object.values(ELeadStatus),
      default: ELeadStatus.NEW,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false },
);

const LeadSchema = new mongoose.Schema<ILead, ILeadModel>(
  {
    fullname: {
      type: String,
      required: [true, "Fullname is required"],
      trim: true,
      maxlength: [100, "Fullname cannot exceed 100 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [/\S+@\S+\.\S+/, "Invalid email format"],
    },
    phone: {
      type: PhoneNumberSchema,
      required: [true, "Phone number is required"],
    },
    message: {
      type: String,
      trim: true,
      maxlength: [500, "Message cannot exceed 500 characters"],
    },
    travellerCount: {
      type: TravellerCountSchema,
    },
    package: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Package",
      index: true,
    },
    packageQuery: {
      type: PackageQuerySchema,
    },
    travelDate: {
      type: Date,
      index: true,
      validate: {
        validator: function (v: Date) {
          return v ? v >= new Date() : true; // Ensure travel date is not in the past
        },
        message: "Travel date cannot be in the past",
      },
    },
    geoLocation: {
      type: GeoLocationSchema,
    },
    meta: {
      type: MetaInfoSchema,
    },
    notes: {
      type: [NoteSchema],
    },
    assigned: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      index: true,
    },
    priority: {
      type: Number,
    },
    logs: {
      type: [LeadLogSchema],
      default: [],
    },
    source: {
      type: String,
      enum: Object.values(ELeadSource),
      default: ELeadSource.WEBSITE_LEAD_FORM,
      index: true,
    },
    status: {
      type: String,
      enum: Object.values(ELeadStatus),
      default: ELeadStatus.NEW,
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
    toJSON: {
      virtuals: true,
    },
    toObject: {
      virtuals: true,
    },
  },
);

// Static method for restore
LeadSchema.statics.restore = async function (leadId: string) {
  return this.findByIdAndUpdate(
    leadId,
    { isDeleted: false, deletedAt: null },
    { new: true },
  );
};

export default mongoose.model<ILead, ILeadModel>("Lead", LeadSchema);
