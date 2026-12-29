// This file contains the Google Tag Manager (GTM) configuration and utility functions.
// Importing the GTM ID from environment variables
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-PFRRL5CN";

export const pageview = (url: string) => {
  if (typeof window !== "undefined" && window.dataLayer) {
    window.dataLayer.push({
      event: "pageview",
      page: url,
    });
  }
};
