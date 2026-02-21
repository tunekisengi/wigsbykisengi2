'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { products } from '@/data/products';
import { useCartStore } from '@/store/cartStore';
import { toast } from 'sonner';

interface ProductDetailPageProps {
  params: {
    id: string;
  };
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const product = products.find((p) => p.id === params.id);
  const [selectedColor, setSelectedColor] = useState<string>(product?.colors[0] || '');
  const [selectedLength, setSelectedLength] = useState<string>(product?.lengths[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  const addItem = useCartStore((state) => state.addItem);

  if (!product) {
    return (
      <div className="min-h-screen bg-cream pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="heading-secondary mb-4">Product Not Found</h1>
          <Link href="/products" className="btn-primary inline-block">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = async () => {
    setIsAdding(true);
    setTimeout(() => {
      addItem({
        id: `${product.id}-${selectedColor}-${selectedLength}`,
        name: product.name,
        price: product.price,
        image: product.image,
        color: selectedColor,
        length: selectedLength,
        quantity,
      });
      toast.success(`${product.name} added to cart!`);
      setIsAdding(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-cream pt-24">
      <div className="container-wide mb-12">
        {/* Breadcrumb */}
        <motion.div
          className="flex items-center gap-2 text-sm text-gray-600 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Link href="/" className="hover:text-dark-gray">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-dark-gray">Products</Link>
          <span>/</span>
          <span className="text-dark-gray">{product.name}</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <motion.div
            className="relative h-96 md:h-full rounded-lg overflow-hidden bg-gray-100"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            {/* Breadcrumb Info */}
            <p className="section-subtitle text-rose-gold mb-4">{product.collection}</p>

            {/* Title */}
            <h1 className="heading-secondary mb-4">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className={i < Math.floor(product.rating) ? 'text-yellow-500' : 'text-gray-300'}>
                    ★
                  </span>
                ))}
              </div>
              <span className="text-sm text-gray-600">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mb-8">
              <span className="font-serif text-5xl font-bold text-dark-gray">${product.price.toFixed(2)}</span>
            </div>

            {/* Description */}
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">{product.description}</p>

            {/* Color Selection */}
            <div className="mb-8">
              <label className="block text-sm font-semibold uppercase tracking-wider mb-4">Color: {selectedColor}</label>
              <div className="flex gap-3 flex-wrap">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 border-2 rounded transition-all ${
                      selectedColor === color
                        ? 'border-dark-gray bg-dark-gray text-cream'
                        : 'border-gray-300 hover:border-dark-gray'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Length Selection */}
            <div className="mb-8">
              <label className="block text-sm font-semibold uppercase tracking-wider mb-4">Length: {selectedLength}</label>
              <div className="flex gap-3 flex-wrap">
                {product.lengths.map((length) => (
                  <button
                    key={length}
                    onClick={() => setSelectedLength(length)}
                    className={`px-4 py-2 border-2 rounded transition-all ${
                      selectedLength === length
                        ? 'border-dark-gray bg-dark-gray text-cream'
                        : 'border-gray-300 hover:border-dark-gray'
                    }`}
                  >
                    {length}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex gap-4 mb-8">
              <div className="flex items-center border-2 border-dark-gray rounded">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 hover:bg-gray-100"
                >
                  −
                </button>
                <span className="px-6 py-2 font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 hover:bg-gray-100"
                >
                  +
                </button>
              </div>
              <motion.button
                onClick={handleAddToCart}
                disabled={isAdding}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 btn-primary disabled:opacity-50"
              >
                {isAdding ? 'Adding...' : 'ADD TO CART'}
              </motion.button>
            </div>

            {/* Stock Status */}
            <div className="pb-8 border-b border-gray-200">
              <p className={product.inStock ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'}>
                {product.inStock ? '✓ In Stock' : '✗ Out of Stock'}
              </p>
            </div>

            {/* Additional Info */}
            <div className="mt-8 space-y-4 text-sm text-gray-600">
              <p>✓ Premium human hair construction</p>
              <p>✓ Undetectable lace technology</p>
              <p>✓ Easy glueless installation</p>
              <p>✓ Adjustable wig cap for perfect fit</p>
              <p>✓ 30-day satisfaction guarantee</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Related Products */}
      <section className="py-16 bg-dark-gray text-cream">
        <div className="container-wide">
          <h3 className="heading-secondary mb-8">You May Also Like</h3>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            transition={{ staggerChildren: 0.1 }}
            viewport={{ once: true }}
          >
            {products
              .filter((p) => p.id !== product.id)
              .slice(0, 3)
              .map((related) => (
                <motion.div
                  key={related.id}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                  }}
                >
                  <Link href={`/products/${related.id}`} className="group">
                    <div className="relative h-64 rounded overflow-hidden mb-4 bg-gray-700">
                      <Image
                        src={related.image}
                        alt={related.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <p className="text-rose-gold text-xs uppercase tracking-widest font-semibold mb-2">
                      {related.collection}
                    </p>
                    <h4 className="font-serif text-lg font-bold mb-2 line-clamp-2">{related.name}</h4>
                    <span className="font-serif text-2xl font-bold">${related.price.toFixed(2)}</span>
                  </Link>
                </motion.div>
              ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
