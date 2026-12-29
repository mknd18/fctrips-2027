"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Head from "next/head";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  //(); // Ensures the correct 404 HTTP status code

  return (
    <>
      {/* SEO Metadata for 404 Page */}
      <Head>
        <title>404 - Page Not Found</title>
        <meta
          name="description"
          content="The page you are looking for does not exist. Return to the homepage."
        />
        <meta name="robots" content="noindex, follow" />
      </Head>
      <div className="absolute w-full h-full z-50">
        <div className="flex flex-col items-center justify-center h-screen bg-primary-dark text-white">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-9xl font-bold text-destructive"
          >
            404
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-3xl mt-4"
          >
            Page Not Found
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-2 text-gray-400 text-lg"
          >
            The page you are looking for does not exist.
          </motion.p>
          <Button
            variant="destructive"
            size="lg"
            className="rounded-lg mt-12"
            asChild
          >
            <Link href="/">Go Back Home</Link>
          </Button>

          {/* JSON-LD Structured Data for SEO */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "WebPage",
                name: "404 - Page Not Found",
                description: "The page you are looking for does not exist.",
                potentialAction: {
                  "@type": "Action",
                  name: "Go Back Home",
                  target: "https://yourwebsite.com/",
                },
              }),
            }}
          />
        </div>
      </div>
    </>
  );
}
