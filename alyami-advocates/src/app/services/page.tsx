'use client';

import { motion } from 'framer-motion';

const services = [
  { title: 'Corporate & Commercial Law', description: 'Protecting your business interests from formation to mergers.' },
  { title: 'Real Estate & Property Law', description: 'Securing your property rights with expert guidance.' },
  { title: 'Intellectual Property', description: 'Safeguarding your innovations and creative assets.' },
  { title: 'Litigation & Dispute Resolution', description: 'Championing your case with formidable courtroom presence.' },
  { title: 'Family Law & Inheritance', description: 'Navigating sensitive family matters with compassion and discretion.' },
  { title: 'Labor & Employment Law', description: 'Upholding your rights in the workplace.' },
  { title: 'Criminal Law', description: 'Defending your freedom with a robust legal strategy.' },
  { title: 'International Law', description: 'Bridging legal systems for your global business needs.' },
];

const ServicesPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <div className="bg-brand-beige">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="py-24 text-center bg-brand-sand"
      >
        <div className="container mx-auto px-6">
          <h1 className="text-5xl font-serif font-bold text-brand-dark-brown">
            Our Areas of Expertise
          </h1>
          <p className="text-xl mt-4 max-w-2xl mx-auto">
            Comprehensive legal solutions tailored to your specific needs.
          </p>
        </div>
      </motion.section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white/30 backdrop-blur-lg rounded-lg shadow-lg p-8 border border-brand-gold/20 text-center"
              >
                <h2 className="text-2xl font-serif font-bold text-brand-dark-brown mb-4">{service.title}</h2>
                <p>{service.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
