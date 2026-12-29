// import CountdownSection from "@/components/about/CountdownSection";
// import FeaturesSection from "@/components/about/FeaturesSection";
import type { Metadata } from "next";
import TestimonialSlider from "@/components/about/Testimonials";
import TopDestinations from "@/components/home/TopDestinations";
import HomeHeroSection from "@/components/home/HomeHeroSection";
import PopularPackages from "@/components/home/PopularPackages";
import TradeFairPackages from "@/components/home/TradeFairPackages";
//import { BlogSection } from "@/components/home/BlogSection";
import BlogServerComponent from "@/components/home/BlogServerComponent";
import { fetchTradeFairPackages } from "@/lib/packageData";

// Newly published fairs and posts appear within five minutes
export const revalidate = 300;
// import { Button } from "@/components/ui/button";
// import { ArrowRight } from "lucide-react";
// import Link from "next/link";

/*
FCTRIPS - First Choice Trips | India’s Trusted Travel Agency

Discover India’s top-rated travel agency, FCTRIPS – First Choice Trips. Customized domestic & international tour packages from Delhi for travelers across India.


FCTRIPS - Trade Fair & Travel Packages from India

FCTRIPS - First Choice Trips | India’s Trusted Travel Agency

Explore global trade fairs & leisure destinations with FCTRIPS. We offer exhibition tours, MICE, and holiday packages for Indian travelers.



FCTRIPS - Trade Fair, MICE & Travel Packages from India
FCTRIPS offers trade fair tours, MICE travel, and leisure packages from India to global destinations. Trusted by Indian businesses and travelers nationwide.

Company 

My main business is providing trade fair (Exhibition) visit tour packages, as well as domestic and International travel packages from India to abroad.

My customer is all over India. We provide business (MICE) and leisure tours.


 My customer base is all over India.


Please visit my website homepage - https://fctrips.com/ and suggest SEO title , description, json ld and another on-page things to improve my SEO

I am running a travel buissses named "FCTRIPS - First Choice Trips" based in Delhi India. We offers trade fair tours, MICE travel, and leisure packages from India to world wide destinations. Trusted by Indian businesses and travelers nationwide.

I have a website https://fctrips.com/. Please visit this homepage and suggest me SEO meta data and other improvement. Keep in mind My website is build from NextJS framework.

You can also look at my below Meta Title, Meta Description and JSON-LD. Suggest Best for SEO

Meta Title:- 
FCTRIPS - First Choice Trips | Trade Fair & Travel Packages from India

Meta Descript: - 
FCTRIPS - First Choice Trips offers trade fair tours, MICE travel, and leisure packages from India to world wide destinations. Trusted by Indian businesses and travelers nationwide.


FCTRIPS - First Choice Trips | Trade Fair & Travel Packages from India

FCTRIPS - First Choice Trips specializes in trade fair tours, MICE travel & leisure packages from India. Trusted by 900+ Indian businesses for global exhibitions & leisure trips. Book now!

JSON-LD Schema
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "name": "FCTRIPS - First Choice Trips",
  "url": "https://fctrips.com/",
  "logo": "https://fctrips.com/images/fctrips-logo.jpg",
  "description": "FCTRIPS - First Choice Trips specializes in trade fair tours, MICE travel & leisure packages from India. Trusted by 900+ Indian businesses for global exhibitions & leisure trips. Book now!",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Delhi",
    "addressRegion": "Delhi",
    "addressCountry": "IN"
  },
  "areaServed": {
    "@type": "Country",
    "name": "India"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+91-8585900065",
    "contactType": "Customer Service",
    "areaServed": "IN",
    "availableLanguage": ["English", "Hindi"]
  },
  "sameAs": [
    "https://www.facebook.com/firstchoicetrips",
    "hhttps://www.instagram.com/first_choice_trips/"
  ]
}
</script>


FCTRIPS - First Choice Trips | Trade Fair & Travel Packages from India

FCTRIPS - First Choice Trips specializes in trade fair tours, MICE travel & leisure packages from India. Trusted by 900+ Indian businesses for global exhibitions & leisure trips. Book now!

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "name": "FCTRIPS - First Choice Trips",
  "url": "https://fctrips.com/",
  "logo": "https://fctrips.com/images/fctrips-logo.jpg",
  "description": "Delhi's leading travel agency specializing in trade fair tours, MICE travel, and leisure packages from India to global destinations.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "1st Floor, Jaina Tower II, 104, District Centre, Janakpuri",
    "addressLocality": "Delhi",
    "addressRegion": "Delhi",
    "postalCode": "110058",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 28.6295,
    "longitude": 77.0821
  },
  "openingHours": "Mo-Sa 09:00-18:00",
  "areaServed": [
    {
      "@type": "Country",
      "name": "India"
    },
    {
      "@type": "Place",
      "name": "Worldwide"
    }
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+91-8585900065",
    "contactType": "Customer Service",
    "email": "connect@fctrips.com",
    "availableLanguage": ["English", "Hindi"]
  },
  "sameAs": [
    "https://www.facebook.com/firstchoicetrips",
    "https://www.instagram.com/first_choice_trips",
    "https://x.com/fctrips"
  ]
}
</script>
*/

// Meta Data SEO

// export const metadata: Metadata = {
//   title: {
//     absolute:
//       "FCTRIPS - First Choice Trips | Trade Fair & Travel Packages from India",
//   },
//   description:
//     "FCTRIPS - First Choice Trips specializes in trade fair tours, MICE travel & leisure packages from India. Trusted by 900+ Indian businesses for global exhibitions & leisure trips. Book now!",
//   openGraph: {
//     title:
//       "FCTRIPS - First Choice Trips | Trade Fair & Travel Packages from India",
//     description:
//       'FCTRIPS - First Choice Trips specializes in trade fair tours, MICE travel & leisure packages from India. Trusted by 900+ Indian businesses for global exhibitions & leisure trips. Book now!"',
//     url: "https://fctrips.com",
//     siteName: "FCTRIPS - First Choice Trips",
//     images: [
//       {
//         url: "https://fctrips.com/images/fctrips-logo.jpg",
//         width: 512,
//         height: 512,
//       },
//       {
//         url: "https://fctrips.com/images/fctrips-logo.jpeg",
//         width: 1600,
//         height: 1600,
//       },
//     ],
//     locale: "en_US",
//     type: "website",
//   },
//   twitter: {
//     card: "summary_large_image",
//     title:
//       "FCTRIPS - First Choice Trips | Trade Fair & Travel Packages from India",
//     description:
//       "FCTRIPS - First Choice Trips specializes in trade fair tours, MICE travel & leisure packages from India. Trusted by 900+ Indian businesses for global exhibitions & leisure trips. Book now!",
//     images: [
//       `https://fctrips.com/images/fctrips-logo.jpg`,
//       "https://fctrips.com/images/fctrips-logo.jpeg",
//     ],
//   },
// };

export const metadata: Metadata = {
  title: {
    absolute:
      "FCTRIPS - First Choice Trips | Trade Fair & Travel Packages from India",
  },
  description:
    "FCTRIPS - First Choice Trips specializes in trade fair tours, MICE travel & leisure packages from India. Trusted by 900+ Indian businesses for global exhibitions & leisure trips. Book now!",
  openGraph: {
    title:
      "FCTRIPS - First Choice Trips | Trade Fair & Travel Packages from India",
    description:
      "FCTRIPS - First Choice Trips specializes in trade fair tours, MICE travel & leisure packages from India. Trusted by 900+ Indian businesses for global exhibitions & leisure trips. Book now!",
    url: "https://fctrips.com",
    siteName: "FCTRIPS - First Choice Trips",
    images: [
      {
        url: "https://fctrips.com/images/fctrips-logo.jpg",
        width: 512,
        height: 512,
        alt: "FCTRIPS Logo",
      },
      {
        url: "https://fctrips.com/images/fctrips-logo.jpeg",
        width: 1600,
        height: 1600,
        alt: "FCTRIPS Logo HD",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "FCTRIPS - First Choice Trips | Trade Fair & Travel Packages from India",
    description:
      "FCTRIPS - First Choice Trips specializes in trade fair tours, MICE travel & leisure packages from India. Trusted by 900+ Indian businesses for global exhibitions & leisure trips. Book now!",
    images: [
      "https://fctrips.com/images/fctrips-logo.jpg",
      "https://fctrips.com/images/fctrips-logo.jpeg",
    ],
  },
};

export default async function Home() {
  const tradeFairPackages = await fetchTradeFairPackages();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: "FCTRIPS - First Choice Trips",
    url: "https://fctrips.com/",
    logo: "https://fctrips.com/images/fctrips-logo.jpg",
    description:
      "Delhi's leading travel agency specializing in trade fair tours, MICE travel, and leisure packages from India to global destinations.",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "1st Floor, Jaina Tower II, 104, District Centre, Janakpuri",
      addressLocality: "Delhi",
      addressRegion: "Delhi",
      postalCode: "110058",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 28.6295,
      longitude: 77.0821,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    areaServed: [
      {
        "@type": "Country",
        name: "India",
      },
      {
        "@type": "Place",
        name: "Worldwide",
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-8585900065",
      contactType: "Customer Service",
      email: "connect@fctrips.com",
      availableLanguage: ["English", "Hindi"],
    },
    sameAs: [
      "https://www.facebook.com/firstchoicetrips",
      "https://www.instagram.com/first_choice_trips",
      "https://x.com/fctrips",
    ],
  };

  return (
    <main className="overflow-hidden">
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero Section */}
      <HomeHeroSection />
      <PopularPackages />
      <TopDestinations />
      <TradeFairPackages packages={tradeFairPackages} />
      {/* <FeaturesSection /> */}

      {/* CTA */}
      {/* <section className="bg-primary-dark py-16 text-white text-center">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 max-w-full">
            Ready to Plan Your Next Trip?
          </h2>
          <p className="text-lg mb-6 max-w-full">
            Let us turn your travel dreams into reality — just the way you
            imagine it.
          </p>
          <Link href="/contact">
            <Button
              size="lg"
              className="bg-white text-primary hover:bg-white/90"
            >
              Get in Touch <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
      <CountdownSection /> */}
      <TestimonialSlider />
      <BlogServerComponent />
    </main>
  );
}
