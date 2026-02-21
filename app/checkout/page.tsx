'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useCartStore } from '@/store/cartStore';
import { toast } from 'sonner';

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const total = useCartStore((state) => state.getTotalPrice());
  const shipping = items.length > 0 ? 10 : 0;
  const grandTotal = total + shipping;

  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
  });

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-cream pt-24 flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="heading-secondary mb-4">No Items to Checkout</h1>
          <Link href="/products" className="btn-primary inline-block">
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    } else {
      handleCompleteOrder();
    }
  };

  const handleCompleteOrder = async () => {
    setIsProcessing(true);
    setTimeout(() => {
      toast.success('Order placed successfully!');
      useCartStore.getState().clearCart();
      setIsProcessing(false);
      setStep(4);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-cream pt-24">
      <div className="container-wide mb-16">
        {/* Progress Steps */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-between mb-8">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                    step >= s
                      ? 'bg-dark-gray text-cream'
                      : 'bg-gray-300 text-gray-600'
                  }`}
                >
                  {s}
                </div>
                {s < 3 && (
                  <div
                    className={`flex-1 h-1 mx-2 transition-all ${
                      step > s ? 'bg-dark-gray' : 'bg-gray-300'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm">
            <span className={step >= 1 ? 'font-bold' : 'text-gray-600'}>Shipping</span>
            <span className={step >= 2 ? 'font-bold' : 'text-gray-600'}>Billing</span>
            <span className={step >= 3 ? 'font-bold' : 'text-gray-600'}>Review</span>
          </div>
        </motion.div>

        {step === 4 ? (
          // Success Screen
          <motion.div
            className="text-center py-20"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-6xl mb-4">✓</div>
            <h1 className="heading-secondary mb-4">Order Confirmed!</h1>
            <p className="text-gray-600 mb-8">
              Thank you for your purchase. Your order has been placed successfully.
            </p>
            <p className="text-gray-600 mb-12">
              A confirmation email has been sent to {formData.email}
            </p>
            <Link href="/products" className="btn-primary inline-block">
              Continue Shopping
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2">
              <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-lg p-8 shadow-lg"
              >
                {/* Step 1: Shipping */}
                {step === 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <h2 className="heading-tertiary mb-6">Shipping Address</h2>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <input
                          type="text"
                          name="firstName"
                          placeholder="First Name"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          required
                          className="px-4 py-3 border-2 border-gray-300 rounded focus:border-dark-gray focus:outline-none"
                        />
                        <input
                          type="text"
                          name="lastName"
                          placeholder="Last Name"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          required
                          className="px-4 py-3 border-2 border-gray-300 rounded focus:border-dark-gray focus:outline-none"
                        />
                      </div>
                      <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:border-dark-gray focus:outline-none"
                      />
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:border-dark-gray focus:outline-none"
                      />
                      <input
                        type="text"
                        name="address"
                        placeholder="Street Address"
                        value={formData.address}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:border-dark-gray focus:outline-none"
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <input
                          type="text"
                          name="city"
                          placeholder="City"
                          value={formData.city}
                          onChange={handleInputChange}
                          required
                          className="px-4 py-3 border-2 border-gray-300 rounded focus:border-dark-gray focus:outline-none"
                        />
                        <input
                          type="text"
                          name="state"
                          placeholder="State"
                          value={formData.state}
                          onChange={handleInputChange}
                          required
                          className="px-4 py-3 border-2 border-gray-300 rounded focus:border-dark-gray focus:outline-none"
                        />
                      </div>
                      <input
                        type="text"
                        name="zipCode"
                        placeholder="ZIP Code"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:border-dark-gray focus:outline-none"
                      />
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Billing */}
                {step === 2 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <h2 className="heading-tertiary mb-6">Payment Information</h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold mb-2">Card Number</label>
                        <input
                          type="text"
                          name="cardNumber"
                          placeholder="0000 0000 0000 0000"
                          value={formData.cardNumber}
                          onChange={handleInputChange}
                          required
                          maxLength={19}
                          className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:border-dark-gray focus:outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold mb-2">Expiry Date</label>
                          <input
                            type="text"
                            name="expiry"
                            placeholder="MM/YY"
                            value={formData.expiry}
                            onChange={handleInputChange}
                            required
                            maxLength={5}
                            className="px-4 py-3 border-2 border-gray-300 rounded focus:border-dark-gray focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold mb-2">CVC</label>
                          <input
                            type="text"
                            name="cvc"
                            placeholder="123"
                            value={formData.cvc}
                            onChange={handleInputChange}
                            required
                            maxLength={3}
                            className="px-4 py-3 border-2 border-gray-300 rounded focus:border-dark-gray focus:outline-none"
                          />
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-4">
                        This is a demo payment form. No real payment will be processed.
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Review */}
                {step === 3 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <h2 className="heading-tertiary mb-6">Order Review</h2>
                    <div className="space-y-4 pb-6 border-b border-gray-200">
                      <div>
                        <h3 className="font-semibold mb-2">Shipping Address</h3>
                        <p className="text-gray-600 text-sm">
                          {formData.firstName} {formData.lastName}<br />
                          {formData.address}<br />
                          {formData.city}, {formData.state} {formData.zipCode}<br />
                          {formData.email}<br />
                          {formData.phone}
                        </p>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">Payment Method</h3>
                        <p className="text-gray-600 text-sm">
                          Card ending in {formData.cardNumber.slice(-4)}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Navigation Buttons */}
                <div className="flex gap-4 mt-8">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={() => setStep(step - 1)}
                      className="flex-1 px-6 py-3 border-2 border-dark-gray text-dark-gray font-semibold rounded hover:bg-dark-gray hover:text-cream transition-colors"
                    >
                      Back
                    </button>
                  )}
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={isProcessing}
                    className="flex-1 btn-primary disabled:opacity-50"
                  >
                    {isProcessing
                      ? 'Processing...'
                      : step === 3
                      ? 'Place Order'
                      : 'Continue'}
                  </motion.button>
                </div>
              </motion.form>
            </div>

            {/* Order Summary Sidebar */}
            <motion.div
              className="bg-white rounded-lg p-8 shadow-lg h-fit sticky top-32"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="heading-tertiary mb-6">Order Summary</h3>

              <div className="space-y-4 pb-6 border-b border-gray-200 max-h-64 overflow-y-auto">
                {items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      {item.name} <span className="text-gray-400">x{item.quantity}</span>
                    </span>
                    <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 mb-6 py-6 border-b border-gray-200">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-semibold">${shipping.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between mb-6">
                <span className="font-serif text-xl font-bold">Total</span>
                <span className="font-serif text-2xl font-bold text-rose-gold">
                  ${grandTotal.toFixed(2)}
                </span>
              </div>

              <div className="text-xs text-gray-500 space-y-2">
                <p>✓ Secure checkout</p>
                <p>✓ 30-day guarantee</p>
                <p>✓ Free returns</p>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
