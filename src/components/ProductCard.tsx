/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { Star, Heart, ShoppingCart, Percent, AlertCircle } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onOpenCart?: () => void;
  onOpenCheckout?: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onOpenCart, onOpenCheckout }) => {
  const { addToCart, triggerQuickBuy, toggleWishlist, wishlist } = useStore();
  
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || 'Default');
  const [activeColorHex, setActiveColorHex] = useState(product.colors[0]?.hex || '#000000');
  const [isHovered, setIsHovered] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  const isSaved = wishlist.some(item => item.id === product.id);

  const discountPercent = Math.round(
    ((product.regularPrice - product.discountPrice) / product.regularPrice) * 100
  );

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1, selectedSize, selectedColor);
    
    // Trigger localized visual cue/toast
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
    }, 2000);

    if (onOpenCart) {
      // Promptly open the cart to increase conversion rates
      onOpenCart();
    }
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    triggerQuickBuy(product, selectedSize, selectedColor);
    if (onOpenCheckout) {
      onOpenCheckout();
    }
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  const selectColorOption = (colorName: string, hexCode: string) => {
    setSelectedColor(colorName);
    setActiveColorHex(hexCode);
  };

  const isLowStock = product.stock > 0 && product.stock <= 5;
  const isOutOfStock = product.stock === 0;

  return (
    <div 
      className="group relative bg-[#111111] border border-zinc-900 rounded-lg overflow-hidden flex flex-col hover:border-[#D4AF37]/50 transition-all duration-300 shadow-lg font-sans"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 📸 Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-zinc-900 select-none">
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 ease-out transform group-hover:scale-105"
          onError={(e) => {
            // High fidelity styled CSS fallback icon if image link fails
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600';
          }}
        />

        {/* Brand Overlay gradient on Image */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/35 opacity-60 pointer-events-none" />

        {/* 🏷️ Display Badges */}
        <div className="absolute top-2 left-2 flex flex-col space-y-1.5 z-10">
          {product.isFlashSale && (
            <span className="bg-red-600 text-white font-extrabold text-[10px] tracking-widest uppercase px-2 py-0.5 rounded-full flex items-center space-x-1 shadow-md">
              <Percent size={10} />
              <span>FLASH SALE</span>
            </span>
          )}
          {product.isNew && (
            <span className="bg-[#D4AF37] text-black font-extrabold text-[10px] tracking-widest uppercase px-2 py-0.5 rounded-full shadow-md">
              NEW
            </span>
          )}
          {product.isBestSeller && (
            <span className="bg-white text-black font-extrabold text-[10px] tracking-widest uppercase px-2 py-0.5 rounded-full shadow-md">
              BEST SELLER
            </span>
          )}
        </div>

        {/* ❤️ Wishlist Trigger Button */}
        <button
          onClick={handleWishlistClick}
          className={`absolute top-2 right-2 p-2 rounded-full border bg-black/75 transition-all z-20 cursor-pointer ${
            isSaved 
              ? 'text-red-500 border-red-500/20 shadow-red-500/10' 
              : 'text-zinc-400 border-zinc-800 hover:text-white hover:bg-[#D4AF37] hover:text-black hover:border-transparent'
          }`}
        >
          <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} className="transition-transform duration-300 hover:scale-110" />
        </button>

        {/* ⌛ Out/Low Stock Info pill */}
        {isOutOfStock ? (
          <div className="absolute inset-0 bg-black/75 flex flex-col justify-center items-center z-10">
            <span className="border-2 border-red-600 text-red-500 bg-black px-4 py-2 font-black tracking-widest text-xs uppercase rounded">
              SOLD OUT
            </span>
          </div>
        ) : isLowStock ? (
          <span className="absolute bottom-2 left-2 bg-amber-600 text-white font-bold text-[9px] tracking-wider px-2 py-0.5 rounded flex items-center space-x-1 shadow">
            <AlertCircle size={10} />
            <span>ONLY {product.stock} LEFT</span>
          </span>
        ) : null}

        {/* ⚡ Quick Size Selector overlay widget on hover */}
        {isHovered && !isOutOfStock && (
          <div className="absolute bottom-0 inset-x-0 bg-black/90 p-3 border-t border-zinc-900 transition-all duration-300 z-10">
            <p className="text-[10px] uppercase tracking-widest text-zinc-400 mb-1.5 font-bold">Select Size:</p>
            <div className="flex flex-wrap gap-1.5">
              {product.sizes.map((sz) => (
                <button
                  key={sz}
                  onClick={() => setSelectedSize(sz)}
                  className={`px-2.5 py-1 text-xs rounded font-bold cursor-pointer transition ${
                    selectedSize === sz
                      ? 'bg-[#D4AF37] text-black font-extrabold'
                      : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white hover:border-zinc-600'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 🏢 Details & Options */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Category & Ratings row */}
          <div className="flex justify-between items-center text-[11px] text-zinc-500 mb-1 font-mono uppercase font-semibold">
            <span>{product.category}</span>
            <div className="flex items-center space-x-1 text-amber-500">
              <Star size={11} fill="currentColor" />
              <span>{product.rating}</span>
              <span className="text-zinc-600">({product.reviewsCount})</span>
            </div>
          </div>

          {/* Product Name */}
          <h3 className="text-sm font-bold tracking-tight text-white group-hover:text-[#D4AF37] line-clamp-1 transition duration-200">
            {product.name}
          </h3>

          {/* Pricing Row */}
          <div className="mt-1.5 flex items-baseline space-x-2.5">
            <span className="text-[#D4AF37] font-black text-base font-mono">
              ৳{product.discountPrice.toLocaleString('en-US')}
            </span>
            <span className="text-zinc-500 line-through text-xs font-mono">
              ৳{product.regularPrice.toLocaleString('en-US')}
            </span>
            <span className="text-red-500 font-extrabold text-[10px] tracking-tight bg-red-500/10 px-1 py-0.2 rounded font-sans uppercase">
              {discountPercent}% OFF
            </span>
          </div>
        </div>

        {/* Color Indicators Grid */}
        {!isOutOfStock && product.colors.length > 0 && (
          <div className="flex items-center space-x-2">
            <span className="text-[10px] uppercase text-zinc-500 tracking-wider font-semibold">Color:</span>
            <div className="flex space-x-1.5">
              {product.colors.map((col) => (
                <button
                  key={col.name}
                  onClick={() => selectColorOption(col.name, col.hex)}
                  title={col.name}
                  className={`w-3.5 h-3.5 rounded-full border cursor-pointer transition ${
                    selectedColor === col.name 
                      ? 'ring-2 ring-offset-2 ring-[#D4AF37] border-black scale-108' 
                      : 'border-zinc-700 hover:scale-105'
                  }`}
                  style={{ backgroundColor: col.hex }}
                />
              ))}
            </div>
            <span className="text-[9px] text-[#D4AF37] font-bold uppercase truncate max-w-[80px]">
              {selectedColor}
            </span>
          </div>
        )}

        {/* Real-time Added notification feedback */}
        {showNotification && (
          <p className="text-center text-xs text-green-500 font-bold bg-green-500/10 py-1 rounded border border-green-500/20">
            ✓ Added in cart!
          </p>
        )}

        {/* 🛒 Buy Now / Cart Action buttons */}
        <div className="grid grid-cols-2 gap-1.5 pt-1">
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`flex items-center justify-center space-x-1.5 text-xs font-bold py-2 px-1 rounded-md border text-center transition ${
              isOutOfStock
                ? 'bg-zinc-950 text-zinc-700 border-zinc-900 cursor-not-allowed'
                : 'bg-zinc-900 hover:bg-zinc-800 text-purple-100 border-zinc-800 hover:border-zinc-700 active:scale-95 cursor-pointer'
            }`}
          >
            <ShoppingCart size={13} />
            <span>Add Cart</span>
          </button>

          <button
            onClick={handleBuyNow}
            disabled={isOutOfStock}
            className={`text-xs font-black py-2 px-1 rounded-md text-center transition tracking-wide uppercase ${
              isOutOfStock
                ? 'bg-zinc-950 text-zinc-500 cursor-not-allowed'
                : 'bg-[#D4AF37] hover:bg-amber-500 text-black shadow-md hover:shadow-lg active:scale-95 cursor-pointer'
            }`}
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};
