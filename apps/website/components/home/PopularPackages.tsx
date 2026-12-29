"use client";

import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";

import "swiper/css";
// import "swiper/css/navigation";
import "swiper/css/pagination";

const packages = [
  {
    id: 2,
    title: "Ladakh Adventure ",
    description:
      "Explore Leh, Nubra & Pangong. Cross Khardung La, visit ancient monasteries & camp by lakeside.",
    image: "/images/ladakh/ladakh-5.jpg",
    price: 32500,
    tags: ["Adventure", "Nature", "Spiritual"],
    slug: "/package/leh-ladakh-adventure-with-pangong-lake-and-nubra-valley",
  },
  {
    id: 1,
    title: "Explore Georgia",
    description:
      "Explore Georgia in 6 Days – Tbilisi, Kazbegi & Batumi Tour Package",
    image: "/images/packages/georgia-5n6d.jpg",
    price: 49400,
    tags: ["Romantic", "Honeymoon", "Luxury"],
    slug: "/package/explore-georgia-in-6-days-tbilisi-kazbegi-and-batumi-tour-package",
  },

  {
    id: 3,
    title: "Getaway to Bhutan",
    description:
      "Escape to the spiritual kingdom of Bhutan. Enjoy a 6 nights and 7 days.",
    image: "/images/bhutan/bhutan-1.jpg",
    price: 51500,
    tags: ["Adventure", "Nature", "Relaxing"],
    slug: "/package/getaway-to-bhutan-or-free-dochu-la-pass-and-tigers-nest-tour",
  },
  {
    id: 5,
    title: "Thailand Explorer",
    description:
      "Explore the best of Thailand in 6 days! Discover Krabi’s scenic islands, Phuket’s beaches, and vibrant nightlife. Perfect for couples, adventurers, and first-time travelers.",
    image: "/images/thailand/thailand-1.jpg",
    price: 39500,
    tags: ["Adventure", "Nature", "Spiritual"],
    slug: "/package/thailand-phuket-and-krabi-tour-with-island-hopping-beaches-and-nightlife",
  },
  {
    id: 6,
    title: "Vibrant Vietnam",
    description:
      "Experience Vietnam’s rich culture, iconic landscapes, and cuisine with FCTRIPS on this 7-night tour covering Hanoi, Halong Bay, Da Nang, Hoi An, and Ho Chi Minh City.",
    image: "/images/vietnam/vietnam-1.jpg",
    price: 59000,
    tags: ["Luxury", "Romantic", "Nature"],
    slug: "/package/vibrant-vietnam-7-nights-of-culture-coast-and-cuisine",
  },
  {
    id: 7,
    title: "Andaman Islands Getaway",
    description:
      "Escape to India’s tropical paradise. Pristine beaches, coral reefs & historic Cellular Jail await in this 5-night island-hopping adventure.",
    image: "/images/andaman/andaman-1.jpg",
    price: 49900,
    tags: ["Honeymoon", "Romantic", "Nature"],
    slug: "/package/andaman-islands-getaway-port-blair-havelock-and-neil-island",
  },
  {
    id: 4,
    title: "Ladakh Expedition",
    description:
      "Embark on a 7-day Himalayan odyssey to Leh Ladakh, exploring the remote village of Turtuk, camping at Pangong Lake.",
    image: "/images/ladakh/ladakh-1.jpg",
    price: 39500,
    tags: ["Adventure", "Nature", "Spiritual"],
    slug: "/package/ladakh-expedition-tour-turtuk-nubra-and-pangong",
  },
  // {
  //   id: 1,
  //   title: "European Trio: Paris, Rome, Amsterdam",
  //   description:
  //     "Explore Europe’s most iconic cities in one unforgettable journey.",
  //   image: "/images/packages/europe.jpg",
  //   price: 189999,
  //   tags: ["Romantic", "Cultural", "Luxury"],
  //   slug: "/package/european-trio",
  // },
  // {
  //   id: 2,
  //   title: "Bali Bliss",
  //   description:
  //     "Enjoy private villas, island hopping, and exotic cuisine in Bali.",
  //   image: "/images/packages/bali.jpg",
  //   price: 99499,
  //   tags: ["Beach", "Romantic", "Relaxing"],
  //   slug: "/package/bali-bliss",
  // },
  // {
  //   id: 3,
  //   title: "Himalayan Adventure",
  //   description: "Reconnect with nature in the majestic Himalayan mountains.",
  //   image: "/images/packages/himalaya.jpg",
  //   price: 74999,
  //   tags: ["Adventure", "Nature", "Spiritual"],
  //   slug: "/package/himalayan-adventure",
  // },
  // {
  //   id: 4,
  //   title: "Thailand Explorer",
  //   description:
  //     "Temples, tropical beaches, street food, and island parties await!",
  //   image: "/images/packages/thailand.jpg",
  //   price: 84499,
  //   tags: ["Beach", "Adventure", "Nightlife"],
  //   slug: "/package/thailand-explorer",
  // },
  // {
  //   id: 5,
  //   title: "Maldives Escape",
  //   description:
  //     "A luxury overwater experience with crystal-clear waters and sunsets.",
  //   image: "/images/packages/maldives.jpg",
  //   price: 249999,
  //   tags: ["Luxury", "Romantic", "Beach"],
  //   slug: "/package/maldives-escape",
  // },
];

export default function PopularPackages() {
  return (
    <section className="py-16 bg-muted">
      <div className="container space-y-10 m-auto">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold sm:text-4xl mb-2">
            Popular Travel Packages
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Discover our top-rated and best-selling tour packages curated for
            every kind of traveler.
          </p>
        </div>

        <div className="px-6">
          {/* Swiper Slider */}
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            pagination={{
              el: ".swiper-pagination-package",
              clickable: true,
            }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              320: { slidesPerView: 1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1440: { slidesPerView: 4 },
            }}
            className="pb-10"
          >
            {packages.map((pkg) => (
              <SwiperSlide key={pkg.id} className="h-full">
                <Card className="flex flex-col h-full min-h-[430px] rounded-4xl overflow-hidden pt-0">
                  {/* Image */}
                  <div className="relative bg-gray-300 h-48 w-full overflow-hidden">
                    <Image
                      src={pkg.image}
                      alt={pkg.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      priority
                    />
                    {/* Tags */}
                    <div className="p-2 absolute bottom-1 left-1 gap-2 flex line-clamp-1">
                      {pkg.tags.map((tag, idx) => (
                        <Badge key={idx} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Header */}
                  <CardHeader>
                    <CardTitle className="text-lg line-clamp-2">
                      {pkg.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-2">
                      {pkg.description}
                    </CardDescription>
                  </CardHeader>

                  {/* Footer */}
                  <CardFooter className="mt-auto flex justify-between items-end  gap-3 p-4 pt-2">
                    <div className="">
                      <div className="text-xs text-muted-foreground">
                        Starts from
                      </div>
                      <div className="text-primary font-semibold text-lg">
                        ₹{pkg.price.toLocaleString("en-IN")}*
                      </div>
                    </div>
                    <Link href={pkg.slug}>
                      <Button
                        variant="default"
                        size="sm"
                        className="rounded-4xl"
                      >
                        Enquire Now
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              </SwiperSlide>
            ))}
          </Swiper>
          {/* Custom Pagination */}
          <div className="swiper-pagination-package mt-8 flex justify-center"></div>
        </div>
      </div>
    </section>
  );
}
