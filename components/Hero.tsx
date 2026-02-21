'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const heroVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-dark-gray">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1600&q=80")',
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-gray/60 via-dark-gray/50 to-dark-gray/70" />

      {/* Content */}
      <motion.div
        className="relative h-full flex items-center justify-center"
        variants={heroVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="container-wide text-center text-cream max-w-3xl">
          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="section-subtitle text-coral mb-8 block"
          >
            SPRING COLLECTION 2026
          </motion.p>

          {/* Main Headline */}
          <motion.h1 variants={itemVariants} className="heading-primary mb-6">
            UNVEIL YOUR
          </motion.h1>

          {/* Secondary Headline (Italic) */}
          <motion.h2
            variants={itemVariants}
            className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold italic mb-12"
          >
            FLAWLESS CROWN
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl font-sans text-gray-200 mb-10 leading-relaxed"
          >
            Experience the ultimate blend of comfort and style with our premium glueless HD lace wigs.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Link
              href="/products"
              className="btn-primary flex items-center gap-2"
            >
              SHOP NOW
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>

            <Link
              href="/products?collection=lace"
              className="btn-secondary"
            >
              LACE COLLECTION
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <svg
          className="w-6 h-6 text-cream"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </motion.div>
    </section>
  );
}
