'use client';

import { motion } from 'framer-motion';

const teamMembers = [
  { name: 'Ali Alyami', role: 'Founder & Senior Partner', image: '/images/team-1.jpg' },
  { name: 'Fatima Al-Rashid', role: 'Head of Corporate Law', image: '/images/team-2.jpg' },
  { name: 'Omar Al-Farsi', role: 'Lead Litigator', image: '/images/team-3.jpg' },
];

const AboutPage = () => {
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
            Pioneering Justice with Integrity and Passion
          </h1>
          <p className="text-xl mt-4 max-w-2xl mx-auto">
            Meet the firm dedicated to your success.
          </p>
        </div>
      </motion.section>

      {/* Mission & Vision */}
      <section className="py-24">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-serif font-bold text-brand-dark-brown mb-4">Our Mission</h2>
            <p className="text-lg">
              To provide exceptional legal representation with a client-first philosophy, ensuring clarity, and achieving justice for every client we serve.
            </p>
          </div>
          <div>
            <h2 className="text-4xl font-serif font-bold text-brand-dark-brown mb-4">Our Vision</h2>
            <p className="text-lg">
              To be the most trusted and respected law firm in the Kingdom, renowned for our legal expertise and our unwavering commitment to our clients and community.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-brand-sand">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-serif font-bold text-center text-brand-dark-brown mb-12">
            Meet Our Expert Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-brand-beige p-8 rounded-lg shadow-md"
              >
                <div className="w-32 h-32 rounded-full mx-auto mb-4 bg-brand-light-brown" style={{ backgroundImage: `url(${member.image})`, backgroundSize: 'cover' }}></div>
                <h3 className="text-2xl font-serif font-bold">{member.name}</h3>
                <p className="text-brand-gold">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-serif font-bold text-center text-brand-dark-brown mb-12">
            Why Partner With Us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="p-8">
              <h3 className="text-2xl font-serif font-bold mb-2">Dedicated Partnership</h3>
              <p>We see ourselves as more than just lawyers; we are your partners in navigating the legal landscape.</p>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-serif font-bold mb-2">Strategic Excellence</h3>
              <p>Our team brings a wealth of experience and strategic thinking to every case.</p>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-serif font-bold mb-2">Unwavering Integrity</h3>
              <p>Our reputation is built on a foundation of trust, transparency, and ethical practice.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
