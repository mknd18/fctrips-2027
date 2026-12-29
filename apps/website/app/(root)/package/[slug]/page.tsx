export const dynamic = "force-dynamic";
import InclusionsExclusions from "@/components/package/InclusionsExclusions";
import ItinerarySectionWithForm from "@/components/package/ItinerarySectionWithForm";
import PackageHero from "@/components/package/PackageHero";
import PackageOverview from "@/components/package/PackageOverview";
import TradeFairDetails from "@/components/package/TradeFairDetails";
// import SimilarPackages from "@/components/package/SimilarPackages";
import { fetchPackageBySlug } from "@/lib/packageData";
import { ISlugParam } from "@/types/package";
import { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import config from "@/app.config";
// import JsonLDSchema from "@/components/package/JsonLDSchema";

const hostPackageUrl = `${config.HOST}/package`;

// Meta Data SEO
export async function generateMetadata(
  { params }: ISlugParam,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { slug } = await params;

  try {
    const packageData = await fetchPackageBySlug(slug);
    if (!packageData || !packageData?.data._id) {
      return {
        title: "Page Not Found",
        description: "The requested Page post could not be found",
      };
    }

    const previousImages = (await parent).openGraph?.images || [];

    return {
      title: packageData.data.seoTitle || packageData.data.title,
      description: packageData.data.seoDescription || packageData.data.excerpt,
      alternates: {
        canonical: `${hostPackageUrl}/${packageData.data.slug}`,
      },
      openGraph: {
        title: packageData.data.seoTitle || packageData.data.title,
        description:
          packageData.data.seoDescription || packageData.data.excerpt,
        url: `${hostPackageUrl}/${packageData.data.slug}`,
        type: "article",
        siteName: `${config.WEBSITE.brandName} - ${config.WEBSITE.name}`,
        publishedTime:
          packageData.data?.publishedAt &&
          new Date(packageData.data.publishedAt).toISOString(),
        modifiedTime: new Date(packageData.data.updatedAt).toISOString(),
        authors: [packageData.data.author.fullname],
        images: [
          {
            url: `${process.env.HOST}${
              packageData.data?.featuredImage || "/images/og-default.jpg"
            }`,
            width: 1200,
            height: 630,
            alt: packageData.data.title || "FCTRIPS Travel Package",
          },
          ...previousImages,
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: packageData.data.title,
        description: packageData.data.seoTitle || packageData.data.title,
        images: [`${process.env.HOST}${packageData.data.featuredImage}`],
      },
    };
  } catch {
    return {
      title: "Travel Package",
      description: "Explore exciting tour packages with FCTRIPS.",
    };
  }
}

// Page Design
export default async function PackageTheme({ params }: ISlugParam) {
  const { slug } = await params;

  // const { data: packageData } = await fetchPackageBySlug(slug).catch(() => {
  //   notFound();
  // });

  const res = await fetchPackageBySlug(slug); // get raw response
  if (!res || !res.data?._id) {
    notFound(); // trigger root-level not-found.tsx
  }

  // if (!res?.data?._id) {
  //   notFound();
  // }

  const packageData = res.data;

  // Record view asynchronously
  // incrementViewCount(params.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: packageData.title,
    description: packageData.seoDescription || packageData.excerpt,
    image: [
      `${process.env.HOST}${
        packageData?.featuredImage || "/images/og-default.jpg"
      }`,
    ],
    touristType:
      packageData.packageCategory.name == "leisure"
        ? "Leisure Traveler"
        : "Business Traveler",

    offers: {
      "@type": "Offer",
      price:
        packageData?.price?.discountedPrice ||
        packageData?.price?.listPrice ||
        "Get Quote",
      priceCurrency: "INR",
      url: `${hostPackageUrl}/${packageData.slug}`,
      availability: "https://schema.org/InStock",
    },
    startLocation: {
      "@type": "Place",
      name: "India",
      address: "India",
    },
    provider: {
      "@type": "TravelAgency",
      name: `${config.WEBSITE.brandName} - ${config.WEBSITE.name}`,
      url: config.HOST,
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "1st Floor, Jaina Tower II, 104, District Centre, Janakpuri",
        addressLocality: "Delhi",
        addressRegion: "Delhi",
        postalCode: "110058",
        addressCountry: "IN",
      },
      logo: `${config.HOST}${config.WEBSITE.logo}`,
      sameAs: [
        "https://www.facebook.com/firstchoicetrips",
        "https://www.instagram.com/first_choice_trips",
        "https://x.com/fctrips",
        "https://www.fctrips.com",
      ],
    },

    itinerary: packageData.itinerary.map((item) => ({
      "@type": "TouristAttraction",
      name: item.title || item.day,
      description: item.description,
    })),
  };

  return (
    <>
      {/* JSON-LD Schema */}
      {/* <JsonLDSchema jsonLD={jsonLd} /> */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PackageHero packageData={packageData} />

      {packageData.tradeFair && (
        <TradeFairDetails tradeFair={packageData.tradeFair} />
      )}
      <PackageOverview packageData={packageData} />
      <ItinerarySectionWithForm packageData={packageData} />
      <InclusionsExclusions packageData={packageData} />
      {/* <SimilarPackages packageData={packageData} /> */}
    </>
  );
}
