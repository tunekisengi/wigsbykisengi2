'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useCartStore } from '@/store/cartStore';
import CartIcon from './CartIcon';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const cartItems = useCartStore((state) => state.getTotalItems());

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-dark-gray/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container-wide flex items-center justify-between py-4">
        {/* Logo */}
        <Link href="/" className="font-serif text-2xl md:text-3xl font-bold text-cream hover:text-rose-gold transition-colors">
          WigsbyKisengi
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/products" className="text-cream hover:text-rose-gold transition-colors font-sans font-medium">
            Shop
          </Link>
          <Link href="/products?collection=lace" className="text-cream hover:text-rose-gold transition-colors font-sans font-medium">
            Lace Collection
          </Link>
          <Link href="/about" className="text-cream hover:text-rose-gold transition-colors font-sans font-medium">
            About
          </Link>
        </nav>

        {/* Cart Icon */}
        <CartIcon cartCount={cartItems} />
      </div>
    </header>
  );
}
