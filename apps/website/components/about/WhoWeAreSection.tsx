"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function WhoWeAreSection() {
  return (
    <section className="relative bg-white py-24 overflow-hidden">
      <div className="container max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative w-full h-[360px] md:h-[480px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/who-we-are.jpg" // Add your image here
                alt="FCTRIPS Team"
                fill
                className="object-cover object-center"
                priority
              />
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Who We Are
            </h2>
            <p className="text-gray-700 text-lg mb-5 leading-relaxed">
              We are <span className="font-semibold text-primary">FCTRIPS</span>{" "}
              — your trusted travel partner. From solo wanderers and romantic
              honeymooners to family adventurers and corporate groups, we cater
              to every kind of traveler.
            </p>
            <p className="text-gray-700 text-base leading-relaxed mb-4">
              Our team brings years of experience in the tourism industry,
              destination planning, and hospitality services — combining
              personalized care with modern booking technology.
            </p>
            <p className="text-gray-700 text-base leading-relaxed">
              Whether it’s a serene escape to the hills, an exotic beach
              holiday, a spiritual journey, or an international dream vacation —
              we make it happen.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
