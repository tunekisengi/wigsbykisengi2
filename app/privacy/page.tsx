'use client';

import { motion } from 'framer-motion';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-cream pt-24">
      <div className="container-wide max-w-3xl mb-20">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="heading-primary mb-4">Privacy Policy</h1>
          <p className="text-gray-600">Last updated: February 2026</p>
        </motion.div>

        <motion.div
          className="bg-white rounded-lg p-8 shadow-lg space-y-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <section>
            <h2 className="heading-secondary mb-4">Introduction</h2>
            <p className="text-gray-700 leading-relaxed">
              At WigsbyKisengi, we are committed to protecting your privacy. This Privacy Policy explains how we collect,
              use, disclose, and safeguard your information when you visit our website.
            </p>
          </section>

          <section>
            <h2 className="heading-secondary mb-4">Information We Collect</h2>
            <p className="text-gray-700 mb-3">We may collect information about you in a variety of ways, including:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Information you provide directly (name, email, address, phone)</li>
              <li>Information collected automatically (IP address, browser type, pages visited)</li>
              <li>Information from cookies and similar tracking technologies</li>
            </ul>
          </section>

          <section>
            <h2 className="heading-secondary mb-4">How We Use Your Information</h2>
            <p className="text-gray-700 mb-3">We use the information we collect to:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Process your orders and send related information</li>
              <li>Send you promotional emails and newsletters</li>
              <li>Improve our website and customer service</li>
              <li>Prevent fraudulent transactions</li>
            </ul>
          </section>

          <section>
            <h2 className="heading-secondary mb-4">Security</h2>
            <p className="text-gray-700 leading-relaxed">
              We use administrative, technical, and physical security measures to protect your personal information.
              However, no method of transmission over the Internet is 100% secure.
            </p>
          </section>

          <section>
            <h2 className="heading-secondary mb-4">Contact Us</h2>
            <p className="text-gray-700">
              If you have questions about this Privacy Policy, please contact us at privacy@crownandmane.com
            </p>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
