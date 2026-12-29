"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { fetchBlogPosts } from "@/lib/postsData";
import { IBlogPostSnapshot, IBlogApiResponse } from "@/types/blog";
import BlogCard from "./BlogCard";
import { useInView } from "react-intersection-observer";
import { Skeleton } from "@/components/ui/skeleton";

export const InfiniteBlogList = ({
  initialPosts,
}: {
  initialPosts: IBlogPostSnapshot[];
}) => {
  const [posts, setPosts] = useState<IBlogPostSnapshot[]>(initialPosts);
  const [cursor, setCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const loadingRef = useRef(false);

  const { ref, inView } = useInView({
    threshold: 0,
    triggerOnce: false,
  });

  const loadMorePosts = useCallback(async () => {
    if (!hasMore || loadingRef.current) return;

    loadingRef.current = true;
    setIsLoading(true);

    try {
      // Explicitly type the response as BlogApiResponse
      const response: IBlogApiResponse = await fetchBlogPosts(1, 3, cursor);

      // Type-safe destructuring of the response
      const { data } = response;
      const newPosts = data.result;
      const newCursor = data.nextCursor;
      const stillHasMore = data.hasMore;

      if (newPosts.length === 0) {
        setHasMore(false);
      } else {
        setPosts((prev) => {
          const existingIds = new Set(prev.map((post) => post._id));
          const filteredNewPosts = newPosts.filter(
            (post) => !existingIds.has(post._id)
          );
          return [...prev, ...filteredNewPosts];
        });

        setCursor(newCursor);
        setHasMore(stillHasMore);
      }
    } catch (error) {
      console.error("Error loading more posts:", error);
    } finally {
      loadingRef.current = false;
      setIsLoading(false);
    }
  }, [cursor, hasMore]);

  useEffect(() => {
    if (inView && hasMore && !loadingRef.current) {
      loadMorePosts();
    }
  }, [inView, hasMore, loadMorePosts]);

  return (
    <div className="container m-auto py-6 md:py-10">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <BlogCard key={`${post._id}-${post.publishedAt}`} post={post} />
        ))}
      </div>

      {hasMore && (
        <div ref={ref} className="mt-8">
          {isLoading && (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[...Array(3)].map((_, i) => (
                <div key={`skeleton-${i}`} className="space-y-4">
                  <Skeleton className="h-48 w-full rounded-md" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {!hasMore && (
        <p className="mt-8 text-center text-muted-foreground mx-auto">
          You&apos;ve reached the end of our blog posts
        </p>
      )}
    </div>
  );
};
