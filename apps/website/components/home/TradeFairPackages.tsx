"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

import { ArrowRight } from "lucide-react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import TradeFairCard from "./TradeFairCard";
import { MobileCarousel } from "./MobileCarousel";
import type { ITradeFairPackageCard } from "@/types/package";

interface CategoryFilter {
  id: string;
  name: string;
}

const CATEGORIES: CategoryFilter[] = [
  { id: "all", name: "All Fairs" },
  { id: "china", name: "China Fairs" },
  { id: "europe", name: "Europe Fairs" },
  { id: "arab", name: "Arab Fairs" },
  { id: "israel", name: "Israel Fairs" },
  { id: "america", name: "America Fairs" },
  { id: "global", name: "Other Fairs" },
];

export default function TradeFairPackages({
  packages,
}: {
  packages: ITradeFairPackageCard[];
}) {
  const isNotMobile = useMediaQuery("(min-width: 768px)");

  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Offer only regions that have a fair
  const categories = CATEGORIES.filter(
    ({ id }) =>
      id === "all" || packages.some((pkg) => pkg.tradeFair.region === id)
  );

  const filteredPackages =
    selectedCategory === "all"
      ? packages
      : packages.filter((pkg) => pkg.tradeFair.region === selectedCategory);

  if (packages.length === 0) return null;

  return (
    <section className="w-full py-12 md:py-24 bg-gray-50 dark:bg-gray-900">
      <div className="container px-4 md:px-6 m-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl max-w-full">
            Trade Fair <span className="text-primary">Tour Packages</span>
          </h2>
          <p className="max-w-[700px] mx-auto mt-4 text-gray-600 dark:text-gray-400">
            Comprehensive exhibition travel packages with flights, hotels, and
            fair access
          </p>
        </motion.div>

        {/* Category Filters */}
        {categories.length > 2 && (
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={
                  selectedCategory === category.id ? "default" : "outline"
                }
                onClick={() => setSelectedCategory(category.id)}
                className="rounded-full px-4 py-2"
              >
                {category.name}
              </Button>
            ))}
          </div>
        )}

        {/* Conditionally Render Large screen view or Mobile View */}
        {isNotMobile ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPackages.map((pkg) => (
              <motion.div
                key={pkg._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <TradeFairCard pkg={pkg} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div>
            <MobileCarousel packages={filteredPackages} />
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button size="lg" className="gap-2 rounded-4xl" asChild>
            <Link href="/tradefair">
              View All Trade Fair Packages <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
