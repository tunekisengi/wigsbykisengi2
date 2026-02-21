'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function FAQPage() {
  const [openId, setOpenId] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Are your wigs made of real human hair?',
      answer:
        'Yes, all our premium wigs are made from 100% human hair. We carefully source and select the finest quality hair to ensure durability and natural appearance.',
    },
    {
      question: 'What is the difference between lace and glueless wigs?',
      answer:
        'Lace wigs require adhesive to attach to the scalp and provide a more realistic hairline. Glueless wigs feature adjustable straps and are easier to apply and remove, perfect for those who want convenience without commitment.',
    },
    {
      question: 'How long do your wigs last?',
      answer:
        'With proper care and maintenance, our wigs can last 1-3 years. Regular conditioning, gentle handling, and proper storage will extend the lifespan of your wig significantly.',
    },
    {
      question: 'Can I style and cut my wig?',
      answer:
        'Yes! Since our wigs are made from real human hair, you can cut, dye, and style them just like natural hair. We recommend consulting with a professional stylist experienced with wigs.',
    },
    {
      question: 'What is your return policy?',
      answer:
        'We offer a 30-day satisfaction guarantee on all products. If you\'re not completely satisfied, you can return your wig for a full refund or exchange. Returns are free within the continental US.',
    },
    {
      question: 'How do I care for my wig?',
      answer:
        'Store your wig on a wig stand when not in use. Wash with cool water and wig-specific shampoo every 20-30 wears. Use deep conditioning treatments regularly, and avoid excessive heat styling.',
    },
    {
      question: 'Do you offer wigs in different sizes?',
      answer:
        'Yes, our wigs come in small, medium, and large sizes. All our wigs feature adjustable straps to ensure a perfect fit. We recommend measuring your head size before ordering.',
    },
    {
      question: 'How quickly do you ship orders?',
      answer:
        'Most orders ship within 1-2 business days. Standard shipping takes 5-7 business days, while expedited shipping is available for faster delivery. You\'ll receive tracking information with your order.',
    },
  ];

  return (
    <div className="min-h-screen bg-cream pt-24">
      <div className="container-wide max-w-3xl mb-20">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="heading-primary mb-4">Frequently Asked Questions</h1>
          <p className="text-gray-600">
            Find answers to common questions about our wigs and services.
          </p>
        </motion.div>

        <motion.div
          className="space-y-4"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.1 }}
        >
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden"
            >
              <button
                onClick={() => setOpenId(openId === idx ? null : idx)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <h3 className="font-serif text-lg font-bold text-dark-gray pr-4">{faq.question}</h3>
                <motion.svg
                  className="w-5 h-5 text-rose-gold flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  animate={{ rotate: openId === idx ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  />
                </motion.svg>
              </button>

              <motion.div
                initial={false}
                animate={{
                  height: openId === idx ? 'auto' : 0,
                  opacity: openId === idx ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-6 py-4 bg-gray-50 text-gray-700 leading-relaxed">
                  {faq.answer}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="mt-20 bg-white rounded-lg p-8 shadow-lg text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h2 className="heading-secondary mb-4">Still Have Questions?</h2>
          <p className="text-gray-600 mb-6">
            Our customer support team is here to help. Don't hesitate to reach out!
          </p>
          <a href="/contact" className="btn-primary inline-block">
            Contact Us
          </a>
        </motion.div>
      </div>
    </div>
  );
}
