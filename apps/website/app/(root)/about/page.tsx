import { Metadata } from "next";
// import AboutHero from "@/components/about/AboutHero";
// import TeamMember from "@/components/about/TeamMember";
// import { StatsSection } from "@/components/about/StatsSection";
import Testimonials from "@/components/about/Testimonials";
import FeaturesSection from "@/components/about/FeaturesSection";
// import { CTASection } from "@/components/about/CTASection";
// import {
//   // ITeamMember as TeamMemberType,
//   // ICompanyValue,
//   // ITestimonial,
//   IGalleryImage,
// } from "@/types/about";
import { Button } from "@/components/ui/button";
import WhoWeAreSection from "@/components/about/WhoWeAreSection";
import StatsSection from "@/components/about/StatsSection";
// import CountdownSection from "@/components/about/CountdownSection";
import { ArrowRight } from "lucide-react";
import TeamMember from "@/components/about/TeamMember";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Our Travel Company | Discover Our Story",
  description:
    "Learn about our passionate team, core values, and commitment to creating unforgettable travel experiences since 2025.",
  keywords: [
    "travel agency",
    "about us",
    "team",
    "travel experiences",
    "sustainable tourism",
  ],
  openGraph: {
    title: "About Our Travel Company | Discover Our Story",
    description:
      "Meet the team behind your dream vacations and learn what makes us different.",
    images: [
      {
        url: "/images/about-og.jpg",
        width: 1200,
        height: 630,
        alt: "Our travel team exploring the world",
      },
    ],
  },
};

// async function getPageData() {
//   // In a real app, you would fetch this from your CMS or API
//   return {
//     // teamMembers: [
//     //   {
//     //     id: 1,
//     //     name: "Alex Johnson",
//     //     position: "Founder & CEO",
//     //     bio: "With 15+ years in the travel industry, Alex founded our company to revolutionize how people experience the world. His passion for sustainable tourism drives our company vision.",
//     // //     image: "/images/team/alex.jpg",
//     //   },
//     //   // More team members...
//     // ] as TeamMemberType[],
//     // companyValues: [
//     //   {
//     //     title: "Sustainable Travel",
//     //     description:
//     //       "We partner with eco-conscious hotels and local operators to minimize our environmental impact while maximizing authentic experiences.",
//     //     icon: "FaLeaf",
//     //   },
//     //   // More values...
//     // ] as ICompanyValue[],
//     // testimonials: [
//     //   {
//     //     id: 1,
//     //     quote:
//     //       "This travel company planned the most incredible cultural immersion trip to Japan. Every detail was perfect!",
//     //     author: "Sarah M.",
//     //     role: "Adventure Traveler",
//     //     rating: 5,
//     //   },
//     //   // More testimonials...
//     // ] as ITestimonial[],
//     galleryImages: [
//       {
//         id: 1,
//         src: "/images/gallery/team-1.jpg",
//         alt: "Our team in Morocco",
//         caption: "Cultural exchange in Marrakech",
//       },
//       // More images...
//     ] as IGalleryImage[],
//     stats: [
//       { value: "200+", label: "Destinations Worldwide" },
//       { value: "10K+", label: "Happy Travelers" },
//       { value: "98%", label: "Positive Reviews" },
//       { value: "50+", label: "Local Experts" },
//     ],
//   };
// }

export default async function AboutPage() {
  return (
    <main className="overflow-hidden bg-gray-50">
      <section className="py-48 px-4 lg:px-12 grid grid-cols-1 lg:grid-cols-7 lg:gap-4">
        <div className="lg:col-span-4 lg:order-2 lg:flex justify-center items-center relative m-auto mb-10 lg:m-0 lg:p-4 ">
          <Image
            src="/images/about-n.png"
            alt="about"
            width={650}
            height={500}
          />
        </div>
        <div className="lg:order-1 col-span-3">
          <h1 className="font-extrabold lg:leading-16 mb-6">
            About First Choice Trips
            <br />
            <span className="bg-gradient-to-r from-primary-dark to-secondary text-transparent bg-clip-text">
              FCTRIPS
            </span>
          </h1>
          <blockquote className="border-l-4 border-l-primary-dark">
            <strong>
              Discover the World with Confidence — <br />
              Choose First Choice Trips (FCTRIPS)
            </strong>
          </blockquote>
          <p className="mt-10 mb-12 max-w-[57ch]">
            At First Choice Trips, we believe that travel is not just about
            visiting new destinations — it’s about creating unforgettable
            memories, discovering new cultures, and experiencing the world with
            ease and comfort. Established in 2025 and proudly based in India, we
            are a passionate team of travel experts dedicated to delivering
            customized, luxurious, and hassle-free travel experiences for our
            clients.
          </p>
          <Button size="lg" className="rounded-4xl">
            Explore Our Packages <ArrowRight />{" "}
          </Button>
        </div>
      </section>
      <StatsSection />
      <WhoWeAreSection />
      <FeaturesSection />
      <TeamMember />

      {/* <CountdownSection /> */}

      <Testimonials />
    </main>
  );
}

{
  /* may be deleted */
}
// <div className="bg-white">
//   <AboutHero />

//   <StatsSection stats={stats} />

//   <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
//     <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
//       Meet Our Team
//     </h2>
//     <p className="text-xl text-center text-gray-600 max-w-3xl mx-auto mb-12">
//       Our team combines decades of travel industry experience with fresh
//       perspectives to craft your perfect journey.
//     </p>
//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//       {teamMembers.map((member, index) => (
//         <TeamMember key={member.id} member={member} index={index} />
//       ))}
//     </div>
//   </section>

//   <Testimonials testimonials={testimonials} />
//   <GallerySection images={galleryImages} />
//   <CTASection />
// </div>
