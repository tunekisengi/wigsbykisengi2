'use client';

import Hero from '@/components/Hero';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Home() {
  const featuredProducts = products.slice(0, 6);

  return (
    <div>
      <Hero />

      {/* Featured Products Section */}
      <section className="py-24 bg-cream">
        <div className="container-wide">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="section-subtitle text-rose-gold mb-4">CURATED SELECTION</p>
            <h2 className="heading-secondary mb-4">Featured Collections</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our latest Spring 2026 collection featuring premium HD lace wigs with undetectable hairlines
              and luxurious finishes.
            </p>
          </motion.div>

          {/* Product Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            transition={{ staggerChildren: 0.1 }}
            viewport={{ once: true }}
          >
            {featuredProducts.map((product) => (
              <motion.div
                key={product.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }}
              >
                <ProductCard
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  image={product.image}
                  collection={product.collection}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* View All Products */}
          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <Link href="/products" className="btn-primary inline-block">
              VIEW ALL PRODUCTS
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-dark-gray text-cream">
        <div className="container-wide">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="section-subtitle text-rose-gold mb-4">WHY CHOOSE US</p>
            <h2 className="heading-secondary">Luxury Crafted for You</h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-12"
            initial="hidden"
            whileInView="visible"
            transition={{ staggerChildren: 0.15 }}
            viewport={{ once: true }}
          >
            {[
              {
                title: 'Premium Quality',
                description: 'Hand-crafted with 100% human hair and advanced lace technology.',
                icon: '✨',
              },
              {
                title: 'Undetectable Hairline',
                description: 'HD lace and transparent craftsmanship for seamless natural appearance.',
                icon: '👑',
              },
              {
                title: 'Perfect Fit Guarantee',
                description: 'Glueless or lace options with adjustable sizing for comfort.',
                icon: '💎',
              },
            ].map((benefit, idx) => (
              <motion.div
                key={idx}
                className="text-center"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }}
              >
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="heading-tertiary mb-3">{benefit.title}</h3>
                <p className="text-gray-300">{benefit.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-cream">
        <div className="container-wide max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-secondary mb-4">Stay Updated</h2>
            <p className="text-gray-600 mb-8">
              Subscribe to our newsletter for exclusive launches and special offers.
            </p>
            <form className="flex gap-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 border-2 border-dark-gray rounded-lg focus:outline-none focus:border-rose-gold transition-colors"
              />
              <button type="submit" className="btn-primary">
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
