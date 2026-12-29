// app/actions/enquiry.ts
"use server";

import axios from "axios";
import { z } from "zod";
import config from "@/app.config";
import {
  enquirySchema,
  geoLocationSchema,
  IGeoLocation,
  // TEnquiryForm,
} from "@/schemas/enquirySchema";

export async function submitEnquiry(
  formData: FormData,
  geoLocation: IGeoLocation
) {
  try {
    const rawFormData = Object.fromEntries(formData.entries());

    const travelDate =
      rawFormData.travelDate &&
      typeof rawFormData.travelDate === "string" &&
      !isNaN(Date.parse(rawFormData.travelDate))
        ? new Date(rawFormData.travelDate)
        : undefined;

    // if (rawFormData.travelDate) {
    //   delete rawFormData.travelDate;
    // }

    const parsed = enquirySchema.safeParse({ ...rawFormData, travelDate });

    if (!parsed.success) {
      return {
        success: false,
        message: "Validation failed",
        errors: parsed.error.flatten().fieldErrors,
      };
    }

    const rawGeoLocation = geoLocation;
    const parsedGeoLocation = geoLocationSchema.safeParse(rawGeoLocation);

    const geoLocationData = parsedGeoLocation.success
      ? parsedGeoLocation.data
      : {
          loc: undefined,
          country: undefined,
          state: undefined,
          city: undefined,
          postalCode: undefined,
          timezone: undefined,
          allowBrowserGeolocation: false,
          ip: undefined,
          browserCoordinates: undefined,
        };

    const { fullname, email, phone, packageId, message } = parsed.data;
    // const travelDate =
    //   typeof parsed.data.travelDate === "string" && parsed.data.travelDate
    //     ? new Date(parsed.data.travelDate)
    //     : undefined;

    const phoneData = {
      isoCode: "IN",
      countryCode: "+91",
      internationalNumber: `+91${phone}`,
      nationalNumber: phone,
    };

    const payload = {
      fullname,
      email,
      phone: phoneData,
      travelDate,
      package: packageId,
      message: message || undefined, // The API refuses an empty message
      geoLocation: geoLocationData,
    };

    const response = await axios.post(
      `${config.API_HOST}/api/v1/enquiry`,
      payload,
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    if (response.status !== 201) {
      throw new Error("Failed to submit enquiry");
    }

    return { success: true, message: "Enquiry submitted successfully" };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const message = error.issues.map((err) => err.message).join(", ");
      return { success: false, message };
    }

    // If using axios, you can check for error response
    if (axios.isAxiosError(error) && error.response) {
      const errorData = error.response.data;
      return {
        success: false,
        errors: {
          general: errorData.message || [
            "Submission failed. Please try again.",
          ],
        },
      };
    }

    return {
      success: false,
      errors: {
        general: ["Submission failed. Please try again."],
      },
    };
  }
}
