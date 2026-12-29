import config from "@/app.config";
import Footer from "@/components/footer/Footer";
import Navbar from "@/components/navbar/Navbar";

import type { Metadata } from "next";

const companyBrandAndName = `${config.WEBSITE.brandName} - ${config.WEBSITE.name}`;

export const metadata: Metadata = {
  title: {
    template: `%s | ${companyBrandAndName}`,
    default: `${companyBrandAndName} | Best Travel Packages & Tour Deals`,
  },
  description: `Discover premium tour packages, business trips, and holiday deals with ${companyBrandAndName}.`,
  metadataBase: new URL(`${config.HOST}`), // for canonical & OG URL fallback
  openGraph: {
    title: `${companyBrandAndName}`,
    description:
      "Explore global travel packages, trade fair tours, and luxury getaways from India.",
    url: `${config.HOST}`,
    siteName: `${companyBrandAndName}`,
    images: [
      {
        url: `${config.HOST}${config.WEBSITE.logo}`,
        width: 512,
        height: 512,
        alt: `${companyBrandAndName}`,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: `@${String(config.WEBSITE.brandName).toLowerCase()}`,
    title: `${companyBrandAndName}`,
    description:
      "Tailored tour packages, international travel, and trade fair visits from India.",
    images: [`${config.HOST}${config.WEBSITE.logo}`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
