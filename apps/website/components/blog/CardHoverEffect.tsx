"use client";

import { motion } from "framer-motion";

export default function CardHoverEffect({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: "0px 0px -50px 0px" }}
      whileHover={{ scale: 1.02 }}
    >
      {children}
    </motion.div>
  );
}
