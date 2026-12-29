import Joi from "joi";
import { Types } from "mongoose";
import {
  ELeadAction,
  ELeadSource,
  ELeadStatus,
  ERoomType,
} from "../constants/application";
import {
  IGeoLocation,
  ILeadLog,
  IMetaInfo,
  INote,
  IPackageQuery,
  IPhoneNumber,
  ITravellerCount,
  PopulatedLeadLog,
  PopulatedNote,
  PopulatedPackageForLead,
} from "../types/LeadTypes";
import { IPackage, PopulatedPackage } from "../types/PackageTypes";
import { PopulatedAuthor } from "../types/BlogTypes";

export interface CreateLeadDto {
  fullname: string;
  email: string;
  phone: IPhoneNumber;
  message?: string;
  travellerCount?: ITravellerCount;
  package?: Types.ObjectId | IPackage;
  packageQuery?: IPackageQuery;
  travelDate?: Date;
  geoLocation?: IGeoLocation;
  meta?: IMetaInfo;
  notes?: INote[];
  assigned?: Types.ObjectId;
  priority?: number;
  source: ELeadSource;
  logs: ILeadLog[];
  status: ELeadStatus;
}

export interface UpdateLeadDto extends Partial<CreateLeadDto> {
  _id: Types.ObjectId;
  fullname?: string;
  email?: string;
  phone?: IPhoneNumber;
  source?: ELeadSource;
  log?: ILeadLog[];
  status?: ELeadStatus;
}
// validation schema for phone number
export const phoneNumberValidationSchema = Joi.object<IPhoneNumber>({
  isoCode: Joi.string().required().max(2).messages({
    "string.empty": "ISO Code is required",
    "string.max": "ISO cone cannot exceed 2 characters",
  }),
  countryCode: Joi.string()
    .pattern(/^\+\d{1,4}$/)
    .required()
    .messages({
      "string.pattern.base": "Country Code must be in the format +1234",
      "string.empty": "Country Code is required",
    }),
  internationalNumber: Joi.string()
    .pattern(/^\+[\d\s-]+$/)
    .required()
    .messages({
      "string.pattern.base":
        "International Number must be in the format +1234567890",
      "string.empty": "Internation Number is required",
    }),
  nationalNumber: Joi.string()
    .max(10)
    .messages({
      "string.pattern.base": "National Number must be in the format 999999999",
      "string.max": "Indian mobile number cannot exceed 10 characters",
    })
    .optional(),
}).options({ abortEarly: false });

// validation schema for traveller count
export const travellerCountValidationSchema = Joi.object<ITravellerCount>({
  adults: Joi.number().required().min(1).messages({
    "number.base": "Number of adults must be a number",
    "number.min": "At least one adult is required",
    "any.required": "Number of adults is required",
  }),
  children: Joi.number().optional().min(0).messages({
    "number.base": "Number of children must be a number",
    "number.min": "Number of children cannot be negative",
  }),
  infants: Joi.number().optional().min(0).messages({
    "number.base": "Number of infants must be a number",
    "number.min": "Number of infants cannot be negative",
  }),
}).options({ abortEarly: false });

// validation schema for package query
export const packageQueryValidationSchema = Joi.object<IPackageQuery>({
  destination: Joi.string().max(100).optional().messages({
    "string.max": "Destination cannot exceed 100 characters",
  }),
  travelDate: Joi.date().optional().messages({
    "date.base": "Travel date must be a valid date",
  }),
  duration: Joi.string().max(50).optional().messages({
    "string.max": "Duration cannot exceed 50 characters",
  }),
  budget: Joi.string().max(100).optional().messages({
    "string.max": "Budget cannot exceed 100 characters",
  }),
  inclusions: Joi.array().items(Joi.string().max(100)).optional().messages({
    "array.items": "Inclusions must be an array of strings",
    "string.max": "Each inclusion cannot exceed 100 characters",
  }),
  exclusions: Joi.array().items(Joi.string().max(100)).optional().messages({
    "array.items": "Exclusions must be an array of strings",
    "string.max": "Each exclusion cannot exceed 100 characters",
  }),
  specialRequests: Joi.string().max(200).optional().messages({
    "string.max": "Special requests cannot exceed 200 characters",
  }),
  preferredAirlines: Joi.array()
    .items(Joi.string().max(50))
    .optional()
    .messages({
      "array.items": "Preferred airlines must be an array of strings",
      "string.max": "Each preferred airline cannot exceed 50 characters",
    }),
  preferredRoomType: Joi.string()
    .valid(...Object.values(ERoomType))
    .optional()
    .messages({
      "any.only": `Preferred room type must be one of: ${Object.values(ERoomType).join(", ")}`,
    }),
  preferredMealType: Joi.string().max(50).optional().messages({
    "string.max": "Preferred meal type cannot exceed 50 characters",
  }),
  additionalServices: Joi.array()
    .items(Joi.string().max(100))
    .optional()
    .messages({
      "array.items": "Additional services must be an array of strings",
      "string.max": "Each additional service cannot exceed 100 characters",
    }),
  preferredActivities: Joi.array()
    .items(Joi.string().max(100))
    .optional()
    .messages({
      "array.items": "Preferred activities must be an array of strings",
      "string.max": "Each preferred activity cannot exceed 100 characters",
    }),
  preferredTransport: Joi.string().max(100).optional().messages({
    "string.max": "Preferred transport cannot exceed 100 characters",
  }),
}).options({ abortEarly: false });

// validation schema for GeoLocation
export const geoLocationValidationSchema = Joi.object<IGeoLocation>({
  loc: Joi.string()
    .pattern(/^-?\d+(\.\d+)?,\s*-?\d+(\.\d+)?$/)
    .optional()
    .messages({
      "string.pattern.base":
        "Location must be in the format 'latitude,longitude'",
    }),
  country: Joi.string().max(100).optional().messages({
    "string.max": "Country cannot exceed 100 characters",
  }),
  state: Joi.string().max(100).optional().messages({
    "string.max": "State cannot exceed 100 characters",
  }),
  city: Joi.string().max(100).optional().messages({
    "string.max": "City cannot exceed 100 characters",
  }),
  postalCode: Joi.string().max(20).optional().messages({
    "string.max": "Postal code cannot exceed 20 characters",
  }),
  ip: Joi.string().ip({ cidr: "forbidden" }).optional().messages({
    "string.ip": "IP address must be a valid IP format",
  }),
  timezone: Joi.string().max(50).optional().messages({
    "string.max": "Timezone cannot exceed 50 characters",
  }),
  allowBrowserGeolocation: Joi.boolean().optional(),
  browserCoordinates: Joi.array()
    .items(Joi.number().required())
    .length(2)
    .optional()
    .messages({
      "array.length": "Browser coordinates must contain exactly two numbers",
      "array.items": "Browser coordinates must be an array of numbers",
    }),
}).options({ abortEarly: false });

// validation schema for meta information
export const metaInfoValidationSchema = Joi.object<IMetaInfo>({
  browser: Joi.string().max(100).optional().messages({
    "string.max": "Browser cannot exceed 100 characters",
  }),
  os: Joi.string().max(100).optional().messages({
    "string.max": "Operating System cannot exceed 100 characters",
  }),
  device: Joi.string().max(100).optional().messages({
    "string.max": "Device cannot exceed 100 characters",
  }),
  referrer: Joi.string().uri().optional().messages({
    "string.uri": "Referrer must be a valid URL",
  }),
  utmSource: Joi.string().max(100).optional().messages({
    "string.max": "UTM Source cannot exceed 100 characters",
  }),
  utmMedium: Joi.string().max(100).optional().messages({
    "string.max": "UTM Medium cannot exceed 100 characters",
  }),
  utmCampaign: Joi.string().max(100).optional().messages({
    "string.max": "UTM Campaign cannot exceed 100 characters",
  }),
  userAgent: Joi.string().max(500).optional().messages({
    "string.max": "User Agent cannot exceed 500 characters",
  }),
});

// validation schema for note
export const noteValidationSchema = Joi.object<INote>({
  content: Joi.string().required().max(500).messages({
    "string.empty": "Note content is required",
    "string.max": "Note content cannot exceed 500 characters",
  }),
  createdAt: Joi.date().optional().messages({
    "date.base": "Created At must be a valid date",
  }),
}).options({ abortEarly: false });

// validation schema for lead log
export const leadLogValidationSchema = Joi.object<ILeadLog>({
  action: Joi.string()
    .valid(...Object.values(ELeadAction), ...Object.values(ELeadStatus))
    .required()
    .messages({
      "any.only": `Action must be one of ${[
        ...Object.values(ELeadAction),
        ...Object.values(ELeadStatus),
      ].join(", ")}`,
      "string.empty": "Action is required",
    }),
  details: Joi.string().optional().max(500).messages({
    "string.max": "Details cannot exceed 500 characters",
    "string.empty": "Details cannot be empty",
  }),
  previousStatus: Joi.string()
    .valid(...Object.values(ELeadAction), ...Object.values(ELeadStatus))
    .optional()
    .messages({
      "any.only": `Previous Status must be one of ${[
        ...Object.values(ELeadAction),
        ...Object.values(ELeadStatus),
      ].join(", ")}`,
    }),
  leadStatus: Joi.string()
    .valid(...Object.values(ELeadAction), ...Object.values(ELeadStatus))
    .optional()
    .messages({
      "any.only": `Lead Status must be one of ${[
        ...Object.values(ELeadAction),
        ...Object.values(ELeadStatus),
      ].join(", ")}`,
      "string.empty": "Lead Status cannot be empty",
    }),
});

// validation schema for CreateLeadDto
export const createLeadValidationSchema = Joi.object<CreateLeadDto>({
  fullname: Joi.string().required().max(100).messages({
    "string.empty": "Fullname is required",
    "string.max": "Fullname cannot exceed 100 characters",
  }),
  email: Joi.string().email().required().messages({
    "string.empty": "Email is required",
    "string.email": "Invalid email format",
  }),
  phone: phoneNumberValidationSchema.required(),
  message: Joi.string().optional().max(500).messages({
    "string.max": "Message cannot exceed 500 characters",
  }),
  travellerCount: travellerCountValidationSchema.optional(),
  package: Joi.string()
    .hex()
    .length(24)
    .messages({
      "string.hex": "Package ID must be a valid MongoDB ID",
      "string.length": "Package ID must be 24 characters",
    })
    .optional(),
  packageQuery: packageQueryValidationSchema.optional(),
  travelDate: Joi.date().optional().messages({
    "date.base": "Travel date must be a valid date",
  }),
  geoLocation: geoLocationValidationSchema.optional(),
  meta: metaInfoValidationSchema.optional(),
  notes: Joi.array().items(noteValidationSchema).optional().messages({
    "array.items": "Notes must be an array of valid note objects",
  }),
  assigned: Joi.string().hex().length(24).optional().messages({
    "string.hex": "Assigned ID must be a valid MongoDB ID",
    "string.length": "Assigned ID must be 24 characters",
  }),
  priority: Joi.number().integer().min(1).max(5).optional().messages({
    "number.base": "Priority must be a number",
    "number.min": "Priority must be at least 1",
    "number.max": "Priority cannot exceed 5",
  }),
  logs: Joi.array().items(leadLogValidationSchema).optional().messages({
    "array.items": "Log must be an array of valid lead log objects",
  }),
  source: Joi.string()
    .valid(...Object.values(ELeadSource))
    .default(ELeadSource.WEBSITE_LEAD_FORM)
    .messages({
      "any.only": `Lead Source must be one of ${Object.values(ELeadSource).join(", ")}`,
    })
    .optional(),
  status: Joi.string()
    .valid(...Object.values(ELeadStatus))
    .default(ELeadStatus.NEW)
    .messages({
      "any.only": `Status must be one of ${Object.values(ELeadStatus).join(", ")}`,
    })
    .optional(),
}).options({ abortEarly: false });

// The public form may not set staff fields. They are dropped, not refused,
// so an enquiry is never lost because of an extra field.
export const publicLeadValidationSchema = createLeadValidationSchema.fork(
  ["notes", "assigned", "priority", "logs", "source", "status"],
  () => Joi.any().strip(),
);

// validation schema for UpdateLeadDto
export const updateLeadValidationSchema = Joi.object<UpdateLeadDto>({
  _id: Joi.string().hex().length(24).required().messages({
    "string.hex": "Lead ID must be a valid MongoDB ID",
    "string.length": "Lead ID must be 24 characters",
    "any.required": "Lead ID is required",
  }),
  fullname: Joi.string().optional().max(100).messages({
    "string.max": "Fullname cannot exceed 100 characters",
    "string.empty": "Fullname cannot be empty",
  }),
  email: Joi.string().email().optional().messages({
    "string.email": "Invalid email format",
    "string.empty": "Email cannot be empty",
  }),
  phone: phoneNumberValidationSchema.optional(),
  message: Joi.string().optional().max(500).messages({
    "string.max": "Message cannot exceed 500 characters",
    "string.empty": "Message cannot be empty",
  }),
  travellerCount: travellerCountValidationSchema.optional(),
  package: Joi.string().hex().length(24).optional().messages({
    "string.hex": "Package ID must be a valid MongoDB ID",
    "string.length": "Package ID must be 24 characters",
  }),
  packageQuery: packageQueryValidationSchema.optional(),
  travelDate: Joi.date().optional().messages({
    "date.base": "Travel date must be a valid date",
  }),
  geoLocation: geoLocationValidationSchema.optional(),
  meta: metaInfoValidationSchema.optional(),
  notes: Joi.array().items(noteValidationSchema).optional().messages({
    "array.items": "Notes must be an array of valid note objects",
  }),
  assigned: Joi.string().hex().length(24).optional().messages({
    "string.hex": "Assigned ID must be a valid MongoDB ID",
    "string.length": "Assigned ID must be 24 characters",
  }),
  priority: Joi.number().integer().min(1).max(5).optional().messages({
    "number.base": "Priority must be a number",
    "number.min": "Priority must be at least 1",
    "number.max": "Priority cannot exceed 5",
  }),
  logs: Joi.array().items(leadLogValidationSchema).optional().messages({
    "array.items": "Log must be an array of valid lead log objects",
  }),
  source: Joi.string()
    .valid(...Object.values(ELeadSource))
    .optional()
    .messages({
      "any.only": `Lead Source must be one of ${Object.values(ELeadSource).join(", ")}`,
      "string.empty": "Lead Source cannot be empty",
    }),
  status: Joi.string()
    .valid(...Object.values(ELeadStatus))
    .optional()
    .messages({
      "any.only": `Status must be one of ${Object.values(ELeadStatus).join(", ")}`,
      "string.empty": "Status cannot be empty",
    }),
}).options({ abortEarly: false });

// Lead Response DTO for Backed User
export interface LeadResponseBackedUserDto<
  TAssigned = Types.ObjectId | PopulatedAuthor,
  TPackage = Types.ObjectId | PopulatedPackageForLead,
  TNotes = PopulatedNote,
  TLogs = PopulatedLeadLog,
> {
  _id: Types.ObjectId;
  fullname: string;
  email: string;
  phone: IPhoneNumber;
  message?: string;
  travellerCount?: ITravellerCount;
  package?: TPackage;
  packageQuery?: IPackageQuery;
  travelDate?: Date;
  geoLocation?: IGeoLocation;
  meta?: IMetaInfo;
  notes?: TNotes[];
  assigned?: TAssigned;
  priority?: number;
  source: ELeadSource;
  logs: TLogs[];
  status: ELeadStatus;
  isDeleted: boolean;
  deletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export type LeadWebFormResponseDto = Omit<
  LeadResponseBackedUserDto,
  | "package"
  | "packageQuery"
  | "travelDate"
  | "geoLocation"
  | "meta"
  | "notes"
  | "assigned"
  | "priority"
  | "logs"
  | "source"
  | "travellerCount"
  | "logs"
  | "travellerCount"
  | "status"
  | "isDeleted"
  | "deletedAt"
  | "createdAt"
  | "updatedAt"
> & {
  _id: Types.ObjectId;
  fullname: string;
  email: string;
  phone: IPhoneNumber;
  message?: string;
};

export interface LeadListResponseDto<
  TAssigned = Types.ObjectId | PopulatedAuthor,
  TPackage = Types.ObjectId | PopulatedPackage,
> {
  _id: Types.ObjectId;
  fullname: string;
  email: string;
  phone: IPhoneNumber;
  travellerCount?: ITravellerCount;
  package?: TPackage;
  packageQuery?: IPackageQuery;
  travelDate?: Date;
  geoLocation?: IGeoLocation;
  assigned?: TAssigned;
  priority?: number;
  source: ELeadSource;
  status: ELeadStatus;
}

export interface PaginatedLeadResponse {
  result: LeadListResponseDto[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  nextCursor?: string | null;
  hasMore?: boolean;
}

export interface LeadResponseDtpWithDeletedAt
  extends LeadResponseBackedUserDto {
  deletedAt: Date | null;
}
