import config from "@/app.config";
import { WithContext, WebPage } from "schema-dts";

export function generateWebPageSchema(): WithContext<WebPage> {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Newsletter Subscription Confirmation",
    description: "Thank you page for newsletter subscribers",
    url: `${config.HOST}/newsletter-thank-you`,
    publisher: {
      "@type": "Organization",
      name: `${config.WEBSITE.brandName} - ${config.WEBSITE.name}`,
    },
  };
}
