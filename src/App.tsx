/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { ProductCard } from './components/ProductCard';
import { FaqAccordion } from './components/FaqAccordion';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { AuthModal } from './components/AuthModal';
import { CheckoutModal } from './components/CheckoutModal';
import { AdminDashboard } from './components/AdminDashboard';
import { OrderTracking } from './components/OrderTracking';
import { REVIEWS } from './data';
import { 
  Heart, X, ArrowRight, Star, Quote, ShoppingBag, ShieldCheck, Tag, Sparkles, 
  ChevronRight, Compass, ShoppingCart, SlidersHorizontal, Trash2, MapPin, 
  HelpCircle, Gift, AlertCircle, PhoneCall 
} from 'lucide-react';

function AppContent() {
  const { 
    products, cart, wishlist, toggleWishlist, addToCart, currentUser, 
    activeView, setActiveView, searchQuery, setSearchQuery, selectedCategory, 
    setSelectedCategory, priceRange, setPriceRange, selectedSize, setSelectedSize, 
    selectedColor, setSelectedColor, orders, cancelOrder, t 
  } = useStore();

  // Modal & Drawer State managers
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [couponDiscount, setCouponDiscount] = useState(0);

  // Home view Flash Sale countdown timer
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 45, seconds: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 14, minutes: 45, seconds: 30 }; // reset
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Filtered products logic for search & sidebar
  const filteredProducts = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchPrice = p.discountPrice >= priceRange[0] && p.discountPrice <= priceRange[1];
    const matchSize = selectedSize === 'All' || p.sizes.includes(selectedSize);
    const matchColor = selectedColor === 'All' || p.colors.some(c => c.name === selectedColor);

    return matchSearch && matchCat && matchPrice && matchSize && matchColor;
  });

  // Unique lists of sizes and colors for filter select dropdowns
  const availableSizes = ['All', 'S', 'M', 'L', 'XL', 'XXL', '30', '32', '34', '36'];
  const availableColors = ['All', 'Metallic Gold', 'Pitch Black', 'Pure White', 'Slate Gray', 'Royal Navy', 'Soft Gold Cream', 'Midnight Charcoal', 'Maroon Gold', 'Olive Green', 'Deep Khaki', 'Indigo Denim', 'Dark Indigo', 'Olive Drab'];

  const triggerCheckoutFlow = (discount: number) => {
    setCouponDiscount(discount);
    setCheckoutOpen(true);
  };

  const activeCategoryCount = (cat: string) => {
    if (cat === 'All') return products.length;
    return products.filter(p => p.category === cat).length;
  };

  const getOrderStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered': return 'text-green-500 bg-green-500/10 border-green-500/10';
      case 'Cancelled': return 'text-red-500 bg-red-500/10 border-red-500/10';
      case 'Shipped': return 'text-amber-500 bg-amber-500/10 border-amber-500/10';
      default: return 'text-blue-500 bg-blue-500/10 border-blue-500/10';
    }
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#D4AF37] selection:text-black">
      {/* 🧭 Dynamic Luxury Header */}
      <Header 
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenAuth={() => setAuthOpen(true)}
      />

      {/* 🏡 HOME VIEW COMPONENT */}
      {activeView === 'home' && (
        <main className="space-y-16 animate-fade-in">
          
          {/* ⚡ Dynamic Slideshow banner */}
          <HeroSlider />

          {/* 📁 Premium Curated Categories Section */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center">
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white uppercase flex items-center justify-center space-x-2">
                <Compass className="text-[#D4AF37]" size={24} />
                <span>{t('Premium Collections Categories')}</span>
              </h2>
              <p className="text-zinc-500 text-xs md:text-sm uppercase tracking-widest font-mono mt-1">
                {t('Aesthetic designs tailored to perfection')}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              
              {[
                { name: 'All Collection', cat: 'All', icon: <Compass />, img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=450' },
                { name: "Men's T-Shirts", cat: 'T-Shirts', icon: <Tag />, img: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=450' },
                { name: "Men's Shirts", cat: 'Shirts', icon: <Sparkles />, img: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=450' },
                { name: "Men's Pants", cat: 'Pants', icon: <ShoppingBag />, img: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=455' }
              ].map((c) => (
                <div 
                  key={c.name}
                  onClick={() => { setSelectedCategory(c.cat); setActiveView('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="group relative h-40 rounded-xl overflow-hidden cursor-pointer border border-zinc-900 hover:border-[#D4AF37]/50 transition-all duration-300"
                >
                  <img src={c.img} alt={c.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10" />
                  
                  <div className="absolute bottom-4 left-4 right-4 text-left">
                    <span className="text-[#D4AF37] font-bold text-[10px] tracking-wider uppercase bg-black/80 px-2 py-0.5 rounded border border-zinc-900 inline-block mb-1 font-mono">
                      {activeCategoryCount(c.cat)} items
                    </span>
                    <h3 className="text-sm font-bold text-white group-hover:text-[#D4AF37] transition font-sans">{t(c.name)}</h3>
                  </div>
                </div>
              ))}

            </div>
          </section>

          {/* ⚡ Flash Sale Section with countdown */}
          <section className="bg-zinc-950 border-y border-zinc-900 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="space-y-1 text-center md:text-left">
                  <div className="inline-flex items-center space-x-2 bg-red-600/10 text-red-500 px-3 py-1 rounded-full text-xs font-black tracking-widest uppercase">
                    <span className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
                    <span>⚡ FLASH SALE LIVE ⚡</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white uppercase mt-1">
                    Speedy Vroom Offers
                  </h2>
                </div>

                {/* Countdown display */}
                <div className="flex items-center space-x-3 text-center">
                  <span className="text-zinc-500 text-xs font-bold uppercase tracking-widest font-mono">Ends In:</span>
                  <div className="flex space-x-1 font-mono">
                    <div className="bg-black border border-zinc-800 text-[#D4AF37] p-2.5 rounded font-black text-sm w-12 shadow">
                      {String(timeLeft.hours).padStart(2, '0')}
                      <span className="text-[8px] text-zinc-500 block uppercase font-sans mt-0.5 font-bold">Hrs</span>
                    </div>
                    <span className="text-zinc-500 font-bold text-lg self-center">:</span>
                    <div className="bg-black border border-zinc-800 text-[#D4AF37] p-2.5 rounded font-black text-sm w-12 shadow">
                      {String(timeLeft.minutes).padStart(2, '0')}
                      <span className="text-[8px] text-zinc-500 block uppercase font-sans mt-0.5 font-bold">Min</span>
                    </div>
                    <span className="text-zinc-500 font-bold text-lg self-center">:</span>
                    <div className="bg-black border border-zinc-800 text-red-500 p-2.5 rounded font-black text-sm w-12 shadow animate-pulse">
                      {String(timeLeft.seconds).padStart(2, '0')}
                      <span className="text-[8px] text-zinc-500 block uppercase font-sans mt-0.5 font-bold">Sec</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Products in flash sale */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {products.filter(p => p.isFlashSale).slice(0, 4).map(p => (
                  <ProductCard 
                    key={p.id} 
                    product={p} 
                    onOpenCart={() => setCartOpen(true)}
                    onOpenCheckout={() => setCheckoutOpen(true)}
                  />
                ))}
              </div>

            </div>
          </section>

          {/* 🌟 New Arrivals Section */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex justify-between items-end border-b border-zinc-900 pb-4">
              <div className="text-left">
                <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white uppercase">New Est. Arrivals</h2>
                <p className="text-zinc-500 text-xs uppercase tracking-widest font-mono mt-0.5">Freshly hand-stitched premium additions</p>
              </div>
              <button 
                onClick={() => { setSelectedCategory('All'); setActiveView('shop'); }}
                className="text-xs text-[#D4AF37] hover:text-white font-extrabold flex items-center space-x-1 cursor-pointer uppercase font-mono bg-zinc-950 px-3 py-2 rounded border border-zinc-900"
              >
                <span>View All Shop</span>
                <ChevronRight size={14} />
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.slice(0, 8).map(p => (
                <ProductCard 
                  key={p.id} 
                  product={p} 
                  onOpenCart={() => setCartOpen(true)}
                  onOpenCheckout={() => setCheckoutOpen(true)}
                />
              ))}
            </div>
          </section>

          {/* 🌟 Trending & Best Seller Row tabs */}
          <section className="bg-[#111111]/30 py-12 border-t border-zinc-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              
              <div className="text-center">
                <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white uppercase">Best Sellers & Trending</h2>
                <p className="text-zinc-500 text-xs uppercase tracking-widest font-mono mt-1">Highly demanded items in Dhaka right now</p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {products.filter(p => p.isBestSeller || p.isTrending).slice(0, 4).map(p => (
                  <ProductCard 
                    key={p.id} 
                    product={p} 
                    onOpenCart={() => setCartOpen(true)}
                    onOpenCheckout={() => setCheckoutOpen(true)}
                  />
                ))}
              </div>

            </div>
          </section>

          {/* 🌟 Customer Testimonials reviews slider */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center">
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white uppercase flex items-center justify-center space-x-2">
                <Quote className="text-[#D4AF37]" size={24} />
                <span>Our Customer Testimonials</span>
              </h2>
              <p className="text-zinc-500 text-xs uppercase tracking-widest font-mono mt-0.5">Real words from proud elite Bangladesh customers</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {REVIEWS.map((r) => (
                <div 
                  key={r.id} 
                  className="bg-zinc-950 border border-zinc-900 rounded-xl p-6 hover:border-[#D4AF37]/30 transition space-y-4 shadow-lg text-left relative overflow-hidden"
                >
                  <div className="absolute top-2 right-2 text-zinc-800 pointer-events-none">
                    <Quote size={40} />
                  </div>

                  <div className="flex items-center space-x-1.5 text-amber-500">
                    {Array.from({ length: r.userRating }).map((_, i) => (
                      <Star key={i} size={13} fill="currentColor" />
                    ))}
                  </div>

                  <p className="text-zinc-300 text-xs leading-relaxed italic">
                    "{r.comment}"
                  </p>

                  <div className="border-t border-zinc-900/50 pt-3">
                    <h4 className="text-xs font-black text-white">{r.userName}</h4>
                    <div className="flex justify-between items-center text-[10px] text-zinc-500 font-mono uppercase mt-0.5">
                      <span>Verified Buyer</span>
                      <span>{r.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 📊 FAQs Accordion */}
          <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-t border-zinc-900">
            <FaqAccordion />
          </section>

        </main>
      )}

      {/* 📁 SHOPPING WORKSPACE PANEL */}
      {activeView === 'shop' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6 animate-fade-in">
          
          {/* Breadcrumb row */}
          <div className="text-left pb-4 border-b border-zinc-900 flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-black text-white uppercase tracking-tight">Vogue Catalog Shop</h2>
              <p className="text-zinc-500 text-xs uppercase tracking-widest font-mono mt-0.5">
                Displaying {filteredProducts.length} premium matched apparel items
              </p>
            </div>

            {/* Quick search status display */}
            {searchQuery && (
              <span className="bg-zinc-900 border border-zinc-800 text-[#D4AF37] px-3 py-1.5 rounded-full text-xs font-mono font-bold flex items-center space-x-1.5">
                <span>Query: "{searchQuery}"</span>
                <button onClick={() => setSearchQuery('')} className="hover:text-red-500 text-zinc-500 font-black font-mono">×</button>
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            {/* Left Filter Sidebar Options */}
            <aside className="space-y-6 text-left">
              
              {/* Category selector */}
              <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-900 space-y-3">
                <h3 className="font-extrabold text-xs uppercase tracking-widest text-[#D4AF37] border-b border-zinc-900 pb-2 font-mono flex items-center justify-between">
                  <span>Categories</span>
                  <SlidersHorizontal size={12} />
                </h3>
                
                <div className="flex flex-col space-y-1.5">
                  {['All', 'T-Shirts', 'Shirts', 'Pants'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full text-left text-xs py-2 px-3 rounded font-bold cursor-pointer transition flex items-center justify-between ${
                        selectedCategory === cat
                          ? 'bg-[#D4AF37] text-black font-extrabold'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                      }`}
                    >
                      <span>{cat === 'All' ? 'All Products' : cat}</span>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${selectedCategory === cat ? 'bg-black text-[#D4AF37]' : 'bg-zinc-900 text-zinc-500'}`}>
                        {activeCategoryCount(cat)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price slider filter widget */}
              <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-900 space-y-4">
                <h3 className="font-extrabold text-xs uppercase tracking-widest text-[#D4AF37] border-b border-zinc-900 pb-2 font-mono">
                  Price Limit BDT
                </h3>
                
                <div className="space-y-2">
                  <input 
                    type="range" 
                    min={0}
                    max={5000}
                    step={100}
                    className="w-full accent-[#D4AF37] cursor-pointer bg-zinc-900"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                  />

                  <div className="flex justify-between text-xs font-mono font-bold text-zinc-400">
                    <span>৳{priceRange[0]}</span>
                    <span className="text-[#D4AF37]">Max: ৳{priceRange[1]}</span>
                  </div>
                </div>
              </div>

              {/* Sizes Filter Selector */}
              <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-900 space-y-3">
                <h3 className="font-extrabold text-xs uppercase tracking-widest text-[#D4AF37] border-b border-zinc-900 pb-2 font-mono">
                  Filter by Size
                </h3>
                
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {availableSizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-3 py-1.5 rounded text-xs font-extrabold border cursor-pointer transition ${
                        selectedSize === sz
                          ? 'bg-[#D4AF37] text-black border-transparent'
                          : 'bg-black text-zinc-400 border-zinc-850 hover:border-zinc-700 hover:text-white'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Colors Filter Swatch Grid */}
              <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-900 space-y-3">
                <h3 className="font-extrabold text-xs uppercase tracking-widest text-[#D4AF37] border-b border-zinc-900 pb-2 font-mono">
                  Filter by Color
                </h3>
                
                <div className="grid grid-cols-2 gap-1.5 pt-1 font-semibold text-[11px]">
                  {availableColors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`py-1.5 px-2 rounded border cursor-pointer text-left transition select-all truncate ${
                        selectedColor === color
                          ? 'bg-[#D4AF37]/10 text-[#D4AF37] border-[#D4AF37]'
                          : 'bg-black text-zinc-400 border-zinc-850 hover:border-zinc-700 hover:text-white'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clear filters CTA */}
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setPriceRange([0, 5000]);
                  setSelectedSize('All');
                  setSelectedColor('All');
                  setSearchQuery('');
                }}
                className="w-full text-center text-xs font-bold py-3 hover:text-[#D4AF37] border border-zinc-900 hover:border-zinc-700 rounded-lg bg-zinc-950 transition"
              >
                Clear All Filters
              </button>

            </aside>

            {/* Right Products Catalog Grid */}
            <section className="md:col-span-3">
              {filteredProducts.length === 0 ? (
                <div className="p-16 h-full flex flex-col justify-center items-center text-center space-y-4 bg-zinc-950 border border-zinc-900 rounded-xl">
                  <div className="w-14 h-14 bg-zinc-900 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-500">
                    <AlertCircle size={32} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-zinc-300">No matching apparel cataloged</h3>
                    <p className="text-xs text-zinc-650 mt-1 max-w-[300px]">
                      Try adjusting the filter ranges, categories, or clearing the query parameters to find what you want!
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedCategory('All');
                      setPriceRange([0, 5000]);
                      setSelectedColor('All');
                      setSelectedSize('All');
                      setSearchQuery('');
                    }}
                    className="bg-[#D4AF37] text-black font-extrabold text-xs px-5 py-2.5 rounded hover:bg-amber-500 active:scale-95 transition"
                  >
                    Reset Filter Matrices
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map(p => (
                    <ProductCard 
                      key={p.id} 
                      product={p} 
                      onOpenCart={() => setCartOpen(true)}
                      onOpenCheckout={() => setCheckoutOpen(true)}
                    />
                  ))}
                </div>
              )}
            </section>

          </div>
        </main>
      )}

      {/* 🚀 SHIPMENT DISPATCH WORKSPACE TRACKER VIEW */}
      {activeView === 'tracking' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in text-center">
          <OrderTracking />
        </main>
      )}

      {/* 👤 CUSTOMER PROFILE MANAGEMENT DIRECT VIEW */}
      {activeView === 'profile' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in text-left">
          
          <div className="pb-4 border-b border-zinc-900">
            <h2 className="text-2xl font-black text-white uppercase tracking-tight">Shopper Registry Panel</h2>
            <p className="text-zinc-500 text-xs uppercase tracking-widest font-mono mt-0.5">
              Personal credentials and dispatch order histories
            </p>
          </div>

          {!currentUser ? (
            <div className="max-w-md mx-auto text-center p-8 bg-zinc-950 border border-zinc-900 rounded-xl space-y-4">
              <Gift className="text-[#D4AF37] mx-auto" size={40} />
              <div>
                <h4 className="font-bold text-base text-zinc-300">Login required for profile panel</h4>
                <p className="text-xs text-zinc-650 mt-1">Register to build histories, save addresses, and trace shipments easily.</p>
              </div>
              <button 
                onClick={() => setAuthOpen(true)}
                className="bg-[#D4AF37] text-black font-extrabold text-xs px-6 py-2.5 rounded hover:bg-amber-500"
              >
                Access Portal
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              
              {/* Profile Details card Column */}
              <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-900 space-y-4">
                <div className="flex items-center space-x-3 pb-3 border-b border-zinc-900">
                  <div className="w-12 h-12 bg-[#D4AF37]/10 border border-[#D4AF37]/45 text-[#D4AF37] rounded-full flex items-center justify-center font-bold text-lg">
                    {currentUser.name[0]}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-base text-white">{currentUser.name}</h3>
                    <span className="text-[10px] bg-zinc-900 text-zinc-500 font-mono tracking-widest px-2 py-0.5 rounded font-bold uppercase">
                      {currentUser.role === 'admin' ? 'ROOT MERCHANT' : 'VIP SHOPPER'}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <span className="block text-zinc-500 font-bold uppercase tracking-widest text-[9px] font-mono">Email:</span>
                    <span className="font-semibold text-zinc-300">{currentUser.email}</span>
                  </div>
                  
                  <div>
                    <span className="block text-zinc-500 font-bold uppercase tracking-widest text-[9px] font-mono">Hotline:</span>
                    <span className="font-semibold text-zinc-300">{currentUser.phone}</span>
                  </div>

                  <div>
                    <span className="block text-zinc-500 font-bold uppercase tracking-widest text-[9px] font-mono">Saved Address:</span>
                    {currentUser.addresses.length > 0 ? (
                      <div className="mt-1 flex items-start space-x-1 p-2 bg-black rounded border border-zinc-900">
                        <MapPin size={12} className="text-[#D4AF37] shrink-0 mt-0.5" />
                        <span className="text-zinc-400 leading-normal text-[11px]">
                          {currentUser.addresses[0].houseAddress}, {currentUser.addresses[0].area}, {currentUser.addresses[0].city} ({currentUser.addresses[0].division})
                        </span>
                      </div>
                    ) : (
                      <span className="text-zinc-650 italic text-[11px] block mt-1">No addresses saved. Place an order to save!</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Order history entries list Columns */}
              <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-900 md:col-span-2 space-y-4 font-sans">
                <h3 className="font-extrabold text-sm uppercase tracking-wider text-zinc-300">
                  My Order Ledger Histories ({orders.filter(o => o.userId === currentUser.id).length})
                </h3>

                <div className="space-y-3">
                  {orders.filter(o => o.userId === currentUser.id).map((ord) => (
                    <div 
                      key={ord.id}
                      className="bg-black p-4 rounded-lg border border-zinc-900 hover:border-zinc-800 transition flex flex-col sm:flex-row justify-between gap-4 text-xs"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <span className="font-black font-mono text-[#D4AF37]">{ord.id}</span>
                          <span className={`px-2 py-0.2 text-[9px] font-black uppercase rounded ${getOrderStatusColor(ord.status)}`}>
                            {ord.status}
                          </span>
                        </div>

                        <div className="space-y-1 text-[11px] text-zinc-400">
                          <p>Placed: {ord.date} | Payment: <span className="font-bold text-zinc-300">{ord.paymentMethod}</span></p>
                          <p className="max-w-md truncate" title={ord.shippingAddress.houseAddress}>
                            Handover to: {ord.shippingAddress.fullName} - {ord.shippingAddress.houseAddress}
                          </p>
                          <p className="text-[10px]">Items summary: {ord.items.map(it => `${it.product.name} (x${it.quantity})`).join(', ')}</p>
                        </div>
                      </div>

                      <div className="text-right flex flex-col justify-between items-end shrink-0">
                        <span className="text-white font-black font-mono text-sm block">৳{ord.totalAmount.toLocaleString()}</span>
                        
                        <div className="flex space-x-2.5 mt-2">
                          {ord.status === 'Pending' && (
                            <button
                              onClick={() => cancelOrder(ord.id)}
                              className="text-[10px] text-red-500 hover:underline font-bold"
                            >
                              Void Order
                            </button>
                          )}
                          <button
                            onClick={() => { setSearchQuery(ord.id); setActiveView('tracking'); }}
                            className="bg-zinc-900 hover:bg-[#D4AF37] text-zinc-450 hover:text-black font-black text-[10px] px-2.5 py-1.5 rounded transition uppercase tracking-wider font-mono border border-zinc-800 hover:border-transparent"
                          >
                            Trace Freight
                          </button>
                        </div>
                      </div>

                    </div>
                  ))}

                  {orders.filter(o => o.userId === currentUser.id).length === 0 && (
                    <div className="p-12 text-center text-zinc-650 space-y-3 font-semibold">
                      <ShoppingBag className="text-zinc-650 mx-auto" size={32} />
                      <p>You have not executed any purchases yet!</p>
                      <button 
                        onClick={() => setActiveView('shop')}
                        className="bg-[#D4AF37] text-black font-black text-xs px-5 py-2 hover:bg-amber-500 rounded"
                      >
                        Start Shopping
                      </button>
                    </div>
                  )}
                </div>
              </div>

            </div>
          )}

        </main>
      )}

      {/* 🔐 ROOT VROOM MERCHANTS COMMAND VIEW */}
      {activeView === 'admin' && <AdminDashboard />}

      {/* 🎁 Wishlist Drawer slide-out panel overlay */}
      {wishlistOpen && (
        <div className="fixed inset-0 z-50 flex justify-end font-sans">
          
          <div onClick={() => setWishlistOpen(false)} className="absolute inset-0 bg-black/75 backdrop-blur-xs" />
          
          <div className="relative w-full max-w-md h-full bg-zinc-950 border-l border-zinc-900 shadow-2xl flex flex-col z-10 animate-slide-left text-white">
            
            <div className="p-4 border-b border-zinc-900 flex items-center justify-between bg-black">
              <div className="flex items-center space-x-2">
                <Heart className="text-[#D4AF37]" size={20} fill="currentColor" />
                <h3 className="font-extrabold text-white text-base">Your Wishlist List</h3>
                <span className="bg-[#D4AF37] text-black text-xs font-black px-1.5 py-0.2 rounded">
                  {wishlist.length}
                </span>
              </div>
              <button 
                onClick={() => setWishlistOpen(false)}
                className="text-zinc-500 hover:text-white p-1 hover:bg-zinc-900 rounded"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {wishlist.length === 0 ? (
                <div className="h-full flex flex-col justify-center items-center text-center space-y-3">
                  <Heart className="text-zinc-600" size={40} />
                  <p className="font-bold text-zinc-400 text-sm">Wishlist is Empty</p>
                  <p className="text-xs text-zinc-650 max-w-[200px] leading-relaxed">Save premium custom-stuffed jackets and designs on details page to capture them here!</p>
                </div>
              ) : (
                wishlist.map((item) => (
                  <div key={item.id} className="flex space-x-3 bg-[#111111] p-3 rounded-lg border border-zinc-900 hover:border-zinc-805 transition items-center">
                    
                    <img src={item.image} alt={item.name} className="w-12 h-16 object-cover rounded bg-zinc-90 w-12 shrink-0 aspect-[3/4]" />
                    
                    <div className="flex-1">
                      <h4 className="text-xs font-bold text-white max-w-[170px] truncate">{item.name}</h4>
                      <p className="text-[#D4AF37] font-bold text-xs mt-0.5 font-mono">৳{item.discountPrice.toLocaleString()}</p>
                    </div>

                    <div className="flex flex-col space-y-1 text-center font-bold">
                      <button
                        onClick={() => {
                          addToCart(item, 1, item.sizes[0] || 'M', item.colors[0]?.name || 'Default');
                          toggleWishlist(item);
                          setCartOpen(true);
                        }}
                        className="bg-[#D4AF37] hover:bg-[#D4AF37]/90 text-black text-[10px] font-black px-2 py-1.5 rounded transition cursor-pointer"
                      >
                        Mov Cart
                      </button>

                      <button
                        onClick={() => toggleWishlist(item)}
                        className="text-[9px] text-red-500 hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>

                  </div>
                ))
              )}
            </div>

          </div>
        </div>
      )}

      {/* 🛒 Cart Drawer slide-out panel overlay */}
      {cartOpen && (
        <CartDrawer 
          onClose={() => setCartOpen(false)} 
          onOpenCheckout={(disc) => triggerCheckoutFlow(disc)}
        />
      )}

      {/* 🔐 Auth modal overlay */}
      {authOpen && <AuthModal onClose={() => setAuthOpen(false)} />}

      {/* 💳 Checkout modal panel overlay */}
      {checkoutOpen && (
        <CheckoutModal 
          onClose={() => setCheckoutOpen(false)} 
          couponDiscount={couponDiscount}
        />
      )}

      {/* 🏢 Footer component */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
