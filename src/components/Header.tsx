/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Search, ShoppingCart, Heart, User, LogOut, CheckCircle, ShieldAlert, Car, Sparkles, Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAuth: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenCart, onOpenWishlist, onOpenAuth }) => {
  const { 
    currentUser, 
    activeView, 
    setActiveView, 
    cart, 
    wishlist, 
    logoutUser,
    searchQuery,
    setSearchQuery,
    setSelectedCategory,
    t,
    language,
    setLanguage
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSelectedCategory('All');
    setActiveView('shop');
  };

  const navigateTo = (view: 'home' | 'shop' | 'tracking' | 'profile' | 'admin') => {
    setActiveView(view);
    setMobileMenuOpen(false);
    setProfileDropdownOpen(false);
  };

  const handleLogout = () => {
    logoutUser();
    setProfileDropdownOpen(false);
    setActiveView('home');
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-black text-white shadow-md border-b border-[#D4AF37]/20 font-sans">
      {/* 🚀 Dynamic Promotional Marquee Bar */}
      <div className="bg-[#D4AF37] text-black py-1 px-4 text-center text-xs font-semibold tracking-wider uppercase overflow-hidden relative">
        <div className="inline-block animate-marquee whitespace-nowrap">
          ⚡ Limited Eid Festival Campaign: Use code <span className="bg-black text-[#D4AF37] px-1.5 py-0.5 rounded font-mono mx-1">VROOM20</span> for 20% discount! • Free Express Delivery inside Dhaka • Pure Premium Cotton Men's Wear ⚡
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* 🍔 Mobile Menu Button */}
          <button 
            id="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-300 hover:text-[#D4AF37] p-2"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* 🏎️ Luxurious Brand Logo */}
          <div 
            onClick={() => navigateTo('home')} 
            className="flex items-center space-x-2 cursor-pointer select-none group"
          >
            <div className="bg-gradient-to-br from-black via-zinc-900 to-zinc-800 border-2 border-[#D4AF37] p-1.5 rounded-lg shadow-lg group-hover:scale-105 transition-all">
              <Car className="text-[#D4AF37]" size={24} />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-white leading-none">
                HRIDOY <span className="text-[#D4AF37] font-serif font-medium italic">Vroom</span>
              </h1>
              <p className="text-[9px] uppercase tracking-widest text-zinc-400 font-mono">
                & Vogue Fashion
              </p>
            </div>
          </div>

          {/* 🔍 Search Bar - Desktop */}
          <form 
            onSubmit={handleSearchSubmit} 
            className="hidden md:flex flex-1 max-w-md relative"
          >
            <input
              type="text"
              placeholder={t('Search premium T-Shirts, Shirts, Pants...')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900/90 border border-zinc-700 focus:border-[#D4AF37] text-white px-4 py-2 pl-10 rounded-full text-sm placeholder-zinc-500 focus:outline-none transition-all focus:ring-1 focus:ring-[#D4AF37]/50"
            />
            <Search className="absolute left-3.5 top-2.5 text-zinc-400" size={16} />
            {searchQuery && (
              <button
                type="button" 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-xs text-zinc-500 hover:text-white"
              >
                Clear
              </button>
            )}
          </form>

          {/* 🧭 Navigation Menu - Desktop */}
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <button 
              id="nav-home-btn"
              onClick={() => navigateTo('home')}
              className={`hover:text-[#D4AF37] transition ${activeView === 'home' ? 'text-[#D4AF37] border-b-2 border-[#D4AF37] pb-1' : 'text-gray-300'}`}
            >
              {t('Home')}
            </button>
            <button 
              id="nav-shop-btn"
              onClick={() => navigateTo('shop')}
              className={`hover:text-[#D4AF37] transition ${activeView === 'shop' ? 'text-[#D4AF37] border-b-2 border-[#D4AF37] pb-1' : 'text-gray-300'}`}
            >
              {t('Shop')}
            </button>
            <button 
              id="nav-track-btn"
              onClick={() => navigateTo('tracking')}
              className={`hover:text-[#D4AF37] transition ${activeView === 'tracking' ? 'text-[#D4AF37] border-b-2 border-[#D4AF37] pb-1' : 'text-gray-300'}`}
            >
              {t('Track Order')}
            </button>
            
            {currentUser?.role === 'admin' && (
              <button 
                id="nav-admin-btn"
                onClick={() => navigateTo('admin')}
                className="flex items-center space-x-1 text-[#D4AF37] font-bold border border-[#D4AF37]/40 px-2.5 py-1 rounded hover:bg-[#D4AF37] hover:text-black transition"
              >
                <Sparkles size={14} />
                <span>{t('Admin')}</span>
              </button>
            )}
          </nav>

          {/* 🛒 Action Buttons */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Language Switcher Pill */}
            <div className="flex items-center bg-zinc-900 border border-zinc-700/60 rounded-full p-0.5 shrink-0" id="language-switcher-pill">
              <button
                type="button"
                onClick={() => setLanguage('EN')}
                className={`px-2 py-1 text-[9px] font-black rounded-full font-mono transition-all cursor-pointer ${language === 'EN' ? 'bg-[#D4AF37] text-black' : 'text-zinc-400 hover:text-white'}`}
                id="lang-btn-english"
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('BN')}
                className={`px-2 py-1 text-[9px] font-black rounded-full font-mono transition-all cursor-pointer ${language === 'BN' ? 'bg-[#D4AF37] text-black' : 'text-zinc-400 hover:text-white'}`}
                id="lang-btn-bangla"
              >
                BN
              </button>
            </div>

            {/* Wishlist */}
            <button 
              id="wishlist-btn"
              onClick={onOpenWishlist}
              className="relative p-2 text-zinc-300 hover:text-[#D4AF37] transition group"
            >
              <Heart size={20} className="group-hover:scale-110 transition-transform" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-black text-[10px] font-bold rounded-full w-4.5 h-4.5 flex items-center justify-center border border-black">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Cart */}
            <button 
              id="cart-btn"
              onClick={onOpenCart}
              className="relative p-2 text-zinc-300 hover:text-[#D4AF37] transition group"
            >
              <ShoppingCart size={20} className="group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold rounded-full w-4.5 h-4.5 flex items-center justify-center border border-black animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Account Context Menu */}
            <div className="relative">
              {currentUser ? (
                <div>
                  <button 
                    id="profile-dropdown-trigger"
                    onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                    className="flex items-center space-x-1 border border-zinc-700 hover:border-[#D4AF37] px-3 py-1.5 rounded-full text-xs font-semibold bg-zinc-900 cursor-pointer"
                  >
                    <User size={14} className="text-[#D4AF37]" />
                    <span className="max-w-[80px] truncate text-zinc-300">{currentUser.name.split(' ')[0]}</span>
                  </button>

                  {profileDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-zinc-950 border border-zinc-800 rounded-lg shadow-2xl py-1 z-50 text-sm">
                      <div className="px-4 py-2 border-b border-zinc-900 text-xs text-zinc-400">
                        Logged in as: <br />
                        <span className="font-bold text-white max-w-[150px] truncate block">{currentUser.email}</span>
                      </div>
                      <button 
                        onClick={() => navigateTo('profile')}
                        className="w-full text-left px-4 py-2 text-gray-300 hover:bg-[#D4AF37]/10 hover:text-[#D4AF37] flex items-center space-x-2"
                      >
                        <User size={14} />
                        <span>My Profile</span>
                      </button>
                      <button 
                        onClick={() => navigateTo('tracking')}
                        className="w-full text-left px-4 py-2 text-gray-300 hover:bg-[#D4AF37]/10 hover:text-[#D4AF37] flex items-center space-x-2"
                      >
                        <CheckCircle size={14} />
                        <span>My Orders</span>
                      </button>
                      {currentUser.role === 'admin' && (
                        <button 
                          onClick={() => navigateTo('admin')}
                          className="w-full text-left px-4 py-2 text-[#D4AF37] hover:bg-[#D4AF37]/10 flex items-center space-x-2 font-semibold"
                        >
                          <ShieldAlert size={14} />
                          <span>Admin Portal</span>
                        </button>
                      )}
                      <button 
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-red-400 hover:bg-red-500/10 flex items-center space-x-2 border-t border-zinc-900"
                      >
                        <LogOut size={14} />
                        <span>Logout</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button 
                  id="auth-trigger-btn"
                  onClick={onOpenAuth}
                  className="flex items-center space-x-1.5 bg-gradient-to-r from-[#D4AF37] to-amber-500 text-black text-xs font-bold px-4 py-2 rounded-full hover:shadow-lg hover:shadow-[#D4AF37]/20 active:scale-95 transition"
                >
                  <User size={14} />
                  <span>Login</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 📱 Mobile Menu Expansion Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-800 bg-zinc-950 px-4 py-4 space-y-4">
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <input
              type="text"
              placeholder="Search items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-700 text-white px-4 py-2 pl-10 rounded text-sm placeholder-zinc-500"
            />
            <Search className="absolute left-3.5 top-2.5 text-zinc-400" size={16} />
          </form>

          <div className="flex flex-col space-y-3 font-semibold">
            <button 
              onClick={() => navigateTo('home')}
              className={`text-left py-1.5 ${activeView === 'home' ? 'text-[#D4AF37]' : 'text-gray-300'}`}
            >
              {t('Home')}
            </button>
            <button 
              onClick={() => navigateTo('shop')}
              className={`text-left py-1.5 ${activeView === 'shop' ? 'text-[#D4AF37]' : 'text-gray-300'}`}
            >
              {t('Shop Collection')}
            </button>
            <button 
              onClick={() => navigateTo('tracking')}
              className={`text-left py-1.5 ${activeView === 'tracking' ? 'text-[#D4AF37]' : 'text-gray-300'}`}
            >
              {t('Order Tracking')}
            </button>
            {currentUser && (
              <button 
                onClick={() => navigateTo('profile')}
                className={`text-left py-1.5 ${activeView === 'profile' ? 'text-[#D4AF37]' : 'text-gray-300'}`}
              >
                {t('Account')}
              </button>
            )}
            {currentUser?.role === 'admin' && (
              <button 
                onClick={() => navigateTo('admin')}
                className="text-left py-1.5 text-[#D4AF37] font-bold border-t border-zinc-900 pt-3"
              >
                🔐 {t('Dashboard')}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
