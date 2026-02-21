'use client';

import { useState, useMemo, Suspense } from 'react';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { motion } from 'framer-motion';
import { useSearchParams } from 'next/navigation';

function ProductsPageContent() {
  const searchParams = useSearchParams();
  const collectionParam = searchParams.get('collection');
  
  const [selectedCollection, setSelectedCollection] = useState<string | null>(collectionParam);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [sortBy, setSortBy] = useState('featured');

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const collectionMatch =
        !selectedCollection || product.collection.toLowerCase().includes(selectedCollection.toLowerCase());
      const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];
      const colorMatch = !selectedColor || product.colors.includes(selectedColor);
      return collectionMatch && priceMatch && colorMatch;
    });
  }, [selectedCollection, priceRange, selectedColor]);

  // Sort products
  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts];
    switch (sortBy) {
      case 'price-low':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-high':
        return sorted.sort((a, b) => b.price - a.price);
      case 'rating':
        return sorted.sort((a, b) => b.rating - a.rating);
      default:
        return sorted;
    }
  }, [filteredProducts, sortBy]);

  const allColors = Array.from(new Set(products.flatMap((p) => p.colors)));
  const allCollections = Array.from(new Set(products.map((p) => p.collection)));

  return (
    <div className="min-h-screen bg-cream pt-24">
      <div className="container-wide">
        {/* Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="heading-primary mb-4">Our Collection</h1>
          <p className="text-gray-600">Discover our premium selection of HD lace wigs and glueless options.</p>
        </motion.div>

        {/* Filters and Products */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-16">
          {/* Sidebar Filters */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Collection Filter */}
            <div>
              <h3 className="font-serif text-lg font-bold mb-4">Collection</h3>
              <div className="space-y-3">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!selectedCollection}
                    onChange={() => setSelectedCollection(null)}
                    className="mr-3"
                  />
                  <span className="text-sm">All</span>
                </label>
                {allCollections.map((collection) => (
                  <label key={collection} className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedCollection === collection}
                      onChange={() => setSelectedCollection(collection)}
                      className="mr-3"
                    />
                    <span className="text-sm">{collection}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Color Filter */}
            <div>
              <h3 className="font-serif text-lg font-bold mb-4">Color</h3>
              <div className="space-y-3">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!selectedColor}
                    onChange={() => setSelectedColor(null)}
                    className="mr-3"
                  />
                  <span className="text-sm">All Colors</span>
                </label>
                {allColors.map((color) => (
                  <label key={color} className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedColor === color}
                      onChange={() => setSelectedColor(color)}
                      className="mr-3"
                    />
                    <span className="text-sm">{color}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div>
              <h3 className="font-serif text-lg font-bold mb-4">Price Range</h3>
              <div className="space-y-3">
                <label className="flex flex-col">
                  <span className="text-sm mb-2">Min: ${priceRange[0]}</span>
                  <input
                    type="range"
                    min="0"
                    max="500"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                    className="w-full"
                  />
                </label>
                <label className="flex flex-col">
                  <span className="text-sm mb-2">Max: ${priceRange[1]}</span>
                  <input
                    type="range"
                    min="0"
                    max="500"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full"
                  />
                </label>
              </div>
            </div>

            {/* Reset Filters */}
            <button
              onClick={() => {
                setSelectedCollection(null);
                setSelectedColor(null);
                setPriceRange([0, 500]);
              }}
              className="w-full px-4 py-2 border-2 border-dark-gray hover:bg-dark-gray hover:text-cream transition-colors rounded"
            >
              Reset Filters
            </button>
          </motion.div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {/* Sort Options */}
            <motion.div
              className="flex justify-between items-center mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <p className="text-sm text-gray-600">
                Showing {sortedProducts.length} product{sortedProducts.length !== 1 ? 's' : ''}
              </p>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border-2 border-dark-gray rounded focus:outline-none focus:border-rose-gold"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </motion.div>

            {/* Product Grid */}
            {sortedProducts.length > 0 ? (
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
                initial="hidden"
                animate="visible"
                transition={{ staggerChildren: 0.1 }}
              >
                {sortedProducts.map((product) => (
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
            ) : (
              <motion.div
                className="text-center py-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <p className="text-lg text-gray-600">No products found matching your filters.</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream flex items-center justify-center">Loading...</div>}>
      <ProductsPageContent />
    </Suspense>
  );
}
