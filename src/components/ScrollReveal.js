import React from 'react';
import { motion } from 'framer-motion';

// Generic scroll-triggered reveal. Subtle fade + rise, no bounce.
export default function ScrollReveal({
  children,
  delay = 0,
  y = 22,
  duration = 0.6,
  className = '',
  as = 'div',
}) {
  const Component = motion[as] || motion.div;
  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Component>
  );
}
