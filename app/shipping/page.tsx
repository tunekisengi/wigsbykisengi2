'use client';

import { motion } from 'framer-motion';

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-cream pt-24">
      <div className="container-wide max-w-3xl mb-20">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="heading-primary mb-4">Shipping Information</h1>
          <p className="text-gray-600">Learn about our shipping options and policies</p>
        </motion.div>

        <motion.div
          className="bg-white rounded-lg p-8 shadow-lg space-y-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <section>
            <h2 className="heading-secondary mb-4">Shipping Options</h2>
            <div className="space-y-4">
              <div className="flex gap-4 p-4 bg-gray-50 rounded">
                <div className="text-3xl">📦</div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Standard Shipping</h3>
                  <p className="text-gray-600">5-7 business days • $10</p>
                </div>
              </div>
              <div className="flex gap-4 p-4 bg-gray-50 rounded">
                <div className="text-3xl">🚀</div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Expedited Shipping</h3>
                  <p className="text-gray-600">2-3 business days • $25</p>
                </div>
              </div>
              <div className="flex gap-4 p-4 bg-gray-50 rounded">
                <div className="text-3xl">✈️</div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Express Shipping</h3>
                  <p className="text-gray-600">Overnight • $50</p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="heading-secondary mb-4">Processing Time</h2>
            <p className="text-gray-700 leading-relaxed">
              All orders are processed within 1-2 business days. Processing time is separate from shipping time. During
              peak seasons, processing may take up to 3 business days. You'll receive a tracking number via email once
              your order ships.
            </p>
          </section>

          <section>
            <h2 className="heading-secondary mb-4">International Shipping</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We currently ship to select countries outside the United States. International orders typically arrive
              within 7-14 business days from the shipping date. International customers are responsible for customs fees
              and duties.
            </p>
            <p className="text-gray-700 leading-relaxed">
              For international orders, please contact our customer service team at info@crownandmane.com for a custom
              shipping quote.
            </p>
          </section>

          <section>
            <h2 className="heading-secondary mb-4">Order Tracking</h2>
            <p className="text-gray-700 leading-relaxed">
              Once your order ships, you'll receive a tracking number via email. You can visit the courier's website and
              enter your tracking number to monitor your package in real-time.
            </p>
          </section>

          <section>
            <h2 className="heading-secondary mb-4">Lost or Damaged Packages</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              If your package arrives damaged or doesn't arrive at all, please contact us immediately with your order
              number and photos of the damage (if applicable).
            </p>
            <p className="text-gray-700 leading-relaxed">
              We will either send a replacement or issue a full refund, depending on your preference. Claims must be
              filed within 30 days of the original order date.
            </p>
          </section>

          <section>
            <h2 className="heading-secondary mb-4">Returns & Exchanges</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We offer a 30-day satisfaction guarantee. If you need to return or exchange an item, we'll provide you
              with a prepaid shipping label at no cost.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Simply contact our customer service team to initiate a return. Once we receive your item, we'll process
              your refund or exchange within 5-7 business days.
            </p>
          </section>

          <section>
            <h2 className="heading-secondary mb-4">Holiday Shipping</h2>
            <p className="text-gray-700 leading-relaxed">
              During holiday periods, we may have extended processing times. Please place your orders early to ensure
              delivery before the holidays. We'll send notifications about holiday shipping deadlines during peak seasons.
            </p>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
