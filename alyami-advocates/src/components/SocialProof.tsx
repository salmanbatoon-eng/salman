'use client';

import { motion, useInView, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';

const testimonials = [
  {
    quote: "ALI ALYAMI's team turned a stressful situation into a manageable process. Their expertise and dedication were evident from day one. I couldn't have asked for better representation.",
    author: 'A. Al-Ghamdi',
  },
  {
    quote: 'The clarity and professionalism I experienced were second to none. I felt supported and confident throughout my case. Highly recommended.',
    author: 'F. Al-Otaibi',
  },
];

function Counter({ from, to, label }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      const controls = animate(from, to, {
        duration: 2,
        onUpdate(value) {
          ref.current.textContent = Math.round(value).toString();
        },
      });
      return () => controls.stop();
    }
  }, [isInView, from, to]);

  return <span ref={ref} />;
}

const SocialProof = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="bg-brand-beige py-24">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-serif font-bold text-center text-brand-dark-brown mb-12">
          Trusted By Clients Across the Kingdom
        </h2>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-20">
          <div className="bg-brand-sand p-8 rounded-lg shadow-md">
            <h3 className="text-5xl font-serif font-bold text-brand-gold">
              <Counter from={0} to={25} />+
            </h3>
            <p className="text-lg mt-2">Years of Combined Experience</p>
          </div>
          <div className="bg-brand-sand p-8 rounded-lg shadow-md">
            <h3 className="text-5xl font-serif font-bold text-brand-gold">
              <Counter from={0} to={500} />+
            </h3>
            <p className="text-lg mt-2">Cases Won</p>
          </div>
          <div className="bg-brand-sand p-8 rounded-lg shadow-md">
            <h3 className="text-5xl font-serif font-bold text-brand-gold">
              <Counter from={0} to={98} />%
            </h3>
            <p className="text-lg mt-2">Client Satisfaction Rate</p>
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              style={{
                filter: isInView ? 'none' : 'blur(5px)',
                opacity: isInView ? 1 : 0,
                transition: `all 1s ease-in-out ${index * 0.2}s`
              }}
              className="bg-white/50 backdrop-blur-md p-8 rounded-lg shadow-lg border border-brand-gold/20"
            >
              <p className="text-lg italic mb-6">"{testimonial.quote}"</p>
              <p className="text-right font-bold">- {testimonial.author}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
