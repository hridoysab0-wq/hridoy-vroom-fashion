/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, Trash2, Plus, Minus, ShoppingBag, Percent, ShieldCheck } from 'lucide-react';

interface CartDrawerProps {
  onClose: () => void;
  onOpenCheckout: (couponDiscount: number) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onClose, onOpenCheckout }) => {
  const { cart, updateCartItemQty, removeFromCart, clearCart } = useStore();
  const [coupon, setCoupon] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [couponError, setCouponError] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + (item.product.discountPrice * item.quantity), 0);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const code = coupon.trim().toUpperCase();

    if (code === 'VROOM20') {
      const discount = Math.round(subtotal * 0.20);
      setDiscountAmount(discount);
      setAppliedCoupon('VROOM20 (20% OFF)');
      setCoupon('');
    } else if (code === 'WELCOME10') {
      const discount = Math.round(subtotal * 0.10);
      setDiscountAmount(discount);
      setAppliedCoupon('WELCOME10 (10% OFF)');
      setCoupon('');
    } else {
      setCouponError('Invalid coupon code. Try "VROOM20"!');
    }
  };

  const handleRemoveCoupon = () => {
    setDiscountAmount(0);
    setAppliedCoupon('');
  };

  const handleProceed = () => {
    onClose();
    onOpenCheckout(discountAmount);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end font-sans">
      {/* Black Translucent Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-xs transition-opacity duration-300"
      />

      {/* Cart Slider */}
      <div className="relative w-full max-w-md h-full bg-zinc-950 border-l border-zinc-900 shadow-2xl flex flex-col z-10 animate-slide-left text-white">
        
        {/* Header Drawer */}
        <div className="p-4 border-b border-zinc-900 flex items-center justify-between bg-black">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="text-[#D4AF37]" size={20} />
            <h3 className="font-extrabold text-white text-base">Your Bag Items</h3>
            <span className="bg-[#D4AF37] text-black text-xs font-black px-1.5 py-0.2 rounded">
              {cart.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          </div>
          <button 
            id="close-cart-btn"
            onClick={onClose}
            className="text-zinc-500 hover:text-white p-1 hover:bg-zinc-900 rounded"
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart Contents Scroll */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col justify-center items-center text-center space-y-4">
              <div className="p-4 bg-zinc-900 rounded-full border border-zinc-800">
                <ShoppingBag className="text-zinc-500" size={48} />
              </div>
              <div>
                <p className="font-bold text-lg text-zinc-300">Your Shopping Cart is Empty</p>
                <p className="text-xs text-zinc-650 mt-1 max-w-[250px]">
                  Fill it up with original heavyweight tweights, dapper formalwear, and premium flex chinos.
                </p>
              </div>
              <button
                onClick={onClose}
                className="bg-[#D4AF37] text-black font-extrabold text-xs px-5 py-2.5 rounded hover:bg-amber-500 active:scale-95 transition"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div 
                key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
                className="flex space-x-3 bg-[#111111] p-3 rounded-lg border border-zinc-900 hover:border-zinc-800 transition"
              >
                {/* Product avatar */}
                <div className="w-16 h-20 bg-zinc-90 w-16 shrink-0 aspect-[3/4] rounded overflow-hidden">
                  <img 
                    src={item.product.image} 
                    alt={item.product.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details layout */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-white line-clamp-1">
                      {item.product.name}
                    </h4>
                    <p className="text-[10px] text-zinc-500 font-semibold uppercase mt-0.5 tracking-wider">
                      Size: <span className="text-[#D4AF37] font-bold">{item.selectedSize}</span> | Color: <span className="text-[#D4AF37] font-bold">{item.selectedColor}</span>
                    </p>
                  </div>

                  {/* Qty update row & prices */}
                  <div className="flex items-center justify-between mt-1">
                    <div className="flex items-center space-x-2 border border-zinc-800 rounded bg-black scale-90 origin-left">
                      <button 
                        onClick={() => updateCartItemQty(idx, item.quantity - 1)}
                        className="p-1 hover:text-[#D4AF37] text-zinc-400"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-xs font-bold px-1 text-white">{item.quantity}</span>
                      <button 
                        onClick={() => updateCartItemQty(idx, item.quantity + 1)}
                        className="p-1 hover:text-[#D4AF37] text-zinc-400"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="text-[#D4AF37] font-bold text-xs font-mono block">
                        ৳{(item.product.discountPrice * item.quantity).toLocaleString()}
                      </span>
                      {item.quantity > 1 && (
                        <span className="text-[9px] text-zinc-600 block">
                          ৳{item.product.discountPrice} each
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Remove button */}
                <button 
                  onClick={() => removeFromCart(idx)}
                  className="text-zinc-600 hover:text-red-500 self-start p-1"
                  title="Remove Item"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Cart Calculations & Checkout */}
        {cart.length > 0 && (
          <div className="p-4 bg-black border-t border-zinc-900 space-y-4">
            
            {/* Promo coupons block */}
            <div>
              {!appliedCoupon ? (
                <form onSubmit={handleApplyCoupon} className="flex">
                  <input
                    type="text"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder="Coupon code (e.g. VROOM20)"
                    className="flex-1 bg-zinc-950 border border-zinc-850 focus:border-[#D4AF37] text-xs px-3 py-2 text-white rounded-l placeholder-zinc-600 focus:outline-none"
                  />
                  <button 
                    type="submit"
                    className="bg-zinc-900 hover:bg-[#D4AF37] border-y border-r border-[#D4AF37]/20 hover:border-transparent text-[#D4AF37] hover:text-black font-extrabold text-xs px-3 rounded-r transition cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
              ) : (
                <div className="flex items-center justify-between text-xs bg-[#D4AF37]/10 border border-[#D4AF37]/25 px-3 py-1.5 rounded">
                  <div className="flex items-center space-x-1 text-[#D4AF37] font-bold">
                    <Percent size={14} />
                    <span>Coupon Locked: {appliedCoupon}</span>
                  </div>
                  <button 
                    onClick={handleRemoveCoupon} 
                    className="text-xs text-red-500 hover:underline font-bold"
                  >
                    Remove
                  </button>
                </div>
              )}
              {couponError && (
                <p className="text-red-500 text-[10px] mt-1 font-mono font-bold">⚠️ {couponError}</p>
              )}
            </div>

            {/* Calculations summaries */}
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-zinc-500">Subtotal:</span>
                <span className="text-white font-mono font-bold">৳{subtotal.toLocaleString()}</span>
              </div>
              
              {discountAmount > 0 && (
                <div className="flex justify-between text-green-500 font-bold">
                  <span>Coupon Discount:</span>
                  <span className="font-mono">-৳{discountAmount.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between text-[11px] text-zinc-500 border-t border-zinc-950 pt-2">
                <span>Estimated Shipping Fee:</span>
                <span className="italic font-sans">Calculated in next step</span>
              </div>

              <div className="flex justify-between items-baseline pt-2 border-t border-zinc-900">
                <span className="font-extrabold text-sm text-zinc-300">Total Bill Value:</span>
                <span className="text-lg font-black text-[#D4AF37] font-mono">
                  ৳{(subtotal - discountAmount).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Payment banner indicators */}
            <div className="flex items-center justify-center space-x-2 text-[10px] text-zinc-500 bg-zinc-950 p-2 rounded border border-zinc-900 font-mono">
              <ShieldCheck size={14} className="text-[#D4AF37]" />
              <span>Full Double-Check COD & Secured SSL Pay Ready</span>
            </div>

            {/* Action Checkout triggers */}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={clearCart}
                className="text-xs font-bold text-zinc-400 hover:text-white border border-zinc-900 hover:border-zinc-700 py-3 rounded text-center cursor-pointer font-semibold bg-zinc-950"
              >
                Clear all items
              </button>
              
              <button
                id="checkout-proceed-btn"
                onClick={handleProceed}
                className="bg-[#D4AF37] hover:bg-amber-500 text-black font-extrabold text-xs py-3 rounded text-center tracking-wide uppercase cursor-pointer transition shadow-lg hover:shadow-[#D4AF37]/15 active:scale-95"
              >
                Proceed Checkout
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
