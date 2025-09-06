'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const Problem = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <section ref={ref} className="bg-brand-sand py-24">
      <div className="container mx-auto px-6 text-center">
        <motion.h2
          style={{
            filter: isInView ? 'none' : 'blur(10px)',
            opacity: isInView ? 1 : 0,
            transition: 'all 1s cubic-bezier(0.17, 0.55, 0.55, 1) 0s'
          }}
          className="text-4xl font-serif font-bold text-brand-dark-brown mb-6"
        >
          Navigating the Legal Labyrinth Can Be Overwhelming.
        </motion.h2>
        <motion.p
          style={{
            filter: isInView ? 'none' : 'blur(10px)',
            opacity: isInView ? 1 : 0,
            transition: 'all 1s cubic-bezier(0.17, 0.55, 0.55, 1) 0.3s'
          }}
          className="text-lg max-w-3xl mx-auto"
        >
          When faced with a legal challenge, the path forward can seem unclear. You're not just looking for a lawyer; you're looking for a guide who can bring clarity to complexity, protect your interests, and restore your peace of mind.
        </motion.p>
      </div>
    </section>
  );
};

export default Problem;
