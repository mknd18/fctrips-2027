import type { Metadata } from "next";
import PageComponent from "./PageComponent";

export const metadata: Metadata = {
  title: "Thank You for Your Enquiry | Your Brand",
  description: "We've received your enquiry and will get back to you shortly.",
  alternates: {
    canonical: "/thank-you/enquiry",
  },
  openGraph: {
    title: "Thank You for Your Enquiry | Your Brand",
    description: "We appreciate your interest and will respond soon.",
    images: [
      {
        url: "/og-enquiry-thank-you.jpg",
        width: 1200,
        height: 630,
        alt: "Enquiry Submission Confirmation",
      },
    ],
  },
};

export default function EnquiryThankYouPage() {
  return (
    <>
      <PageComponent />
    </>
  );
}
