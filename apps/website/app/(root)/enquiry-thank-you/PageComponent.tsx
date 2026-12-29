"use client";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
    },
  },
};

export default function PageComponent() {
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
      {/* Animated checkmark circle */}
      <motion.div variants={itemVariants} className="relative mb-8">
        <div className="w-24 h-24 rounded-full bg-emerald-50 flex items-center justify-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 150,
              damping: 10,
            }}
          >
            <CheckCircle2
              className="w-16 h-16 text-emerald-600"
              strokeWidth={1.5}
            />
          </motion.div>
        </div>
        {/* <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            delay: 0.2,
            type: "spring",
            stiffness: 150,
            damping: 10,
          }}
          className="absolute -bottom-2 -right-2 bg-white rounded-full p-2 shadow-md"
        >
          <MessageCircle className="w-6 h-6 text-blue-500" />
        </motion.div> */}
      </motion.div>

      <motion.h1
        variants={itemVariants}
        className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4"
      >
        Thank You for Reaching Out
      </motion.h1>

      <motion.p
        variants={itemVariants}
        className="max-w-xl mx-auto text-lg text-gray-600 mb-8"
      >
        We&apos;ve received your enquiry and our team will get back to you
        within
        <span className="font-semibold text-gray-800"> 24-48 hours</span>. For
        urgent matters, please call us directly.
      </motion.p>

      <motion.div
        variants={itemVariants}
        className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center"
      >
        <Button asChild className="w-full sm:w-auto">
          <Link href="/">Return Home</Link>
        </Button>
        <Button variant="outline" asChild className="w-full sm:w-auto">
          <Link href="/contact">Contact Again</Link>
        </Button>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="mt-12 p-4 bg-gray-50 rounded-lg max-w-md w-full"
      >
        <h3 className="font-medium text-gray-900 mb-2">What&apos;s Next?</h3>
        <ul className="text-sm text-gray-600 space-y-1 text-left">
          <li className="flex items-start">
            <span className="text-emerald-500 mr-2">✓</span>
            <span>You&apos;ll receive a confirmation email shortly</span>
          </li>
          <li className="flex items-start">
            <span className="text-emerald-500 mr-2">✓</span>
            <span>Our specialist will review your enquiry</span>
          </li>
          <li className="flex items-start">
            <span className="text-emerald-500 mr-2">✓</span>
            <span>We&apos;ll contact you with more information</span>
          </li>
        </ul>
      </motion.div>

      {/* <motion.div
        variants={itemVariants}
        className="mt-8 text-sm text-gray-500"
      >
        <p>
          Reference #:{" "}
          <span className="font-mono bg-gray-100 px-2 py-1 rounded">
            {Math.random().toString(36).substring(2, 10).toUpperCase()}
          </span>
        </p>
      </motion.div> */}
    </motion.div>
  );
}
