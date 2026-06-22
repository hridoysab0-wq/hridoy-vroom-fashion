/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Car, MapPin, Phone, Mail, Clock, Send, Facebook, Instagram, Youtube, HelpCircle } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setActiveView, setSelectedCategory } = useStore();
  const [newsEmail, setNewsEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsEmail.trim()) {
      setIsSubscribed(true);
      setNewsEmail('');
      setTimeout(() => setIsSubscribed(false), 4000);
    }
  };

  const handleNavClick = (view: 'home' | 'shop' | 'tracking' | 'profile') => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavCategoryClick = (category: string) => {
    setSelectedCategory(category);
    setActiveView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black border-t-2 border-[#D4AF37]/50 text-zinc-400 text-sm font-sans pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* 🏢 Brand Pillar */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-to-br from-black via-zinc-900 to-zinc-800 border border-[#D4AF37] p-1.5 rounded">
              <Car className="text-[#D4AF37]" size={20} />
            </div>
            <div>
              <h2 className="text-white font-extrabold text-base tracking-tight leading-none">
                HRIDOY <span className="text-[#D4AF37] font-serif font-medium italic">Vroom</span>
              </h2>
              <p className="text-[8px] uppercase tracking-widest text-[#D4AF37] font-mono leading-none">
                & Vogue Fashion
              </p>
            </div>
          </div>
          <p className="text-zinc-500 text-xs leading-relaxed">
            Hridoy Vroom & Vogue Fashion redefines premium street and luxury couture for the modern fashion-forward youth of Bangladesh. Handcrafted details, metallic gold threads, and high-octane automotive energy.
          </p>
          <div className="flex space-x-3 pt-2">
            <a href="#facebook" className="text-zinc-500 hover:text-[#D4AF37] transition duration-200">
              <Facebook size={18} />
            </a>
            <a href="#instagram" className="text-zinc-500 hover:text-[#D4AF37] transition duration-200">
              <Instagram size={18} />
            </a>
            <a href="#youtube" className="text-zinc-500 hover:text-[#D4AF37] transition duration-200">
              <Youtube size={18} />
            </a>
          </div>
        </div>

        {/* 🧭 Customer Quick Links */}
        <div className="space-y-4">
          <h3 className="text-white font-bold tracking-wider text-xs uppercase border-l-2 border-[#D4AF37] pl-2 font-mono">
            Direct Shipping & Shop
          </h3>
          <ul className="space-y-2.5 text-xs font-semibold">
            <li>
              <button onClick={() => handleNavClick('shop')} className="hover:text-[#D4AF37] transition">
                All Collections
              </button>
            </li>
            <li>
              <button onClick={() => handleNavCategoryClick('T-Shirts')} className="hover:text-[#D4AF37] transition">
                Men's T-Shirts
              </button>
            </li>
            <li>
              <button onClick={() => handleNavCategoryClick('Shirts')} className="hover:text-[#D4AF37] transition">
                Men's Shirts
              </button>
            </li>
            <li>
              <button onClick={() => handleNavCategoryClick('Pants')} className="hover:text-[#D4AF37] transition">
                Men's Premium Pants
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('tracking')} className="hover:text-[#D4AF37] transition text-[#D4AF37]">
                Track Your Shipment Order
              </button>
            </li>
          </ul>
        </div>

        {/* 🗺️ Showroom location & contact */}
        <div className="space-y-4">
          <h3 className="text-white font-bold tracking-wider text-xs uppercase border-l-2 border-[#D4AF37] pl-2 font-mono">
            Dhaka Showroom Outlet
          </h3>
          <ul className="space-y-3 text-xs">
            <li className="flex items-start space-x-2">
              <MapPin size={16} className="text-[#D4AF37] shrink-0 mt-0.5" />
              <span>
                Road 11, Block-D, Banani Showroom Suite (3rd Floor), Dhaka, Bangladesh
              </span>
            </li>
            <li className="flex items-center space-x-2">
              <Phone size={14} className="text-[#D4AF37]" />
              <span className="font-mono">+880 1712-345678</span>
            </li>
            <li className="flex items-center space-x-2">
              <Mail size={14} className="text-[#D4AF37]" />
              <span className="font-mono">support@vroomvogue.bd</span>
            </li>
            <li className="flex items-center space-x-2">
              <Clock size={14} className="text-[#D4AF37]" />
              <span>Open Daily: 10:00 AM - 10:00 PM</span>
            </li>
          </ul>
        </div>

        {/* 📬 Newsletter & Location Map Embed */}
        <div className="space-y-4">
          <h3 className="text-white font-bold tracking-wider text-xs uppercase border-l-2 border-[#D4AF37] pl-2 font-mono">
            VIP Newsletter Entry
          </h3>
          <p className="text-zinc-500 text-xs">
            Subscribe to get insider Eid vouchers, newly launched items alerts, and priority tracking.
          </p>
          <form onSubmit={handleNewsSubmit} className="flex max-w-sm">
            <input
              type="email"
              value={newsEmail}
              onChange={(e) => setNewsEmail(e.target.value)}
              placeholder="Your email address"
              className="w-full bg-zinc-950 border border-zinc-800 text-xs text-white px-3 py-2 focus:outline-none focus:border-[#D4AF37] rounded-l"
              required
            />
            <button
              type="submit"
              className="bg-[#D4AF37] hover:bg-amber-500 text-black px-3 rounded-r cursor-pointer flex items-center justify-center.5"
            >
              <Send size={14} />
            </button>
          </form>

          {isSubscribed && (
            <p className="text-green-500 text-xs font-bold font-mono">
              ✓ Subscribed! Check your inbox for VROOM20 voucher.
            </p>
          )}

          {/* Luxury Vector Styled Map Mockup */}
          <div className="relative mt-3 h-20 bg-zinc-900 border border-zinc-800 rounded flex flex-col justify-center items-center overflow-hidden hover:border-[#D4AF37]/40 transition group">
            {/* Visual Vector lines mimicking streets */}
            <div className="absolute inset-0 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:12px_12px] opacity-40" />
            <div className="absolute top-1/2 left-0 w-full h-[2px] bg-zinc-800" />
            <div className="absolute left-1/3 top-0 w-[2px] h-full bg-zinc-800" />
            <div className="absolute right-1/4 top-0 w-[2px] h-full bg-zinc-800" />

            {/* Glowing Map pin */}
            <div className="absolute top-1/3 left-1/3 -translate-y-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
              <span className="w-2.5 h-2.5 bg-red-600 rounded-full animate-ping absolute" />
              <MapPin size={16} fill="#ef4444" className="text-white z-10 filter drop-shadow" />
            </div>

            <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-100 group-hover:bg-black/40 transition">
              <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest font-mono text-center">
                📍 Banani Outlet Location Map
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* 💳 Payment partners & Copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-zinc-950 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
        <div>
          <p>© {new Date().getFullYear()} <span className="text-white font-extrabold uppercase">Hridoy Vroom & Vogue Fashion Ltd</span>. All Rights Reserved.</p>
          <p className="text-zinc-600 text-[10px] mt-0.5">Designed with absolute craftsmanship for premium apparel customers.</p>
        </div>

        {/* Payment Partner Badges */}
        <div className="flex items-center space-x-3 select-none">
          <span className="text-[10px] uppercase text-zinc-600 font-mono">Partners:</span>
          {/* bKash */}
          <div className="bg-[#E2136E] text-white px-2 py-1 rounded font-black tracking-tighter text-[9px] shadow uppercase border border-[#E2136E]/20">
            bKash
          </div>
          {/* Nagad */}
          <div className="bg-[#F05A24] text-white px-2 py-1 rounded font-black tracking-tighter text-[9px] shadow uppercase border border-[#F05A24]/20">
            Nagad
          </div>
          {/* COD */}
          <div className="bg-teal-700 text-white px-2 py-1 rounded font-black tracking-tighter text-[9px] shadow uppercase border border-teal-800">
            C.O.D
          </div>
        </div>
      </div>
    </footer>
  );
};
