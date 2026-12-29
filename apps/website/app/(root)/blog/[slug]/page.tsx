import { ISlugParam, ITag } from "@/types/blog";
import { fetchBlogPostBySlug } from "@/lib/postsData";
import { Metadata, ResolvingMetadata } from "next";
import Image from "next/image";
import { format } from "date-fns";
import { notFound } from "next/navigation";

import { CalendarDays, Clock, User } from "lucide-react";
import BlogHeader from "@/components/blog/BlogHeader";
import { ShareButtons } from "@/components/blog/ShareButtons";
import { TableOfContents } from "@/components/blog/TableOfContents";
// import { RelatedPosts } from "@/components/blog/RelatedPosts";
import Sidebar from "@/components/blog/Sidebar";
import config from "@/app.config";

// Posts Data
export async function generateMetadata(
  { params }: ISlugParam,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { slug } = await params;

  const post = await fetchBlogPostBySlug(slug).catch(() => null);

  if (!post?.data) {
    return {
      title: "Post Not Found",
      description: "The requested blog post could not be found",
    };
  }

  const previousImages = (await parent).openGraph?.images || [];

  return {
    title: post.data.seoTitle || post.data.title,
    description: post.data.seoDescription || post.data.excerpt,
    alternates: {
      canonical: `${process.env.HOST}/blog/${post.data.slug}`,
    },
    openGraph: {
      title: post.data.seoTitle || post.data.title,
      description: post.data.seoDescription || post.data.excerpt,
      url: `${process.env.HOST}/blog/${post.data.slug}`,
      type: "article",
      publishedTime: new Date(post.data.publishedAt).toISOString(),
      modifiedTime: new Date(post.data.updatedAt).toISOString(),
      authors: [post.data.author.name],
      images: [
        {
          url: `${process.env.HOST}${post.data.featuredImage}`,
          width: 1200,
          height: 630,
          alt: post.data.title,
        },
        ...previousImages,
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.data.title,
      description: post.data.seoTitle || post.data.title,
      images: [`${process.env.HOST}${post.data.featuredImage}`],
    },
  };
}

export default async function PostPage({ params }: ISlugParam) {
  const { slug } = await params;

  const { data: post } = await fetchBlogPostBySlug(slug).catch(() => {
    return notFound();
  });

  // Record view asynchronously
  // incrementViewCount(params.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: `${process.env.HOST}${post.featuredImage}`,
    author: {
      "@type": "Person",
      name: post.author.name,
    },
    datePublished: new Date(post.publishedAt).toISOString(),
    publisher: {
      "@type": "Organization",
      name: "FCTRIPS - First Choice Trips",
      logo: {
        "@type": "ImageObject",
        url: `${process.env.HOST}//images/fctrips-logo.png`,
      },
    },
  };

  const baseUrl = config.HOST;

  return (
    <div className="container mx-auto px-4 py-40">
      <div className="flex flex-col lg:flex-row gap-8">
        <main className="flex-1">
          <BlogHeader title={post.title} />
          <article className="prose dark:prose-invert max-w-4xl mx-auto">
            {/* JSON-LD Schema */}
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            {/* Featured Image */}
            <div className="relative aspect-[16/9] rounded-xl overflow-hidden mb-8">
              <Image
                src={post.featuredImage}
                alt={post.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>

            {/* Post Meta */}
            <div className="flex flex-wrap items-center gap-4 mb-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <User className="w-4 h-4" />
                <span>{post.author.name}</span>
              </div>
              <div className="flex items-center gap-1">
                <CalendarDays className="w-4 h-4" />
                <time dateTime={post.publishedAt}>
                  {format(new Date(post.publishedAt), "MMMM d, yyyy")}
                </time>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{post.meta.readTime}</span>
              </div>
            </div>

            {/* Tags */}
            {post.tags.length > 0 && (
              <div className="my-8 flex flex-wrap gap-2">
                {post.tags.map((tag: ITag) => (
                  <span
                    key={tag._id}
                    className="px-3 py-1 text-sm rounded-full bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
                  >
                    #{tag.slug}
                  </span>
                ))}
              </div>
            )}

            {/* Table of Contents (for longer posts) */}
            <TableOfContents content={post.content} />

            {/* Post Content */}
            <div
              className="mt-8"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Share Buttons */}
            <ShareButtons
              title={post.title}
              slug={post.slug}
              baseUrl={baseUrl}
            />

            {/* Related Posts */}
            {/* <RelatedPosts currentPostSlug={post.slug} /> */}
          </article>
        </main>
        <Sidebar author={post.author} />
      </div>
    </div>
  );
}
