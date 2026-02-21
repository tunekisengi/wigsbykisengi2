'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useCartStore } from '@/store/cartStore';

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice());

  const subtotal = getTotalPrice;
  const shipping = items.length > 0 ? 10 : 0;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-cream pt-24 flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="heading-secondary mb-4">Your Cart is Empty</h1>
          <p className="text-gray-600 mb-8">Add some premium wigs to get started with your perfect look.</p>
          <Link href="/products" className="btn-primary inline-block">
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream pt-24">
      <div className="container-wide mb-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="heading-primary mb-4">Shopping Cart</h1>
          <p className="text-gray-600">You have {items.length} item{items.length !== 1 ? 's' : ''} in your cart</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <motion.div
              initial="hidden"
              animate="visible"
              transition={{ staggerChildren: 0.1 }}
            >
              {items.map((item, idx) => (
                <motion.div
                  key={idx}
                  className="bg-white rounded-lg p-6 flex gap-6 shadow-sm hover:shadow-md transition-shadow"
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
                  }}
                >
                  {/* Product Image */}
                  <div className="relative w-24 h-24 rounded overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1">
                    <h3 className="font-serif text-lg font-bold mb-2">{item.name}</h3>
                    <div className="text-sm text-gray-600 space-y-1 mb-4">
                      {item.color && <p>Color: {item.color}</p>}
                      {item.length && <p>Length: {item.length}</p>}
                    </div>
                    <span className="text-rose-gold font-semibold">${item.price.toFixed(2)}</span>
                  </div>

                  {/* Quantity & Remove */}
                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-gray-400 hover:text-red-600 text-sm font-semibold transition-colors"
                    >
                      ✕ Remove
                    </button>
                    <div className="flex items-center border-2 border-gray-200 rounded">
                      <button
                        onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        className="px-2 py-1 hover:bg-gray-100"
                      >
                        −
                      </button>
                      <span className="px-3 py-1 font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-2 py-1 hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Continue Shopping */}
            <motion.div
              className="pt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Link href="/products" className="text-rose-gold hover:text-dark-gray font-semibold transition-colors">
                ← Continue Shopping
              </Link>
            </motion.div>
          </div>

          {/* Summary */}
          <motion.div
            className="bg-white rounded-lg p-8 shadow-lg h-fit sticky top-32"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="heading-tertiary mb-6">Order Summary</h2>

            <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-semibold">${shipping.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-between mb-8">
              <span className="font-serif text-xl font-bold">Total</span>
              <span className="font-serif text-2xl font-bold text-rose-gold">${total.toFixed(2)}</span>
            </div>

            <Link href="/checkout" className="btn-primary w-full block text-center mb-4">
              Proceed to Checkout
            </Link>

            <button className="w-full px-6 py-3 border-2 border-dark-gray text-dark-gray font-semibold rounded hover:bg-dark-gray hover:text-cream transition-colors">
              Continue Shopping
            </button>

            {/* Benefits */}
            <div className="mt-8 pt-8 border-t border-gray-200 space-y-3 text-sm text-gray-600">
              <p className="flex gap-2">
                <span>✓</span>
                <span>30-day satisfaction guarantee</span>
              </p>
              <p className="flex gap-2">
                <span>✓</span>
                <span>Free returns on all orders</span>
              </p>
              <p className="flex gap-2">
                <span>✓</span>
                <span>Secure checkout</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
