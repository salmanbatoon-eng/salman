'use client';

import { motion } from 'framer-motion';

const caseStudies = [
  {
    client: 'A Multinational Corporation',
    problem: 'The client faced complex regulatory hurdles and contractual disputes during their market entry into Saudi Arabia.',
    solution: 'Our team provided comprehensive legal guidance, restructured their contracts, and negotiated with local authorities to ensure full compliance.',
    result: 'The client successfully launched their operations in the Kingdom, avoiding costly litigation and securing a strong market position.',
    testimonial: "ALI ALYAMI's expertise in local and international law was invaluable. They were instrumental in our successful expansion.",
    image: '/images/case-study-1.jpg',
  },
  {
    client: 'A Local Real Estate Developer',
    problem: 'A major zoning dispute threatened to derail a multi-million dollar construction project.',
    solution: 'We engaged in strategic litigation and negotiation with municipal bodies, presenting a compelling case that highlighted the project\'s benefits and legal compliance.',
    result: 'The dispute was resolved in our client\'s favor, allowing the project to proceed on schedule and saving the client from significant potential losses.',
    testimonial: "Their strategic approach to a complex dispute was flawless. We couldn't have succeeded without them.",
    image: '/images/case-study-2.jpg',
  },
];

const CaseStudiesPage = () => {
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
            Our Record of Success
          </h1>
          <p className="text-xl mt-4 max-w-2xl mx-auto">
            Real results for real clients. Explore our landmark cases.
          </p>
        </div>
      </motion.section>

      {/* Case Studies List */}
      <section className="py-24">
        <div className="container mx-auto px-6 space-y-20">
          {caseStudies.map((study, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className={`flex flex-col md:flex-row items-center gap-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              {/* Image */}
              <div className="md:w-1/2 overflow-hidden rounded-lg">
                <motion.div
                  whileInView={{ scale: 1.1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 1.5 }}
                  className="h-96 bg-cover bg-center"
                  style={{ backgroundImage: `url(${study.image})` }}
                />
              </div>

              {/* Content */}
              <div className="md:w-1/2">
                <h2 className="text-3xl font-serif font-bold text-brand-dark-brown mb-4">{study.client}</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-brand-gold">Problem</h3>
                    <p>{study.problem}</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-brand-gold">Solution</h3>
                    <p>{study.solution}</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-brand-gold">Result</h3>
                    <p>{study.result}</p>
                  </div>
                </div>
                <blockquote className="mt-6 border-l-4 border-brand-gold pl-4 italic">
                  "{study.testimonial}"
                </blockquote>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default CaseStudiesPage;
