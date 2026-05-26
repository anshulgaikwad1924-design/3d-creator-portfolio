import React from "react";
import { motion } from "motion/react";

interface FadeInProps {
  key?: React.Key;
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  el?: keyof React.JSX.IntrinsicElements;
  className?: string;
}

export default function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  el = "div",
  className = "",
}: FadeInProps) {
  // Use motion.create for dynamic element types as per requirements
  const MotionComponent = motion.create(el as any);

  return (
    <MotionComponent
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{
        delay,
        duration,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      {children}
    </MotionComponent>
  );
}
