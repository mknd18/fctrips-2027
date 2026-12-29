"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import { IBlogRecentPost } from "@/types/blog";

export function SidebarRecentPosts({
  recentPosts,
}: {
  recentPosts: IBlogRecentPost[];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="space-y-4"
    >
      <h3 className="font-semibold">Recent Posts</h3>
      <div className="space-y-4">
        {recentPosts.map((post) => (
          <motion.div
            key={post.slug}
            whileHover={{ x: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Link
              href={`/blog/${post.slug}`}
              className="group flex gap-3 items-start"
            >
              <div className="relative flex-shrink-0 w-16 h-16 rounded-md overflow-hidden">
                <Image
                  src={post.featuredImage}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform"
                  sizes="64px"
                />
              </div>
              <div>
                <h4 className="text-sm font-medium group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h4>
                <div className="flex items-center text-xs text-muted-foreground mt-1">
                  <Clock className="w-3 h-3 mr-1" />
                  {post.meta.readingTime} min read
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
      <Link
        href="/blog"
        className="inline-block text-sm text-primary hover:underline"
      >
        View all posts →
      </Link>
    </motion.div>
  );
}
