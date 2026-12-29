// import BlogCard from "@/components/blog/BlogCard";
import { BlogHeroHeader } from "@/components/blog/BlogHeroHeader";
// import { Pagination } from "@/components/Pagination";

import { fetchBlogPosts } from "@/lib/postsData";
import { InfiniteBlogList } from "@/components/blog/InfiniteBlogList";

//
export default async function Blog() {
  // console.log("params", params);

  // const allPosts = await getAllPosts();

  const initialData = await fetchBlogPosts(1);
  const initialPosts = initialData.data.result;

  return (
    <main className="flex-1 overflow-hidden">
      <BlogHeroHeader />
      <section className="container space-y-2 my-12 mx-auto">
        {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allPosts.map((post) => (
            <div key={post.id}> 
              <BlogCard post={post} />
            </div>
          ))}
        </div> */}
        <InfiniteBlogList initialPosts={initialPosts} />
      </section>
      {/* <Pagination totalPages={5} currentPage={1} /> */}
    </main>
  );
}

// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardFooter,
//   CardHeader,
// } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { ArrowRight, CalendarDays, Clock, Mail, Search } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";

// // Types
// interface BlogPost {
//   id: string;
//   title: string;
//   excerpt: string;
//   image: string;
//   category: string;
//   date: string;
//   readTime: string;
//   author: string;
//   blurDataURL?: string;
// }

// interface BlogCategory {
//   id: string;
//   name: string;
//   count: number;
// }

// // Mock data (replace with CMS data in production)
// const FEATURED_POSTS: BlogPost[] = [
//   {
//     id: "1",
//     title: "Top 10 Travel Destinations for 2024",
//     excerpt:
//       "Discover the most exciting places to visit this year based on our expert recommendations.",
//     image: "/images/blog/top-destinations-2024.jpg",
//     category: "Destinations",
//     date: "January 15, 2024",
//     readTime: "6 min read",
//     author: "Sarah Johnson",
//     blurDataURL: "data:image/png;base64,...",
//   },
//   // Add 2 more featured posts
// ];

// const RECENT_POSTS: BlogPost[] = [
//   {
//     id: "4",
//     title: "Essential Packing Tips for International Travel",
//     excerpt:
//       "Learn how to pack efficiently for any trip with these professional packing strategies.",
//     image: "/images/blog/packing-tips.jpg",
//     category: "Tips",
//     date: "February 5, 2024",
//     readTime: "5 min read",
//     author: "Michael Chen",
//     blurDataURL: "data:image/png;base64,...",
//   },
//   // Add 5-7 more recent posts
// ];

// const CATEGORIES: BlogCategory[] = [
//   { id: "destinations", name: "Destinations", count: 12 },
//   { id: "tips", name: "Travel Tips", count: 8 },
//   { id: "guides", name: "City Guides", count: 5 },
//   { id: "culture", name: "Local Culture", count: 7 },
//   { id: "food", name: "Food & Dining", count: 4 },
// ];

// export default function BlogPage() {
//   return (
//     <div className="container px-4 md:px-6 py-12 md:py-20">
//       {/* Hero Header */}
//       <section className="text-center mb-16">
//         <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
//           Travel <span className="text-primary">Insights</span> & Stories
//         </h1>
//         <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
//           Discover expert travel tips, destination guides, and inspiring stories
//           from around the world.
//         </p>
//       </section>

//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
//         {/* Main Content */}
//         <main className="lg:col-span-8">
//           {/* Featured Posts */}
//           <section className="mb-16">
//             <h2 className="text-2xl font-bold mb-8 pb-2 border-b">
//               Featured Stories
//             </h2>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//               {FEATURED_POSTS.map((post) => (
//                 <FeaturedPostCard key={post.id} post={post} />
//               ))}
//             </div>
//           </section>

//           {/* Recent Posts */}
//           <section>
//             <h2 className="text-2xl font-bold mb-8 pb-2 border-b">
//               Latest Articles
//             </h2>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//               {RECENT_POSTS.map((post) => (
//                 <RecentPostCard key={post.id} post={post} />
//               ))}
//             </div>
//             <div className="mt-12 flex justify-center">
//               <Button variant="outline" className="gap-2">
//                 Load More Articles <ArrowRight className="w-4 h-4" />
//               </Button>
//             </div>
//           </section>
//         </main>

//         {/* Sidebar */}
//         <aside className="lg:col-span-4">
//           {/* Search */}
//           <div className="relative mb-8">
//             <Input
//               type="search"
//               placeholder="Search articles..."
//               className="pl-10 pr-4 py-6"
//             />
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//           </div>

//           {/* Categories */}
//           <Card className="mb-8">
//             <CardHeader className="pb-2">
//               <h3 className="text-lg font-semibold">Categories</h3>
//             </CardHeader>
//             <CardContent>
//               <ul className="space-y-2">
//                 {CATEGORIES.map((category) => (
//                   <li key={category.id}>
//                     <Link
//                       href={`/blog/category/${category.id}`}
//                       className="flex justify-between items-center py-2 hover:text-primary transition-colors"
//                     >
//                       <span>{category.name}</span>
//                       <span className="text-sm text-gray-500 dark:text-gray-400">
//                         {category.count}
//                       </span>
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             </CardContent>
//           </Card>

//           {/* Popular Tags */}
//           <Card className="mb-8">
//             <CardHeader className="pb-2">
//               <h3 className="text-lg font-semibold">Popular Tags</h3>
//             </CardHeader>
//             <CardContent>
//               <div className="flex flex-wrap gap-2">
//                 {[
//                   "Adventure",
//                   "Luxury",
//                   "Budget",
//                   "Family",
//                   "Solo",
//                   "Beach",
//                   "Mountains",
//                   "City",
//                 ].map((tag) => (
//                   <Link
//                     key={tag}
//                     href={`/blog/tag/${tag.toLowerCase()}`}
//                     className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
//                   >
//                     {tag}
//                   </Link>
//                 ))}
//               </div>
//             </CardContent>
//           </Card>

//           {/* Newsletter */}
//           <Card>
//             <CardHeader className="pb-2">
//               <div className="flex items-center gap-2 mb-2">
//                 <Mail className="w-5 h-5 text-primary" />
//                 <h3 className="text-lg font-semibold">Travel Newsletter</h3>
//               </div>
//               <p className="text-sm text-gray-600 dark:text-gray-400">
//                 Get the latest travel tips and deals straight to your inbox
//               </p>
//             </CardHeader>
//             <CardContent>
//               <form className="space-y-3">
//                 <Input type="email" placeholder="Your email address" required />
//                 <Button type="submit" className="w-full gap-2">
//                   Subscribe <ArrowRight className="w-4 h-4" />
//                 </Button>
//               </form>
//             </CardContent>
//           </Card>
//         </aside>
//       </div>
//     </div>
//   );
// }

// // Component for Featured Post Card
// function FeaturedPostCard({ post }: { post: BlogPost }) {
//   return (
//     <Card className="group overflow-hidden">
//       <CardHeader className="p-0 relative aspect-[4/3]">
//         <Image
//           src={post.image}
//           alt={post.title}
//           fill
//           className="object-cover group-hover:scale-105 transition-transform duration-300"
//           placeholder={post.blurDataURL ? "blur" : "empty"}
//           blurDataURL={post.blurDataURL}
//           sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
//         />
//         <div className="absolute bottom-0 left-0 bg-primary px-3 py-1 text-white text-sm">
//           {post.category}
//         </div>
//       </CardHeader>
//       <CardContent className="pt-4">
//         <div className="flex items-center text-sm text-gray-500 mb-2">
//           <CalendarDays className="w-4 h-4 mr-1" />
//           {post.date}
//         </div>
//         <h3 className="text-xl font-bold line-clamp-2">{post.title}</h3>
//         <p className="text-gray-600 dark:text-gray-400 mt-2 line-clamp-2">
//           {post.excerpt}
//         </p>
//       </CardContent>
//       <CardFooter>
//         <Button variant="link" className="px-0 text-primary">
//           Read More <ArrowRight className="w-4 h-4 ml-2" />
//         </Button>
//       </CardFooter>
//     </Card>
//   );
// }

// // Component for Recent Post Card
// function RecentPostCard({ post }: { post: BlogPost }) {
//   return (
//     <Card className="flex flex-col md:flex-row gap-4 group overflow-hidden">
//       <CardHeader className="p-0 w-full md:w-1/3 aspect-[4/3]">
//         <div className="relative h-full">
//           <Image
//             src={post.image}
//             alt={post.title}
//             fill
//             className="object-cover group-hover:scale-105 transition-transform duration-300"
//             placeholder={post.blurDataURL ? "blur" : "empty"}
//             blurDataURL={post.blurDataURL}
//             sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
//           />
//         </div>
//       </CardHeader>
//       <div className="flex-1 flex flex-col">
//         <CardContent className="pt-4 flex-1">
//           <div className="flex items-center text-xs text-gray-500 mb-1">
//             <CalendarDays className="w-3 h-3 mr-1" />
//             {post.date}
//             <span className="mx-2">•</span>
//             <Clock className="w-3 h-3 mr-1" />
//             {post.readTime}
//           </div>
//           <h3 className="text-lg font-bold">{post.title}</h3>
//           <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
//             {post.excerpt}
//           </p>
//         </CardContent>
//         <CardFooter>
//           <Button variant="link" size="sm" className="px-0 text-primary">
//             Read More <ArrowRight className="w-4 h-4 ml-2" />
//           </Button>
//         </CardFooter>
//       </div>
//     </Card>
//   );
// }
