"use client";

import { MotionConfig } from "framer-motion";
import { ReactNode } from "react";

/** Turns off movement for visitors whose device asks for reduced motion. */
export const MotionProvider = ({ children }: { children: ReactNode }) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
);
