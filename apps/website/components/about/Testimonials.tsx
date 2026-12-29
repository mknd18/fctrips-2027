"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { motion } from "framer-motion";
import { Star, ChevronRight, ChevronLeft } from "lucide-react"; // using lucide-react icons

const testimonials = [
  {
    id: "1",
    name: "Rhea Kapoor",
    review:
      "FCTRIPS made our honeymoon in Greece absolutely magical. Every detail, from sunset cruises in Santorini to our cliffside hotel, was planned to perfection. Their team was incredibly attentive and responsive throughout.",
    imgSrc: "/images/reviews/parul-gupta-bali.jpg",
    destination: "Greece",
    stars: 5,
  },
  {
    id: "2",
    name: "Aarav Mehta",
    review:
      "An unforgettable adventure in Ladakh, all thanks to First Choice Trips. They truly understood our preferences and crafted an offbeat experience with stunning landscapes, local culture, and smooth logistics.",
    imgSrc: "/images/reviews/sahil-bajaj-ladakh.jpg",
    destination: "Ladakh",
    stars: 5,
  },
  {
    id: "3",
    name: "Tanvi Sharma",
    review:
      "From the Bosphorus cruise to the vibrant markets of Istanbul, our Turkey journey with FCTRIPS was flawless. The personalized itinerary and seamless service exceeded all expectations. Highly recommended!",
    imgSrc: "/images/reviews/priyanki-garg-turkey.jpg",
    destination: "Turkey",
    stars: 5,
  },
  {
    id: "4",
    name: "Karan Bhatia",
    review:
      "Bali felt like a dream! First Choice Trips planned a stunning 8-day getaway for us. From private villa stays to island hopping in Nusa Penida, every moment was curated beautifully. Can't wait to book with them again!",
    imgSrc: "/images/reviews/samarth-turkey.jpg",
    destination: "Bali",
    stars: 5,
  },
];

export default function TestimonialSlider() {
  return (
    <section className="bg-gray-100 pt-6 pb-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center my-12 lg:my-24 px-6"
      >
        <h2 className="h1 font-extrabold leading-10 lg:leading-14 mb-6 max-w-full">
          Exceptional Journeys, <br />
          Unforgettable Memories
        </h2>
        <p className="text-gray-600 max-w-full">
          Discover what sets First Choice Trips (FCTRIPS) apart — in the words
          of our valued travelers.
        </p>
      </motion.div>

      <div className="mt-16 max-w-5xl mx-auto relative px-4 sm:px-6 md:px-0">
        {/* Custom Navigation Buttons Positioned Outside the Slider */}
        <div className="swiper-button-prev-custom absolute -left-16 top-1/2 -translate-y-1/2 bg-primary/40 transition-colors ease-in duration-100 text-white p-4 rounded-full shadow-lg cursor-pointer hover:bg-primary z-10 hidden lg:flex">
          <ChevronLeft size={20} />
        </div>
        <div className="swiper-button-next-custom absolute -right-16 top-1/2 -translate-y-1/2 bg-primary/40 transition-colors duration-100 ease-in text-white p-4 rounded-full shadow-lg cursor-pointer hover:bg-primary z-10 hidden lg:flex">
          <ChevronRight size={20} />
        </div>

        <Swiper
          modules={[Autoplay, Navigation, Pagination, A11y]}
          spaceBetween={30}
          slidesPerView={1}
          navigation={{
            nextEl: ".swiper-button-next-custom",
            prevEl: ".swiper-button-prev-custom",
          }}
          pagination={{
            el: ".swiper-pagination-custom",
            clickable: true,
          }}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 2 },
          }}
          a11y={{
            prevSlideMessage: "Previous testimonial",
            nextSlideMessage: "Next testimonial",
          }}
          className="pb-10"
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="bg-background p-8 rounded-2xl shadow-lg max-w-lg h-full mx-auto flex flex-col"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative w-20 h-20">
                    <Image
                      src={testimonial.imgSrc}
                      alt={testimonial.name}
                      fill
                      className="rounded-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="m-0">{testimonial.name}</h3>
                    <p className="text-sm text-neutral-700">
                      <span className="bg-secondary text-white font-bold px-2 py-1 text-xs">
                        {testimonial.destination}
                      </span>
                    </p>
                  </div>
                </div>

                <p className="text-gray-700 text-sm mb-4 flex-1">
                  {testimonial.review}
                </p>

                <div className="flex gap-1">
                  {Array.from({ length: testimonial.stars }).map((_, i) => (
                    <Star
                      key={i}
                      className="text-yellow-500 w-4 h-4 fill-yellow-500"
                    />
                  ))}
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
        {/* Custom Pagination */}
        <div className="swiper-pagination-custom mt-8 flex justify-center"></div>
      </div>
    </section>
  );
}
