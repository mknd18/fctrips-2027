import { PageComponent } from "./PageComponent";
import { generateWebPageSchema } from "./schema";
import config from "@/app.config";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: `Thanks for Subscribing! | ${config.WEBSITE.brandName}-${config.WEBSITE.name}`,
  },
  description:
    "Thank you for joining our newsletter. Expect exclusive content and updates delivered to your inbox.",
  alternates: {
    canonical: `${config.HOST}/newsletter-thank-you`,
  },
  openGraph: {
    title: `Thanks for Subscribing! | ${config.WEBSITE.brandName}-${config.WEBSITE.name}`,
    description: "Thank you for joining our newsletter community.",
    url: `${config.HOST}/newsletter-thank-you`,
    siteName: `${config.WEBSITE.brandName}-${config.WEBSITE.name}`,
    images: [
      {
        url: `${config.HOST}/images/og-default.jpg`,
        width: 1200,
        height: 630,
        alt: "Newsletter Subscription Confirmation",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Thanks for Subscribing! | ${config.WEBSITE.brandName}-${config.WEBSITE.name}`,
    description: "Thank you for joining our newsletter community.",
    images: [`${config.HOST}/images/og-default.jpg`],
  },
};

export default function ThankYouPage() {
  const jsonLd = generateWebPageSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageComponent />
    </>
  );
}
// "use client";
// import { motion } from "framer-motion";
// import { MailCheck } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { cn } from "@/lib/utils";
// import { Metadata } from "next";
// import { WithContext, WebPage } from "schema-dts";
// import Link from "next/link";

// // Metadata configuration
// export const metadata: Metadata = {
//   title: "Thanks for Subscribing! | Your Brand",
//   description:
//     "Thank you for joining our newsletter. Expect exclusive content and updates delivered to your inbox.",
//   alternates: {
//     canonical: "https://yourdomain.com/thank-you",
//   },
//   openGraph: {
//     title: "Thanks for Subscribing! | Your Brand",
//     description: "Thank you for joining our newsletter community.",
//     url: "https://yourdomain.com/thank-you",
//     siteName: "Your Brand",
//     images: [
//       {
//         url: "https://yourdomain.com/og-thank-you.jpg",
//         width: 1200,
//         height: 630,
//         alt: "Newsletter Subscription Confirmation",
//       },
//     ],
//     locale: "en_US",
//     type: "website",
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "Thanks for Subscribing! | Your Brand",
//     description: "Thank you for joining our newsletter community.",
//     images: ["https://yourdomain.com/og-thank-you.jpg"],
//   },
// };

// // JSON-LD Schema
// function generateWebPageSchema(): WithContext<WebPage> {
//   return {
//     "@context": "https://schema.org",
//     "@type": "WebPage",
//     name: "Newsletter Subscription Confirmation",
//     description: "Thank you page for newsletter subscribers",
//     url: "https://yourdomain.com/thank-you",
//     publisher: {
//       "@type": "Organization",
//       name: "Your Brand",
//     },
//   };
// }

// // Animation variants
// const containerVariants = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.1,
//     },
//   },
// };

// const itemVariants = {
//   hidden: { y: 20, opacity: 0 },
//   visible: {
//     y: 0,
//     opacity: 1,
//     transition: {
//       duration: 0.5,
//       ease: "easeOut",
//     },
//   },
// };

// export default function ThankYouPage() {
//   const jsonLd = generateWebPageSchema();

//   return (
//     <>
//       <script
//         type="application/ld+json"
//         dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
//       />

//       <motion.div
//         initial="hidden"
//         animate="visible"
//         variants={containerVariants}
//         className={cn(
//           "flex flex-col items-center justify-center min-h-[80vh]",
//           "px-4 py-12 sm:px-6 lg:px-8 text-center"
//         )}
//       >
//         <motion.div variants={itemVariants}>
//           <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 mb-6">
//             <MailCheck className="h-8 w-8 text-emerald-600" />
//           </div>
//         </motion.div>

//         <motion.h1
//           variants={itemVariants}
//           className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4"
//         >
//           You&apos;re all set!
//         </motion.h1>

//         <motion.p
//           variants={itemVariants}
//           className="max-w-xl mx-auto text-lg text-gray-600 mb-8"
//         >
//           Thanks for subscribing to our newsletter. We&apos;ve sent a
//           confirmation email to your inbox. Check your spam folder if you
//           don&apos;t see it within a few minutes.
//         </motion.p>

//         <motion.div variants={itemVariants} className="flex gap-4">
//           <Button asChild>
//             <Link href="/">Back to Home</Link>
//           </Button>
//           <Button variant="outline" asChild>
//             <Link href="/blog">Read Our Blog</Link>
//           </Button>
//         </motion.div>

//         <motion.div
//           variants={itemVariants}
//           className="mt-12 text-sm text-gray-500"
//         >
//           <p>
//             Didn&apos;t mean to subscribe?{" "}
//             <a href="#" className="text-primary hover:underline">
//               Unsubscribe here
//             </a>
//             .
//           </p>
//         </motion.div>
//       </motion.div>
//     </>
//   );
// }
