'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const Solution = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <section ref={ref} className="bg-brand-beige py-24">
      <div className="container mx-auto px-6 text-center">
        <motion.h2
          style={{
            opacity: isInView ? 1 : 0,
            y: isInView ? 0 : 20,
            transition: 'all 0.8s cubic-bezier(0.17, 0.55, 0.55, 1) 0s'
          }}
          className="text-4xl font-serif font-bold text-brand-dark-brown mb-6"
        >
          Your Beacon of Clarity and Strength.
        </motion.h2>
        <motion.p
          style={{
            opacity: isInView ? 1 : 0,
            y: isInView ? 0 : 20,
            transition: 'all 0.8s cubic-bezier(0.17, 0.55, 0.55, 1) 0.3s'
          }}
          className="text-lg max-w-3xl mx-auto"
        >
          ALI ALYAMI Advocates & Legal Consultants is your dedicated partner in the legal process. We demystify the law, providing you with a clear strategy and unwavering support. Our mission is to transform your legal challenges into opportunities for resolution and success.
        </motion.p>
      </div>
    </section>
  );
};

export default Solution;
