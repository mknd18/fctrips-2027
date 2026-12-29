import { Request, Response, NextFunction } from "express";
// import { PopulatedLead, PopulatedPackageForLead } from "../types/LeadTypes";
import { PopulatedPackageForLead } from "../types/LeadTypes";
import {
  CreateLeadDto,
  publicLeadValidationSchema,
  //   LeadWebFormResponseDto,
  //   LeadResponseBackedUserDto,
} from "../dto/lead.dto";
// import { PopulatedAuthor } from "../types/BlogTypes";
// import { isPopulatedTag } from "../utils/populatedCheck";
import { asyncHandler } from "../utils/asyncHandler";
import { validateJoiSchema } from "../services/validation.service";
import AppError from "../utils/appError";
import responseMessages from "../constants/responseMessages";
import { ELeadSource, ELeadStatus } from "../constants/application";
import Lead from "../models/lead.model";
import httpResponse from "../utils/httpResponse";

import { EnquiryEmailData } from "../utils/emailTemplates";
import { addEmailQueue } from "../queues/emailQueue";
import config from "../config/config";

// const buildLeadResponse = (lead: PopulatedLead): LeadResponseBackedUserDto => {
//   return {
//     _id: lead._id,
//     fullname: lead.fullname,
//     email: lead.email,
//     phone: lead.phone,
//     message: lead.message,
//     travellerCount: lead.travellerCount,
//     package: lead.package
//       ? {
//           _id: lead.package._id,
//           title: lead.package.title,
//           slug: lead.package.slug,
//           destination: {
//             _id: lead.package.destination._id,
//             name: lead.package.destination.name,
//             slug: lead.package.destination.slug,
//             location: {
//               country: lead.package.destination.location.country,
//               region: lead.package.destination.location.region,
//               city: lead.package.destination.location.city,
//               coordinates: lead.package.destination.location?.coordinates,
//             },
//           },
//           status: lead.package.status,
//           price: lead.package.price,
//           durationNights: lead.package.durationNights,
//           packageCategory: {
//             name: lead.package.packageCategory.name,
//             grouping: lead.package.packageCategory.grouping,
//           },
//           author: {
//             _id: lead.package.author._id,
//             fullname: lead.package.author.fullname,
//             email: lead.package.author.email,
//             role: lead.package.author.role,
//           },
//           tags: lead.package.tags?.map((tag) => {
//             if (!isPopulatedTag(tag)) {
//               throw new Error("Tag was not properly populated");
//             }
//             return {
//               _id: tag._id,
//               name: tag.name,
//               slug: tag.slug,
//             };
//           }),
//         }
//       : undefined,
//     packageQuery: lead.packageQuery,
//     travelDate: lead.travelDate,
//     geoLocation: lead.geoLocation,
//     meta: lead.meta,
//     notes: lead.notes?.map((note) => ({
//       content: note.content,
//       author: {
//         _id: note.author._id,
//         fullname: note.author.fullname,
//         email: note.author.email,
//         role: note.author.role,
//       },
//       createdAt: note?.createdAt,
//     })),
//     assigned: lead.assigned
//       ? {
//           _id: lead.assigned._id,
//           fullname: lead.assigned.fullname,
//           email: lead.assigned.email,
//           role: lead.assigned.role,
//         }
//       : undefined,
//     priority: lead.priority,
//     source: lead.source,
//     logs: lead.logs.map((log) => ({
//       action: log.action,
//       leadStatus: log.leadStatus,
//       previousStatus: log?.previousStatus,
//       details: log?.details,
//       author: log.author
//         ? {
//             _id: log.author._id,
//             fullname: log.author.fullname,
//             email: log.author.email,
//             role: log.author.role,
//           }
//         : undefined,
//       timestamp: log.timestamp,
//     })),
//     status: lead.status,
//     isDeleted: lead.isDeleted,
//     deletedAt: lead.deletedAt,
//     createdAt: lead.createdAt,
//     updatedAt: lead.updatedAt,
//   };
// };

// const buildWebFormResponse = (lead: PopulatedLead): LeadWebFormResponseDto => {
//   return {
//     _id: lead._id,
//     fullname: lead.fullname,
//     email: lead.email,
//     phone: lead.phone,
//     message: lead.message,
//   };
// };

// Enquiries from the contact page have no package.
const buildEnquiryDetails = (
  pkg: PopulatedPackageForLead | null | undefined,
  message?: string,
): string => {
  const lines = pkg
    ? [
        `Package Name: ${pkg.title}`,
        `Destination: ${pkg.destination?.name ?? "Not available"}`,
        `Duration: ${pkg.durationNights} Nights`,
        `Package URL: ${config.FRONTEND_URL}/package/${pkg.slug}`,
      ]
    : ["General enquiry (no package selected)"];

  if (message) lines.push(`Message: ${message}`);
  return lines.join("\n");
};

export default {
  /** create lead */
  createLead: asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
      // Validate request body
      const { error, value } = validateJoiSchema<CreateLeadDto>(
        publicLeadValidationSchema,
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

      // Prepare lead data with proper typing
      const createLeadDto: CreateLeadDto = {
        ...value,
        source: ELeadSource.WEBSITE_CONTACT_FORM,
        status: ELeadStatus.NEW,
      };

      // Create lead with population in one operation
      const lead = await Lead.create(createLeadDto);
      const checkLead = await Lead.findById(lead._id)
        .populate<{
          package?: PopulatedPackageForLead | null;
        }>([
          {
            path: "package",
            select: "title slug durationNights destination",
            populate: { path: "destination", select: "name" },
          },
        ])
        .lean();

      if (!checkLead) {
        return next(new AppError("Lead creation failed", 400));
      }

      // Account confirmaton mail
      const leadEmailData: EnquiryEmailData = {
        mailto: config.WEBSITE.contact.email,
        subject: "New Sales Lead Received - fctrips.com",
        fullname: checkLead.fullname,
        email: checkLead.email,
        phone: checkLead.phone?.nationalNumber ?? "",
        message: buildEnquiryDetails(checkLead.package, checkLead.message),
        createdAt: new Date(),
      };

      // The lead is already saved, so the reply does not wait for the email queue
      // or fail with it. addEmailQueue logs any failure.
      void addEmailQueue({ type: "enquiry", data: leadEmailData }).catch(
        () => undefined,
      );

      /* Welcome Email
      // Account confirmaton mail
      const welcomeEmailData: WelcomeEmailData = {
        id: String(checkLead._id),
        mailto: checkLead.email,
        subject: `Welcome to ${config.WEBSITE.brandName}`,
        fullname: checkLead.fullname,
      };

      await addEmailQueue({ type: "welcome", data: welcomeEmailData });
      */

      //   const response = buildWebFormResponse(checkLead);
      const response = {
        _id: checkLead._id,
        fullname: checkLead.fullname,
        email: checkLead.email,
        phone: checkLead.phone,
        message: checkLead.message,
      };

      return httpResponse(
        req,
        res,
        201,
        responseMessages.WEB_FORM_ENQUIRY_CREATED,
        response,
      );
    },
  ),
};
