import React, { useState } from 'react';
import { ShoppingBag, MapPin, Menu, X, MessageCircle } from 'lucide-react';
import { CAFE_META } from '../data/beverages';

interface NavbarProps {
  cartCount: number;
  tableNumber: string | null;
  onOpenCart: () => void;
  scrolled: boolean;
}

const NAV_LINKS = [
  { href: '#home', label: 'Shakes & Coffee' },
  { href: '#menu', label: 'Full Menu' },
  { href: '#vibes', label: 'Book Table' },
  { href: '#story', label: 'Our Vibe' },
  { href: '#stores', label: 'Jaipur Outlets' },
];

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  tableNumber,
  onOpenCart,
  scrolled,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? 'bg-black/75 backdrop-blur-xl border-b border-white/10 py-3'
          : 'bg-gradient-to-b from-black/50 to-transparent py-4'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Brand Emblem */}
        <a
          href="#home"
          className="flex items-center gap-3 group focus:outline-none"
        >
          <span className="w-9 h-9 rounded-full border border-amber-300/60 bg-black/55 backdrop-blur-md flex items-center justify-center group-hover:scale-105 transition-transform">
            <span className="font-condensed text-amber-300 text-sm tracking-wider">
              CC
            </span>
          </span>
          <div className="leading-none">
            <span className="block font-condensed tracking-[0.18em] text-xl sm:text-2xl text-white">
              {CAFE_META.brandName}
            </span>
            <span className="inline-flex items-center gap-1 text-[9px] font-bold tracking-[0.2em] text-amber-200/80 uppercase">
              <MapPin className="w-2.5 h-2.5" />
              {tableNumber ? `TABLE #${tableNumber} · PRATAP NAGAR` : CAFE_META.locationTag}
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-xs sm:text-[13px] font-medium tracking-wide text-white/80">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Cart & Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCart}
            className="relative flex items-center gap-2 rounded-full bg-white/12 hover:bg-white/22 border border-white/25 backdrop-blur-md px-3.5 sm:px-4 py-2 text-xs font-semibold tracking-wider uppercase text-white transition-all cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Order Bag</span>
            <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-amber-300 text-black text-[11px] font-bold">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden w-9 h-9 rounded-full bg-white/12 hover:bg-white/20 border border-white/25 flex items-center justify-center text-white cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden px-5 pt-4 pb-5 border-t border-white/10 mt-3 space-y-2 bg-black/85 backdrop-blur-2xl">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 rounded-xl text-sm font-semibold text-white/90 hover:bg-white/10 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`https://wa.me/${CAFE_META.whatsappNumber}?text=${encodeURIComponent(
              'Hi Cheesy Crazy Cafe (Pratap Nagar, Jaipur)! I have a quick inquiry.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 text-black font-bold text-xs tracking-wider uppercase py-3"
          >
            <MessageCircle className="w-4 h-4" />
            Chat on WhatsApp
          </a>
        </div>
      )}
    </header>
  );
};
