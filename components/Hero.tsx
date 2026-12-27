"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";
import { ScrollReveal } from "./ScrollReveal";

export const Hero = () => {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 100], [1, 0]);
  const { headline, contactLabel, resumeLabel, resumeUrl, scrollHint } = site.hero;

  return (
    <section className="min-h-screen w-full flex flex-col justify-center items-start px-6 md:px-20 max-w-7xl mx-auto pt-20 relative">
      <ScrollReveal>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight font-bold tracking-tight mb-8 text-heading max-w-5xl text-balance">
          {headline}
        </h1>
      </ScrollReveal>

      <ScrollReveal delay={0.2}>
        <div className="flex flex-col items-center sm:flex-row gap-4">
          <a
            href="#contact"
            className="w-64 py-4 bg-primary hover:bg-primary-hover text-on-primary rounded-full font-medium transition-all text-lg text-center"
          >
            {contactLabel}
          </a>
          {resumeUrl && (
            <a
              href={asset(resumeUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-64 py-4 border border-border hover:border-muted text-body hover:text-heading rounded-full font-medium transition-all text-lg text-center"
            >
              {resumeLabel}
            </a>
          )}
        </div>
      </ScrollReveal>

      <motion.div
        style={{ opacity }}
        className="fixed bottom-8 left-0 right-0 z-40 flex flex-col items-center justify-center pointer-events-none text-muted"
      >
        <span className="text-xs uppercase tracking-widest mb-2">{scrollHint}</span>
        <ChevronDown className="motion-safe:animate-bounce" size={20} />
      </motion.div>
    </section>
  );
};
