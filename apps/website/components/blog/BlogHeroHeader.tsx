"use client";

import { motion } from "framer-motion";
// import { Input } from "@/components/ui/input";
// import { Search } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import Link from "next/link";
import Image from "next/image";
import NewsletterFormHeader from "./NewsletterFormHeader";

export function BlogHeroHeader() {
  return (
    <section className="relative w-full pt-30 pb-8 md:py-28 lg:py-32 bg-gradient-to-br from-blue-150 to-indigo-150 dark:from-gray-900 dark:to-gray-800 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <Image
          src="/images/bg-features.jpg"
          alt=""
          fill
          className="object-cover"
          priority
          quality={80}
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      {/* <div className="absolute inset-0 opacity-10 dark:opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/images/patterns/world-map.svg')] bg-cover bg-center" />
      </div> */}

      <div className="container px-4 md:px-6 relative z-10 mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
              <span className="text-white">Travel Insights</span>
            </h1>
            <p className="text-base leading-5 md:text-xl text-white mb-8">
              Discover expert travel tips, destination guides, and inspiring
              stories from around the world.
            </p>
          </motion.div>

          {/* Search bar */}
          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto"
          >
            <div className="relative">
              <Input
                type="search"
                placeholder="Search articles..."
                className="pl-12 pr-6 py-6 text-base rounded-full shadow-sm"
              />
              <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Button
                className="absolute right-2 top-1/2 transform -translate-y-1/2 rounded-full px-6"
                size="sm"
              >
                Search
              </Button>
            </div>
          </motion.div> */}

          {/* News letter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12 md:mt-18"
          >
            <p className="text-xs text-white mb-2 max-w-full">
              Get the latest posts delivered to your inbox
            </p>
            <NewsletterFormHeader />
          </motion.div>

          {/* Category chips */}
          {/* <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-3 mt-8"
          >
            {["All", "Destinations", "Tips", "Guides", "Culture", "Food"].map(
              (category) => (
                <Link
                  key={category}
                  href={`/blog/category/${category.toLowerCase()}`}
                  className="px-4 py-2 text-sm font-medium rounded-full bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
                >
                  {category}
                </Link>
              )
            )}
          </motion.div> */}
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-16 h-16 rounded-full bg-blue-200 dark:bg-blue-900 opacity-30 mix-blend-multiply filter blur-xl animate-float" />
      <div className="absolute bottom-1/4 left-1/4 w-24 h-24 rounded-full bg-indigo-200 dark:bg-indigo-900 opacity-20 mix-blend-multiply filter blur-xl animate-float-delay" />
    </section>
  );
}
