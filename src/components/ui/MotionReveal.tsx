import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface MotionRevealProps {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
  immediate?: boolean;
  className?: string;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function MotionReveal({
  children,
  delay = 0,
  yOffset = 14,
  immediate = false,
  className,
}: MotionRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const transition = {
    duration: 0.55,
    delay,
    ease: EDITORIAL_EASE,
  };

  if (immediate) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0, y: yOffset }}
        animate={{ opacity: 1, y: 0 }}
        transition={transition}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}
