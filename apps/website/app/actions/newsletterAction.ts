// app/actions/newsletterAction.ts
"use server";

import axios from "axios";
import { z } from "zod";
import config from "@/app.config";
import { newsletterSchema } from "@/schemas/newsletterSchema";

export async function submitEnquiry(formData: FormData) {
  try {
    const rawFormData = Object.fromEntries(formData.entries());

    const parsed = newsletterSchema.safeParse({ ...rawFormData });

    if (!parsed.success) {
      return {
        success: false,
        message: "Validation failed",
        errors: parsed.error.flatten().fieldErrors,
      };
    }

    const { name, email } = parsed.data;

    const payload = {
      name,
      email,
    };

    const response = await axios.post(
      `${config.API_HOST}/api/v1/newsletter`,
      payload,
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    if (response.status !== 201) {
      throw new Error("Failed to submit newsletter subscription");
    }

    return {
      success: true,
      message: "Newsletter subscription submitted successfully",
    };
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
