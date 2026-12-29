import Link from "next/link";
import Image from "next/image";
import { fetchRelatedPost } from "@/lib/postsData";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface RelatedPostsProps {
  postCategory: string;
  postId: string;
  limit: number;
}

export async function RelatedPosts({
  postCategory,
  postId,
  limit = 3,
}: RelatedPostsProps) {
  const relatedPostsResponse = await fetchRelatedPost(postId, limit);
  const relatedPosts = relatedPostsResponse.data;

  if (relatedPosts.length === 0) return null;

  return (
    <div className="my-12 border-t pt-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold">More in {postCategory}</h3>
        <Button variant="link" className="gap-1 p-0" asChild>
          <Link href={`/blog/category/${postCategory.toLowerCase()}`}>
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {relatedPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group block"
          >
            <div className="relative aspect-video rounded-lg overflow-hidden mb-3">
              <Image
                src={post.featuredImage}
                alt={post.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            <h4 className="font-medium group-hover:text-primary transition-colors">
              {post.title}
            </h4>
          </Link>
        ))}
      </div>
    </div>
  );
}
