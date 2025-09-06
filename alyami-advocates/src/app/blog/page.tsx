'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const blogPosts = [
  {
    title: '5 Key Considerations When Starting a Business in Saudi Arabia',
    excerpt: 'Starting a new venture is exciting, but navigating the legal landscape is crucial. Here are 5 key things you need to consider...',
    date: 'October 26, 2023',
    slug: '/blog/starting-a-business',
  },
  {
    title: 'Understanding the New Saudi Labor Laws',
    excerpt: 'Recent changes to the labor laws have significant implications for employers and employees. We break down what you need to know.',
    date: 'September 15, 2023',
    slug: '/blog/saudi-labor-laws',
  },
  {
    title: 'The Importance of Intellectual Property Protection',
    excerpt: "In today's competitive market, protecting your IP is more important than ever. Learn how to safeguard your most valuable assets.",
    date: 'August 02, 2023',
    slug: '/blog/ip-protection',
  },
];

const BlogPage = () => {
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
            Legal Insights & Analysis
          </h1>
          <p className="text-xl mt-4 max-w-2xl mx-auto">
            Sharing our knowledge to empower our clients and community.
          </p>
        </div>
      </motion.section>

      {/* Blog List */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-brand-sand rounded-lg shadow-md overflow-hidden flex flex-col"
              >
                <div className="p-8 flex-grow">
                  <p className="text-sm text-gray-600 mb-2">{post.date}</p>
                  <h2 className="text-2xl font-serif font-bold text-brand-dark-brown mb-4">{post.title}</h2>
                  <p className="mb-6">{post.excerpt}</p>
                </div>
                <div className="p-8 bg-white/20">
                  <Link href={post.slug} className="font-bold text-brand-gold hover:underline">
                    Read More &rarr;
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;
