"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IBlogRecentPost } from "@/types/blog";
import { MobileBlogCarousel } from "./MobileBlogCarousel";
import HomeBlogCard from "./HomeBlogCard";
import { useMediaQuery } from "@/hooks/useMediaQuery";
//import { getRecentPosts } from "@/lib/recentPostsData";

// Data (would typically come from CMS in production)
// const BLOG_POSTS: IBlogPost[] = [
//   {
//     id: "1",
//     title: "Top 10 Trade Fairs to Attend in 2025",
//     excerpt:
//       "Discover the most impactful international trade fairs for business growth this year.",
//     image: "/images/blogs/trade-fairs-2025.jpg",
//     category: "Business",
//     date: "March 15, 2025",
//     readTime: "5 min read",
//     author: "Mukesh Kumar",
//     blurDataURL: "data:image/png;base64,...",
//   },
//   {
//     id: "2",
//     title: "Essential Tips for First-Time Exhibition Attendees",
//     excerpt:
//       "Make the most of your first trade show experience with these professional tips.",
//     image: "/images/blogs/first-time-attendees.jpg",
//     category: "Guide",
//     date: "February 28, 2025",
//     readTime: "4 min read",
//     author: "Mukesh Kumar",
//     blurDataURL: "data:image/png;base64,...",
//   },
//   {
//     id: "3",
//     title: "How to Network Effectively at Trade Fairs",
//     excerpt:
//       "Professional networking strategies to maximize your trade fair connections.",
//     image: "/images/blogs/trade-fair-networking.jpg",
//     category: "Networking",
//     date: "February 10, 2025",
//     readTime: "6 min read",
//     author: "Mukesh Kumar",
//     blurDataURL: "data:image/png;base64,...",
//   },
// ];

// const BLOG_POSTS = async ():Promise<IBlogPost[]> => {
//   return await getRecentPosts();
// }

export function BlogSection({
  recentPosts,
}: {
  recentPosts: IBlogRecentPost[];
}) {
  const isNotMobile = useMediaQuery("(min-width: 768px)");

  return (
    <section className="w-full py-12 md:py-24 bg-white dark:bg-gray-950">
      <div className="container px-4 md:px-6 m-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl max-w-full">
            Latest <span className="text-primary">Blog Posts</span>
          </h2>
          <p className="max-w-[700px] mx-auto mt-4 text-gray-600 dark:text-gray-400">
            Insights, tips and industry news to help you make the most of trade
            fairs and exhibitions
          </p>
        </motion.div>

        {/* Conditionally Render Large screen view or Mobile View */}
        {isNotMobile ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentPosts.map((post) => (
              <motion.div
                key={post._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true, margin: "0px 0px -100px 0px" }}
              >
                <HomeBlogCard post={post} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="md:hidden">
            <MobileBlogCarousel posts={recentPosts} />
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button size="lg" variant="primary" className="gap-2 rounded-4xl">
            <Link href="/blog" className="flex items-center">
              All Blog Posts
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
