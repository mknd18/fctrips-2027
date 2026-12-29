"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import HomeBlogCard from "../home/HomeBlogCard";
import "swiper/css";
import "swiper/css/navigation";
import { IBlogRecentPost } from "@/types/blog";

export function MobileBlogCarousel({ posts }: { posts: IBlogRecentPost[] }) {
  return (
    <Swiper
      modules={[Navigation, Autoplay]}
      spaceBetween={24}
      slidesPerView={1.2}
      centeredSlides={true}
      loop={true}
      autoplay={{ delay: 3500, disableOnInteraction: false }}
      breakpoints={{
        640: { slidesPerView: 1.5 },
        768: { slidesPerView: 2 },
      }}
      className="px-2 py-4"
    >
      {posts.map((post) => (
        <SwiperSlide key={post._id}>
          <HomeBlogCard post={post} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
