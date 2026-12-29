import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { fetchAllCategories, fetchRecentPost } from "@/lib/postsData";
import { IAuthor, IBlogRecentPostResponse } from "@/types/blog";
import { AuthorCard } from "./AuthorCard";
import { SidebarRecentPosts } from "./SidebarRecentPosts";

export default async function Sidebar({ author }: { author: IAuthor }) {
  const categoriesReponse = await fetchAllCategories().catch(() => {
    return {
      data: {
        result: [],
      },
    };
  });

  const { data: categoriesResult } = categoriesReponse;
  const categories = categoriesResult.result;

  const recentPostsResponse: IBlogRecentPostResponse | { data: [] } =
    await fetchRecentPost().catch(() => {
      return {
        data: [],
      };
    });

  const { data: recentPosts } = recentPostsResponse;

  return (
    <aside className="lg:w-80 lg:shrink-0 space-y-6">
      {/* Author Bio */}
      <AuthorCard author={author} />

      <div className="space-y-4">
        <h3 className="font-semibold border-b-1 pb-3">Categories</h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <Link
              key={category._id}
              href={`/blog/category/${category.slug}`}
              className="block hover:text-primary transition-colors"
            >
              {category.name}
            </Link>
          ))}
        </div>
      </div>

      <SidebarRecentPosts recentPosts={recentPosts} />

      <div className="space-y-4">
        <h3 className="font-semibold">Newsletter</h3>
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">
            Get the latest travel tips straight to your inbox
          </p>
          <div className="flex space-x-2">
            <Input type="email" placeholder="Your email" />
            <Button type="submit" size="icon">
              <Mail className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </aside>
  );
}
