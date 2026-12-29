"use client";
import { motion } from "framer-motion";
import { MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};
export const PageComponent = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className={cn(
        "flex flex-col items-center justify-center min-h-[80vh]",
        "text-center py-40 px-12 bg-slate-200"
      )}
    >
      <motion.div variants={itemVariants}>
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 mb-6">
          <MailCheck className="h-8 w-8 text-emerald-600" />
        </div>
      </motion.div>

      <motion.h1
        variants={itemVariants}
        className="text-4xl font-bold text-gray-900  mb-4"
      >
        You&apos;re all set!
      </motion.h1>

      <motion.p
        variants={itemVariants}
        className="max-w-xl mx-auto text-lg text-gray-600 mb-8"
      >
        Thanks for subscribing to our newsletter. We&apos;ve sent a confirmation
        email to your inbox. Check your spam folder if you don&apos;t see it
        within a few minutes.
      </motion.p>

      <motion.div variants={itemVariants} className="flex gap-4">
        <Button asChild>
          <Link href="/">Back to Home</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/blog">Read Our Blog</Link>
        </Button>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="mt-12 text-sm text-gray-500"
      >
        <p>
          Didn&apos;t mean to subscribe? Check you email and click to
          Unsubscribe link.
        </p>
      </motion.div>
    </motion.div>
  );
};
