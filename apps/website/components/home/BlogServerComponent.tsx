"use server";
import { fetchRecentPost } from "@/lib/postsData";
import { BlogSection } from "./BlogSection";
import { IBlogRecentPostResponse } from "@/types/blog";

export default async function BlogServerComponent() {
  const recentPostsResponse: IBlogRecentPostResponse | { data: [] } =
    await fetchRecentPost().catch(() => {
      return {
        data: [],
      };
    });

  const { data: recentPosts } = recentPostsResponse;

  return (
    <div className="container m-auto py-6 md:py-10">
      <BlogSection recentPosts={recentPosts} />
    </div>
  );
}
