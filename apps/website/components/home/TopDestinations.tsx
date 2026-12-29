"use client";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useMediaQuery } from "@/hooks/useMediaQuery";

// Types
type Destination = {
  id: number;
  title: string;
  description: string;
  image: string;
  rating: number;
  blurDataURL?: string;
};

// Data - moved to separate file in production (e.g., destinations.data.ts)
const DESTINATIONS: Destination[] = [
  {
    id: 1,
    title: "Tbilisi, Georgia",
    description:
      "Blending ancient and modern charm along the banks of the Kura River",
    image: "/images/destinations/georgia.jpg",
    rating: 4.5,
    // blurDataURL: "data:image/png;base64,...", // Add actual base64 placeholder
  },

  // {
  //   id: 1,
  //   title: "Santorini, Greece",
  //   description:
  //     "White-washed buildings with blue domes overlooking the Aegean Sea",
  //   image: "/images/destinations/santorini.jpg",
  //   rating: 4.5,
  //   // blurDataURL: "data:image/png;base64,...", // Add actual base64 placeholder
  // },
  {
    id: 2,
    title: "Kyoto, Japan",
    description:
      "Ancient temples and cherry blossoms in Japan's cultural heart",
    image: "/images/destinations/kyoto.jpg",
    rating: 4.8,
    blurDataURL: "data:image/png;base64,...",
  },
  {
    id: 3,
    title: "Banff, Canada",
    description: "Majestic Rocky Mountains and turquoise lakes in Alberta",
    image: "/images/destinations/banff.jpg",
    rating: 4.7,
    blurDataURL: "data:image/png;base64,...",
  },
  {
    id: 4,
    title: "Bali, Indonesia",
    description: "Tropical paradise with lush jungles and pristine beaches",
    image: "/images/destinations/bali.jpg",
    rating: 4.8,
    blurDataURL: "data:image/png;base64,...",
  },
  {
    id: 5,
    title: "Paris, France",
    description: "The city of love with iconic landmarks and exquisite cuisine",
    image: "/images/destinations/paris.jpg",
    rating: 4.7,
    blurDataURL: "data:image/png;base64,...",
  },
];

// Shared Destination Card Component
const DestinationCard = ({
  index,
  destination,
  className = "",
  imageClassName = "",
}: {
  index: number;
  destination: Destination;
  className?: string;
  imageClassName?: string;
}) => (
  <Card
    className={`h-full border-0 shadow-none relative overflow-hidden ${className}`}
  >
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
    <Image
      src={destination.image}
      alt={destination.title}
      fill
      className={`object-cover group-hover:scale-105 transition-transform duration-500 ${imageClassName}`}
      placeholder={destination.blurDataURL ? "blur" : "empty"}
      blurDataURL={destination.blurDataURL}
      sizes={
        index === 0
          ? "(min-width: 1024px) 50vw, 100vw"
          : "(min-width: 1024px) 25vw, 100vw"
      }
      priority={index < 2} // Only prioritize first 2 images
    />
    <CardContent className="relative z-20 flex flex-col justify-end h-full p-6">
      {/*<div className="flex items-center space-x-1 mb-2">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-4 h-4 ${
              i < Math.floor(destination.rating) ? "text-yellow-400" : "text-gray-300"
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))} 
        <span className="text-white text-sm ml-1">{destination.rating}</span>
      </div>*/}
      <h3 className="text-xl font-bold text-white">{destination.title}</h3>
      <p className="text-gray-400 text-sm leading-5 mb-0">
        {destination.description}
      </p>
    </CardContent>
  </Card>
);

export default function TopDestinations() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="container px-4 md:px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="flex flex-col items-center justify-center space-y-4 text-center mb-12"
        >
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Explore Our <span className="text-primary">Top Destinations</span>
          </h2>
          <p className="max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
            Discover the world&apos;s most breathtaking locations curated by our
            travel experts. From tropical paradises to cultural hubs, find your
            next adventure.
          </p>
        </motion.div>
        {/* Conditionally Render Desktop or Mobile View */}
        {isDesktop ? (
          <div className="hidden lg:grid grid-cols-4 grid-rows-2 gap-4 h-[600px]">
            {DESTINATIONS.map((destination, index: number) => (
              <motion.div
                key={destination.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: "0px 0px -100px 0px" }}
                className={`relative rounded-4xl overflow-hidden group ${
                  index === 0 ? "row-span-2 col-span-2" : "col-span-1"
                }`}
              >
                <DestinationCard
                  index={index}
                  destination={destination}
                  imageClassName={
                    index === 0 ? "object-left-top" : "object-center"
                  }
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="lg:hidden">
            <Swiper
              modules={[Autoplay, Navigation]}
              spaceBetween={20}
              slidesPerView={1.2}
              centeredSlides={true}
              loop={true}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              breakpoints={{
                640: { slidesPerView: 2, spaceBetween: 20 },
                768: { slidesPerView: 2.5, spaceBetween: 30 },
              }}
              className="px-2 py-4"
            >
              {DESTINATIONS.map((destination, index) => (
                <SwiperSlide key={destination.id}>
                  <div className="h-[400px]">
                    <DestinationCard
                      index={index}
                      destination={destination}
                      className="shadow-lg"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}
        ;
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true, margin: "0px 0px -50px 0px" }}
          className="flex justify-center mt-12"
        >
          <Button size="lg" className="gap-2 rounded-4xl">
            View All Destinations <ArrowRight className="w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
