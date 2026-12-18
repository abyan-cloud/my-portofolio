"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";

import { revealTransition, revealVariants } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/**
 * Opt-in viewport reveal primitive. It honours the operating-system reduced
 * motion preference and keeps motion concerns outside content components.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <m.div
      className={className}
      initial={false}
      animate="visible"
      transition={{ ...revealTransition, delay }}
      variants={revealVariants}
      viewport={{ amount: 0.2, once: true }}
    >
      {children}
    </m.div>
  );
}
