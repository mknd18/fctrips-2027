import type { MetadataRoute } from "next";
import { fetchPackageList } from "@/lib/packageData";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const packages = await fetchPackageList();

  const sitemapData: MetadataRoute.Sitemap = [
    {
      url: "https://fctrips.com",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://fctrips.com/about",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://fctrips.com/contact",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: "https://fctrips.com/tradefair",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: "https://fctrips.com/terms-and-conditions",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: "https://fctrips.com/privacy-policy",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: "https://fctrips.com/cancellation-policy",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: "https://fctrips.com/blog",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: "https://fctrips.com/blog/top-10-travel-destinations-for-2025",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: "https://fctrips.com/blog/how-to-network-effectively-at-trade-fairs",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: "https://fctrips.com/blog/essential-tips-for-first-time-exhibition-attendees",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: "https://fctrips.com/blog/top-10-trade-fairs-to-attend-in-2025",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    ...packages.map((pkg) => ({
      url: `https://fctrips.com/package/${pkg.slug}`,
      lastModified: pkg.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];

  return sitemapData;
}
