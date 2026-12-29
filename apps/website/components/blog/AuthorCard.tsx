"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Mail, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IAuthor } from "@/types/blog";

export function AuthorCard({ author }: { author: IAuthor }) {
  // const author = {
  //   name: "Mukesh Kumar",
  //   role: "Travel Writer & Photographer",
  //   bio: "Exploring the world and sharing stories for over a decade. Join me on my adventures!",
  //   image: "/images/authors/mukesh.jpg",
  //   posts: 42,
  //   social: {
  //     twitter: "https://twitter.com",
  //     linkedin: "https://www.linkedin.com/in/mukesh-kumar-33a467329/",
  //     website: "https://webavtar.com",
  //   },
  // };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-800 rounded-4xl shadow-sm border dark:border-gray-700 overflow-hidden"
    >
      {/* Header with image */}
      <div className="relative h-20 w-full bg-primary-dark">
        <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative h-24 w-24 rounded-full border-4 border-white dark:border-gray-800 overflow-hidden shadow-md"
          >
            {author.image ? (
              <Image
                src={author.image}
                alt={author.fullname}
                fill
                className="object-cover"
                sizes="96px"
              />
            ) : (
              <Image
                src="/images/avatars/mukesh.jpg"
                alt={author.fullname}
                fill
                className="object-cover"
                sizes="96px"
              />
            )}
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="pt-12 pb-4 px-4 text-center">
        <h3 className="text-lg font-bold mt-4">{author.fullname}</h3>
        <p className="text-sm text-muted-foreground mb-2 max-w-full">
          {author.role}
        </p>
        <p className="text-sm mb-4 max-w-full">
          {author.bio ||
            "Exploring the world and sharing stories for over a decade. Join me on my adventures!"}
        </p>

        <div className="flex justify-center space-x-3 mb-4">
          {author.social?.linkedin && (
            <Button variant="ghost" size="icon" asChild>
              <a
                href={author?.social?.twitter}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 512 512"
                  fill="currentColor"
                >
                  <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
                </svg>
              </a>
            </Button>
          )}

          {author.social?.linkedin && (
            <Button variant="ghost" size="icon" asChild>
              <a
                href={author?.social?.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </Button>
          )}
          {author.social?.website && (
            <Button variant="ghost" size="icon" asChild>
              <a
                href={author?.social?.website}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Globe className="h-4 w-4" />
              </a>
            </Button>
          )}
        </div>

        <div className="flex justify-between text-xs text-muted-foreground border-t pt-3">
          <span>Total Posts</span>
          <span className="font-medium">{author.posts}</span>
        </div>

        <Button
          variant="default"
          size="sm"
          className="mt-4 w-full gap-2 rounded-4xl"
        >
          <Mail className="h-4 w-4" />
          Contact Author
        </Button>
      </div>
    </motion.div>
  );
}
