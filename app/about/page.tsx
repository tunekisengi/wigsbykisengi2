'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-cream pt-24">
      {/* Hero Section */}
      <section className="relative h-96 w-full overflow-hidden bg-dark-gray mb-20">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1599643478520-3e99eb3d50f5?w=1600&q=80")',
          }}
        />
        <motion.div
          className="relative h-full flex items-center justify-center text-center text-cream"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="container-wide">
            <h1 className="heading-primary mb-4">About Crown & Mane</h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto">
              Luxury wigs crafted for those who demand excellence
            </p>
          </div>
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-cream">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="heading-secondary mb-6">Our Story</h2>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                Founded in 2020, WigsbyKisengi emerged from a passion for quality hair solutions and a commitment to
                empowering self-expression through premium wigs.
              </p>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                Our founder believed that everyone deserves access to luxury, confidence-boosting hairpieces without
                compromise. Today, we've grown into a trusted brand serving thousands of customers worldwide.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Every wig in our collection is handpicked and crafted with meticulous attention to detail, ensuring
                that each customer receives nothing but the best.
              </p>
            </motion.div>

            <motion.div
              className="relative h-96 rounded-lg overflow-hidden"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage:
                    'url("https://images.unsplash.com/photo-1605141371857-d0bfb5b3e5f0?w=600&q=80")',
                }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-dark-gray text-cream">
        <div className="container-wide">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-secondary mb-4">Our Values</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              We're guided by four core principles that drive everything we do
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            initial="hidden"
            whileInView="visible"
            transition={{ staggerChildren: 0.15 }}
            viewport={{ once: true }}
          >
            {[
              {
                title: 'Quality First',
                description: 'We never compromise on quality. Every wig is made with premium human hair and advanced lace technology.',
              },
              {
                title: 'Customer Confidence',
                description: 'Your satisfaction is our priority. We stand behind every product with a 30-day guarantee.',
              },
              {
                title: 'Sustainable Luxury',
                description: 'We source responsibly and package sustainably, because luxury shouldn\'t harm the planet.',
              },
              {
                title: 'Community',
                description: 'We celebrate self-expression and support our customers\' journey to feeling their best.',
              },
            ].map((value, idx) => (
              <motion.div
                key={idx}
                className="p-8 bg-dark-gray/50 rounded-lg border border-gray-700"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }}
              >
                <h3 className="heading-tertiary mb-3">{value.title}</h3>
                <p className="text-gray-300">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-cream">
        <div className="container-wide">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-secondary mb-4">Meet Our Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Dedicated professionals passionate about luxury and quality
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            transition={{ staggerChildren: 0.1 }}
            viewport={{ once: true }}
          >
            {[
              { name: 'Schola Kisengi', role: 'Founder', image: '👑' },
              { name: 'Terry Kisengi', role: 'Head of Quality', image: '✨' },
              { name: 'Marion Kisengi', role: 'Customer Success', image: '💎' },
            ].map((member, idx) => (
              <motion.div
                key={idx}
                className="text-center"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }}
              >
                <div className="text-6xl mb-4">{member.image}</div>
                <h3 className="heading-tertiary">{member.name}</h3>
                <p className="text-rose-gold font-semibold">{member.role}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark-gray text-cream">
        <motion.div
          className="container-wide text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="heading-secondary mb-4">Ready to Experience Luxury?</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Discover our latest Spring 2026 collection and find the perfect wig to complete your look.
          </p>
          <Link href="/products" className="btn-primary inline-block">
            Shop Now
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
