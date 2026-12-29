import Image from "next/image";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";

import { IBlogPostSnapshot } from "@/types/blog";
import { Button } from "../ui/button";
import Link from "next/link";

interface IPostCardProps {
  post: IBlogPostSnapshot;
}

// Shared Blog Card Component
const BlogCard = ({ post }: IPostCardProps) => (
  <Card className="h-full rounded-4xl overflow-hidden transition-all hover:shadow-lg group pt-0">
    <CardHeader className="p-0 relative">
      <div className="relative h-48 w-full">
        <Image
          src={post.featuredImage}
          alt={post.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute bottom-0 left-0 bg-secondary px-3 py-1 text-white text-sm">
          {post.categories.map((category) => (
            <Link
              key={category._id}
              href={`/blog/category/${category.slug}`}
              className="text-white hover:text-gray-200"
            >
              {category.name}
            </Link>
          ))}
        </div>
      </div>
    </CardHeader>
    <CardContent className="pt-4">
      <div className="flex items-center text-sm text-gray-500 mb-2">
        <CalendarDays className="w-4 h-4 mr-1" />
        {post.publishedAt}
        <span className="mx-2">•</span>
        <Clock className="w-4 h-4 mr-1" />
        {post.meta.readingTime} min read
      </div>
      <h3 className="text-xl font-bold line-clamp-2">{post.title}</h3>
      <p className="text-gray-600 mt-2 line-clamp-2 text-sm leading-5">
        {post.excerpt}
      </p>
      <p className="text-sm text-gray-500 mt-3">By {post.author.fullname}</p>
    </CardContent>
    <CardFooter>
      <Link href={`/blog/${post.slug}`} className="block">
        <Button variant="link" className="px-0 text-primary rounded-4xl">
          Read More <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </Link>
    </CardFooter>
  </Card>
);

export default BlogCard;
