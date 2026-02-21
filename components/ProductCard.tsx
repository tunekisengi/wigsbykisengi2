'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  collection: string;
}

export default function ProductCard({ id, name, price, image, collection }: ProductCardProps) {
  return (
    <motion.div
      className="card overflow-hidden group"
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <Link href={`/products/${id}`}>
        <div className="relative h-80 overflow-hidden bg-gray-100">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-6">
          <p className="text-xs uppercase tracking-widest text-rose-gold font-semibold mb-2">
            {collection}
          </p>
          <h3 className="heading-tertiary mb-3 line-clamp-2">{name}</h3>
          <div className="flex items-center justify-between">
            <span className="font-serif text-2xl font-bold text-dark-gray">
              ${price.toFixed(2)}
            </span>
            <svg
              className="w-5 h-5 text-dark-gray group-hover:translate-x-2 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
