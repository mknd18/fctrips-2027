// import { Request, Response, NextFunction } from "express";
// import Enquiry, { IEnquiry } from "../models/enquiry.model";
// import User from "../models/user.model";
// import Joi from "joi";
// import axios from "axios";
// import geoip from "geoip-lite";

// // --- Joi Validation Schema ---
// const enquirySchema = Joi.object({
//   fullname: Joi.string().trim().required(),
//   email: Joi.string().email().trim().required(),
//   phone: Joi.object({
//     isoCode: Joi.string().max(2).required(),
//     countryCode: Joi.string()
//       .pattern(/^\+\d{1,4}$/)
//       .required(),
//     internationalNumber: Joi.string()
//       .pattern(/^\+[\d\s\-]+$/)
//       .required(),
//     nationalNumber: Joi.string().optional(),
//   }).required(),
//   message: Joi.string().trim().optional(),
//   type: Joi.string().valid("lead", "contact").required(),
//   packageSlug: Joi.string().trim().optional(),
//   travellerCount: Joi.object({
//     adults: Joi.number().min(1).required(),
//     children: Joi.number().min(0).optional(),
//     infants: Joi.number().min(0).optional(),
//   }).required(),
//   travelDate: Joi.date().optional(),
//   recaptchaToken: Joi.string().optional(),
// });

// // --- reCAPTCHA Verification Function ---
// const verifyRecaptcha = async (token: string): Promise<boolean> => {
//   try {
//     const { data } = await axios.post(
//       `https://www.google.com/recaptcha/api/siteverify`,
//       null,
//       {
//         params: {
//           secret: process.env.RECAPTCHA_SECRET_KEY,
//           response: token,
//         },
//       },
//     );
//     return data.success;
//   } catch (error) {
//     console.error("reCAPTCHA verification failed:", error.message);
//     return false;
//   }
// };

// // --- Helper: Get Geo Location Data ---
// const getGeoLocation = (ip: string | undefined) => {
//   if (!ip) return {};
//   const geo = geoip.lookup(ip);
//   return geo
//     ? {
//         ip,
//         city: geo.city,
//         region: geo.region,
//         country: geo.country,
//         loc: geo.ll ? `${geo.ll[0]},${geo.ll[1]}` : undefined,
//         timezone: geo.timezone,
//       }
//     : {};
// };

// // --- Controller Methods ---
// export const createEnquiry = async (
//   req: Request,
//   res: Response,
//   next: NextFunction,
// ) => {
//   try {
//     // Validate Request Body
//     const { error, value } = enquirySchema.validate(req.body);
//     if (error) return res.status(400).json({ error: error.details[0].message });

//     // Verify reCAPTCHA if provided
//     if (value.recaptchaToken) {
//       const isHuman = await verifyRecaptcha(value.recaptchaToken);
//       if (!isHuman)
//         return res.status(400).json({ error: "reCAPTCHA verification failed" });
//     }

//     // Assign Geo-location Data
//     const geoLocation = req.body.geoLocation?.allowBrowserGeolocation
//       ? req.body.geoLocation
//       : getGeoLocation(req.ip);

//     // Create Enquiry
//     const enquiry: IEnquiry = new Enquiry({
//       ...value,
//       geoLocation,
//       status: "pending",
//       log: [{ action: "created", changedBy: null }],
//     });

//     await enquiry.save();
//     res
//       .status(201)
//       .json({ message: "Enquiry submitted successfully", enquiry });
//   } catch (err) {
//     next(err);
//   }
// };

// // --- Get All Enquiries (Admin) ---
// export const getAllEnquiries = async (
//   req: Request,
//   res: Response,
//   next: NextFunction,
// ) => {
//   try {
//     const { page = 1, limit = 10, status } = req.query;
//     const filters: any = status ? { status } : {};

//     const enquiries = await Enquiry.find(filters)
//       .populate("assignedTo", "fullname email")
//       .sort({ createdAt: -1 })
//       .skip((Number(page) - 1) * Number(limit))
//       .limit(Number(limit));

//     const total = await Enquiry.countDocuments(filters);
//     res.json({ total, page: Number(page), limit: Number(limit), enquiries });
//   } catch (err) {
//     next(err);
//   }
// };

// // --- Get Single Enquiry by ID ---
// export const getEnquiryById = async (
//   req: Request,
//   res: Response,
//   next: NextFunction,
// ) => {
//   try {
//     const enquiry = await Enquiry.findById(req.params.id).populate(
//       "assignedTo",
//       "fullname email",
//     );
//     if (!enquiry) return res.status(404).json({ error: "Enquiry not found" });
//     res.json(enquiry);
//   } catch (err) {
//     next(err);
//   }
// };

// // --- Assign Enquiry to an Employee ---
// export const assignEnquiry = async (
//   req: Request,
//   res: Response,
//   next: NextFunction,
// ) => {
//   try {
//     const { userId } = req.body;
//     const enquiry = await Enquiry.findById(req.params.id);
//     if (!enquiry) return res.status(404).json({ error: "Enquiry not found" });

//     const user = await User.findById(userId);
//     if (!user) return res.status(404).json({ error: "User not found" });

//     enquiry.assignedTo = userId;
//     enquiry.status = "assigned";
//     enquiry.log.push({ action: "assigned", changedBy: req.user._id });
//     await enquiry.save();

//     res.json({ message: "Enquiry assigned successfully", enquiry });
//   } catch (err) {
//     next(err);
//   }
// };

// // --- Update Enquiry Status ---
// export const updateEnquiryStatus = async (
//   req: Request,
//   res: Response,
//   next: NextFunction,
// ) => {
//   try {
//     const { status } = req.body;
//     if (
//       ![
//         "pending",
//         "assigned",
//         "working",
//         "resolved",
//         "cancelled",
//         "garbage",
//         "missed",
//       ].includes(status)
//     ) {
//       return res.status(400).json({ error: "Invalid status" });
//     }

//     const enquiry = await Enquiry.findById(req.params.id);
//     if (!enquiry) return res.status(404).json({ error: "Enquiry not found" });

//     const previousStatus = enquiry.status;
//     enquiry.status = status;
//     enquiry.log.push({
//       action: "status_changed",
//       changedBy: req.user._id,
//       previousStatus,
//       newStatus: status,
//     });

//     await enquiry.save();
//     res.json({ message: "Status updated successfully", enquiry });
//   } catch (err) {
//     next(err);
//   }
// };

// // --- Delete Enquiry ---
// export const deleteEnquiry = async (
//   req: Request,
//   res: Response,
//   next: NextFunction,
// ) => {
//   try {
//     const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
//     if (!enquiry) return res.status(404).json({ error: "Enquiry not found" });

//     res.json({ message: "Enquiry deleted successfully" });
//   } catch (err) {
//     next(err);
//   }
// };
