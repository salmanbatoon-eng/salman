'use client';

import { motion } from 'framer-motion';

const ContactPage = () => {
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
            Get in Touch
          </h1>
          <p className="text-xl mt-4 max-w-2xl mx-auto">
            We're here to help. Reach out to us for a confidential consultation.
          </p>
        </div>
      </motion.section>

      {/* Contact Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-serif font-bold text-brand-dark-brown mb-6">Send Us a Message</h2>
              <form>
                <div className="mb-4">
                  <label htmlFor="name" className="block text-lg mb-2">Name</label>
                  <input type="text" id="name" name="name" className="w-full p-3 rounded-md bg-white/50 border border-brand-light-brown focus:ring-2 focus:ring-brand-gold focus:outline-none transition-shadow" />
                </div>
                <div className="mb-4">
                  <label htmlFor="email" className="block text-lg mb-2">Email</label>
                  <input type="email" id="email" name="email" className="w-full p-3 rounded-md bg-white/50 border border-brand-light-brown focus:ring-2 focus:ring-brand-gold focus:outline-none transition-shadow" />
                </div>
                <div className="mb-4">
                  <label htmlFor="message" className="block text-lg mb-2">Message</label>
                  <textarea id="message" name="message" rows={5} className="w-full p-3 rounded-md bg-white/50 border border-brand-light-brown focus:ring-2 focus:ring-brand-gold focus:outline-none transition-shadow"></textarea>
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-brand-gold text-brand-dark-brown font-bold py-3 px-8 rounded-full"
                >
                  Submit
                </motion.button>
              </form>
            </motion.div>

            {/* Contact Details */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-serif font-bold text-brand-dark-brown mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-brand-gold">Address</h3>
                  <p>1234 King Fahd Road, Riyadh, Saudi Arabia</p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-brand-gold">Phone</h3>
                  <p>+966 11 123 4567</p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-brand-gold">Email</h3>
                  <p>contact@alyami.online</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
