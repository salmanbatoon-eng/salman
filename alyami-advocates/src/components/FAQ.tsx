'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: 'What types of cases do you handle?',
    answer: 'We handle a wide range of cases including corporate law, real estate, intellectual property, and more. Please see our services page for a full list.',
  },
  {
    question: 'How much will my case cost?',
    answer: 'We offer a free initial consultation to discuss your case. We believe in transparent pricing and will provide you with a clear fee structure upfront.',
  },
  {
    question: 'How long will my case take?',
    answer: 'The duration of a case can vary greatly depending on its complexity. We will provide you with a realistic timeline and keep you updated throughout the process.',
  },
  {
    question: 'Do I need a lawyer?',
    answer: 'It is always advisable to consult with a lawyer for any legal matter to ensure your rights are protected. Our free consultation can help you determine the best course of action.',
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-brand-beige py-24">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-serif font-bold text-center text-brand-dark-brown mb-12">
          Frequently Asked Questions
        </h2>
        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-brand-light-brown last:border-b-0">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left py-6 flex justify-between items-center"
              >
                <span className="text-xl font-semibold">{faq.question}</span>
                <motion.span
                  animate={{ rotate: activeIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </motion.span>
              </button>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
