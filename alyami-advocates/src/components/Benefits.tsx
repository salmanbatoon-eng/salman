'use client';

import { motion } from 'framer-motion';

const benefits = [
  {
    title: 'Client-Centric Strategy',
    description: 'Your goals are our priority. We tailor our legal approach to fit your unique situation.',
  },
  {
    title: 'Unwavering Advocacy',
    description: 'We are relentless in our pursuit of justice for you, both in and out of the courtroom.',
  },
  {
    title: 'Transparent Communication',
    description: 'You will be kept informed at every stage of your case, with clear and honest advice.',
  },
  {
    title: 'Proven Track Record',
    description: 'Our history of success speaks for itself. We have a legacy of achieving favorable outcomes.',
  },
];

const Benefits = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section className="bg-brand-sand py-24">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-serif font-bold text-center text-brand-dark-brown mb-12">
          Why Choose ALI ALYAMI?
        </h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
              className="bg-brand-beige p-8 rounded-lg shadow-md"
            >
              <h3 className="text-2xl font-serif font-bold text-brand-dark-brown mb-4">{benefit.title}</h3>
              <p>{benefit.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Benefits;
