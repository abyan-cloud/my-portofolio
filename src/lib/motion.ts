import type { Transition, Variants } from "motion/react";

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export const revealTransition: Transition = {
  duration: 0.45,
  ease: [0.22, 1, 0.36, 1],
};

export const interactionSpring: Transition = {
  damping: 18,
  stiffness: 260,
  type: "spring",
};
