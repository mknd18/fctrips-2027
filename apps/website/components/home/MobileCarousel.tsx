"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import TradeFairCard from "./TradeFairCard";
import "swiper/css";
import "swiper/css/navigation";
import { ITradeFairPackageCard } from "@/types/package";

export function MobileCarousel({
  packages,
}: {
  packages: ITradeFairPackageCard[];
}) {
  return (
    <Swiper
      modules={[Navigation, Autoplay]}
      spaceBetween={20}
      slidesPerView={1.2}
      centeredSlides={true}
      loop={true}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      breakpoints={{
        640: { slidesPerView: 1.5 },
        768: { slidesPerView: 2 },
      }}
      className="px-2 py-4"
    >
      {packages.map((pkg) => (
        <SwiperSlide key={pkg._id}>
          <TradeFairCard pkg={pkg} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
