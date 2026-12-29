import mongoose, { Schema, Document } from "mongoose";

//import { Document, Model, Schema, Types, model } from 'mongoose';

// --- Enquiry Log Schema [Type] ---
interface IEnquiryLog {
  action:
    | "created"
    | "assigned"
    | "status_changed"
    | "updated"
    | "note_added"
    | "deleted";
  details?: string;
  changedBy: mongoose.Types.ObjectId;
  previousStatus?: string;
  newStatus?: string;
  timestamp?: Date;
}

// Enquiry Log Schema definitions
const enquiryLogSchema = new Schema<IEnquiryLog>(
  {
    action: {
      type: String,
      required: true,
      enum: [
        "created",
        "assigned",
        "status_changed",
        "updated",
        "note_added",
        "deleted",
      ],
    },
    details: { type: String },
    changedBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    previousStatus: { type: String },
    newStatus: { type: String },
    timestamp: { type: Date, default: Date.now },
  },
  { _id: false },
);

// --- Traveller Count Schema [Type] ---
interface ITravellerCount {
  adults: number;
  children?: number;
  infants?: number;
}

// Traveller Count Schema definitions
const travellerCountSchema = new Schema<ITravellerCount>(
  {
    adults: { type: Number, required: true, min: 1 },
    children: { type: Number },
    infants: { type: Number },
  },
  { _id: false },
);

// --- Phone Schema [type] ---
interface IPhone {
  isoCode: string;
  countryCode: string;
  internationalNumber: string;
  nationalNumber?: string;
}

const phoneSchema = new Schema<IPhone>(
  {
    isoCode: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
      maxlength: 2,
    },
    countryCode: {
      type: String,
      required: true,
      trim: true,
      match: [/^\+\d{1,4}$/, "Invalid country code"],
    },
    internationalNumber: {
      type: String,
      required: true,
      trim: true,
      match: [/^\+[\d\s-]+$/, "Invalid phone number"],
    },
    nationalNumber: { type: String, trim: true },
  },
  { _id: false },
);

// --- GeoLocation Schema [type] ---
interface IGeoLocation {
  ip?: string;
  city?: string;
  region?: string;
  country?: string;
  countryCode?: string;
  loc?: string; // Latitude and Longitude as "lat,long"
  postal?: string;
  timezone?: string;
  allowBrowserGeolocation?: boolean;
  browserCoordinates?: {
    type: "Point";
    coordinates: [number, number];
  };
}

const geoLocationSchema = new Schema<IGeoLocation>(
  {
    ip: { type: String, trim: true },
    city: { type: String, trim: true },
    region: { type: String, trim: true },
    country: { type: String, trim: true },
    countryCode: { type: String, trim: true },
    loc: { type: String, trim: true },
    postal: { type: String, trim: true },
    timezone: { type: String, trim: true },
    allowBrowserGeolocation: { type: Boolean, default: false },
    browserCoordinates: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number],
        default: [0, 0],
      },
    },
  },
  { _id: false },
);

// --- Main Enquiry Schema [type] ---
export interface IEnquiry extends Document {
  fullname: string;
  email: string;
  phone: IPhone;
  message?: string;
  type: "lead" | "contact";
  packageSlug?: string;
  travellerCount: ITravellerCount;
  travelDate?: Date;
  status:
    | "pending"
    | "assigned"
    | "working"
    | "resolved"
    | "cancelled"
    | "garbage"
    | "missed";
  assignedTo?: mongoose.Types.ObjectId;
  geoLocation?: IGeoLocation;
  source:
    | "website"
    | "call"
    | "whatsApp"
    | "reference"
    | "email"
    | "text"
    | "api"
    | "admin";
  metadata?: {
    browser?: string;
    os?: string;
    device?: string;
    referrer?: string;
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
  };
  notes?: {
    content: string;
    createdBy: mongoose.Types.ObjectId;
    createdAt?: Date;
  }[];
  log: IEnquiryLog[];
  createdAt?: Date;
  updatedAt?: Date;
}

const enquirySchema = new Schema<IEnquiry>(
  {
    fullname: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      match: [/\S+@\S+\.\S+/, "Invalid email format"],
    },
    phone: { type: phoneSchema, required: true },
    message: { type: String, trim: true },
    type: {
      type: String,
      required: true,
      enum: ["lead", "contact"],
      default: "lead",
    },
    packageSlug: { type: String, trim: true, index: true },
    travellerCount: { type: travellerCountSchema, required: true },
    travelDate: { type: Date },
    status: {
      type: String,
      required: true,
      enum: [
        "pending",
        "assigned",
        "working",
        "resolved",
        "cancelled",
        "garbage",
        "missed",
      ],
      default: "pending",
      index: true,
    },
    assignedTo: { type: Schema.Types.ObjectId, ref: "User" },
    geoLocation: { type: geoLocationSchema },
    source: {
      type: String,
      enum: ["website", "mobile", "api", "admin"],
      default: "website",
    },
    metadata: {
      browser: { type: String, trim: true },
      os: { type: String, trim: true },
      device: { type: String, trim: true },
      referrer: { type: String, trim: true },
      utmSource: { type: String, trim: true },
      utmMedium: { type: String, trim: true },
      utmCampaign: { type: String, trim: true },
    },
    notes: [
      {
        content: { type: String, required: true },
        createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    log: [enquiryLogSchema],
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

// --- Indexes for Performance ---
enquirySchema.index({ createdAt: -1 });
enquirySchema.index({ email: 1 });
enquirySchema.index({ status: 1, createdAt: -1 });
enquirySchema.index({ assignedTo: 1, status: 1 });
enquirySchema.index({ "phone.internationalNumber": 1 }, { sparse: true });

// --- Virtuals ---
enquirySchema.virtual("phone.display").get(function () {
  return this.phone?.internationalNumber || "";
});

enquirySchema.virtual("phone.smsNumber").get(function () {
  return this.phone?.internationalNumber?.replace(/\D/g, "") || "";
});

// --- Pre-Save Hook ---
enquirySchema.pre<IEnquiry>("save", function () {
  if (this.type === "lead" && !this.packageSlug) {
    throw new Error("Package slug is required for lead enquiries");
  }

  if (this.phone && !this.phone.isoCode) {
    this.phone.isoCode = this.geoLocation?.countryCode || "XX";
  }
});

const Enquiry = mongoose.model<IEnquiry>("Enquiry", enquirySchema);
export default Enquiry;
