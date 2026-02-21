'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-dark-gray text-cream mt-20">
      <div className="container-wide py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4">WigsbyKisengi</h3>
            <p className="text-sm text-gray-400">Premium luxury wigs for every occasion. Experience comfort and style like never before.</p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-sans font-semibold uppercase tracking-wider mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products" className="hover:text-rose-gold transition-colors">All Products</Link></li>
              <li><Link href="/products?collection=lace" className="hover:text-rose-gold transition-colors">Lace Collection</Link></li>
              <li><Link href="/products?collection=hd" className="hover:text-rose-gold transition-colors">HD Wigs</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-sans font-semibold uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-rose-gold transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-rose-gold transition-colors">Contact</Link></li>
              <li><Link href="/faq" className="hover:text-rose-gold transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-sans font-semibold uppercase tracking-wider mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacy" className="hover:text-rose-gold transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-rose-gold transition-colors">Terms of Service</Link></li>
              <li><Link href="/shipping" className="hover:text-rose-gold transition-colors">Shipping Info</Link></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          <p className="text-center text-sm text-gray-400">
            © 2026 WigsbyKisengi. All rights reserved. | Luxury Premium Wigs
          </p>
        </div>
      </div>
    </footer>
  );
}
