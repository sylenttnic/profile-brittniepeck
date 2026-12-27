"use client";

import { motion } from "framer-motion";
import { site } from "@/content/site";

export const StickyHeader = () => {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 md:px-20 backdrop-blur-md bg-background/80 border-b border-border/40"
    >
      <div className="max-w-7xl mx-auto">
        <p className="font-serif text-3xl md:text-4xl font-bold text-heading tracking-tight">
          {site.name}
        </p>
      </div>
    </motion.header>
  );
};
