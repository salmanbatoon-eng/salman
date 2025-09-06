'use client';

import { motion } from 'framer-motion';

const CTA = () => {
  return (
    <section className="py-24 bg-brand-sand">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
          className="bg-brand-dark-brown/80 backdrop-blur-lg rounded-lg shadow-2xl p-12 text-center text-white"
        >
          <h2 className="text-4xl font-serif font-bold mb-4">Ready to Take the Next Step?</h2>
          <p className="text-lg max-w-2xl mx-auto mb-8">
            Your journey to legal clarity starts here. Schedule a free, no-obligation consultation with our expert legal team today.
          </p>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(212, 175, 55, 0.7)" }}
            className="bg-brand-gold text-brand-dark-brown font-bold py-3 px-8 rounded-full transition-all duration-300"
          >
            Book Your Free Consultation
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
