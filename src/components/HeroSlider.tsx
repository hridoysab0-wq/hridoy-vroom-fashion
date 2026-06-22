/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, ShoppingBag, Flame } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface Slide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  ctaText: string;
  badge: { text: string; isHot?: boolean };
  overlayClass: string;
}

export const HeroSlider: React.FC = () => {
  const { setActiveView, setSelectedCategory } = useStore();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: Slide[] = [
    {
      id: 1,
      title: "PREMIUM BANGLADESHI STREETWEAR",
      subtitle: "Vroom & Vogue New Arrivals",
      description: "Step into high-fashion comfort featuring custom golden embroideries, premium 220+ GSM fabrics, and tailored aesthetics made for Dhaka's elite style.",
      image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=1600&auto=format&fit=crop&q=80",
      ctaText: "Explore Collection",
      badge: { text: "NEW SEASON '26", isHot: false },
      overlayClass: "from-black via-black/70 to-transparent"
    },
    {
      id: 2,
      subtitle: "Eid Special Fashion Festival",
      title: "ROYAL CHOGAS & OXFORD COUTURE",
      description: "Command interest with tailored-fit luxury linen and Oxford Shirts matching golden accents. Up to 20% off using secret discount vouchers.",
      image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=1600&auto=format&fit=crop&q=80",
      ctaText: "Shop Formal Wear",
      badge: { text: "20% CAMPAIGN DISCOUNT", isHot: true },
      overlayClass: "from-neutral-950 via-zinc-950/70 to-transparent"
    },
    {
      id: 3,
      subtitle: "Unmatched Active Mobility",
      title: "AERO-FLEX STRETCH CHINOS",
      description: "The perfect fusion of modern aesthetic utility and flex comfort. Chinos and Selvedge jeans detailed for lightweight premium everyday fit.",
      image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=1600&auto=format&fit=crop&q=80",
      ctaText: "Shop Pants",
      badge: { text: "BEST SELLERS", isHot: false },
      overlayClass: "from-zinc-950 via-black/80 to-transparent"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handleActionClick = (index: number) => {
    if (index === 0) {
      setSelectedCategory('All');
    } else if (index === 1) {
      setSelectedCategory('Shirts');
    } else {
      setSelectedCategory('Pants');
    }
    setActiveView('shop');
  };

  return (
    <section className="relative h-[420px] md:h-[550px] w-full overflow-hidden bg-black font-sans">
      {/* Slides Container */}
      <div className="relative h-full w-full">
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            {/* Background Image with Fallback styling */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-[6000ms] ease-out-sine transform scale-102"
              style={{ 
                backgroundImage: `url('${slide.image}')`,
                backgroundColor: '#18181b' // Fallback zinc tint
              }}
            />

            {/* Premium Gold & Black Vignette/Glow overlay */}
            <div className={`absolute inset-0 bg-gradient-to-r ${slide.overlayClass}`} />

            {/* Content Container */}
            <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
              <div className="max-w-xl text-left space-y-4 md:space-y-6">
                
                {/* Promo Badge */}
                <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-bold tracking-widest bg-[#D4AF37] text-black shadow-lg">
                  {slide.badge.isHot ? <Flame size={12} className="animate-bounce" /> : <Sparkles size={12} />}
                  <span>{slide.badge.text}</span>
                </span>

                <div className="space-y-2">
                  <p className="text-zinc-400 text-sm md:text-base font-medium tracking-wide uppercase font-mono">
                    {slide.subtitle}
                  </p>
                  <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-none text-white font-sans">
                    {slide.title}
                  </h2>
                </div>

                <p className="text-zinc-300 text-sm md:text-base leading-relaxed max-w-md">
                  {slide.description}
                </p>

                <div className="pt-2 flex flex-wrap gap-4">
                  <button
                    onClick={() => handleActionClick(idx)}
                    className="flex items-center space-x-2 bg-[#D4AF37] hover:bg-amber-500 text-black font-bold px-6 py-3 rounded-md shadow-lg shadow-[#D4AF37]/10 hover:shadow-[#D4AF37]/30 transition active:scale-95 duration-200 cursor-pointer"
                  >
                    <ShoppingBag size={18} />
                    <span>{slide.ctaText}</span>
                  </button>

                  <button
                    onClick={() => {
                      setSelectedCategory('All');
                      setActiveView('shop');
                    }}
                    className="border border-white/30 text-white hover:border-white hover:bg-white/10 font-semibold px-6 py-3 rounded-md transition"
                  >
                    View All Offers
                  </button>
                </div>

              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/60 hover:bg-[#D4AF37] text-white hover:text-black border border-white/20 hover:border-transparent p-2 rounded-full transition cursor-pointer"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/60 hover:bg-[#D4AF37] text-white hover:text-black border border-white/20 hover:border-transparent p-2 rounded-full transition cursor-pointer"
      >
        <ChevronRight size={24} />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-3.5 h-1.5 rounded-full transition-all duration-300 ${
              idx === currentSlide ? 'bg-[#D4AF37] w-8' : 'bg-white/40'
            }`}
          />
        ))}
      </div>
    </section>
  );
};
