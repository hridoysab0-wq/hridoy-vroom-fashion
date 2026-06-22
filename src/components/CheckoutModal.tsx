/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ShippingAddress } from '../types';
import { X, CheckCircle, MapPin, CreditCard, ChevronRight, ShoppingBag, ShieldCheck, Eye, EyeOff } from 'lucide-react';

interface CheckoutModalProps {
  onClose: () => void;
  couponDiscount: number;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ onClose, couponDiscount }) => {
  const { cart, currentUser, placeOrder, activeView, setActiveView } = useStore();

  // Basic Address State
  const [fullName, setFullName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [division, setDivision] = useState(currentUser?.addresses[0]?.division || 'Dhaka');
  const [city, setCity] = useState(currentUser?.addresses[0]?.city || '');
  const [area, setArea] = useState(currentUser?.addresses[0]?.area || '');
  const [houseAddress, setHouseAddress] = useState(currentUser?.addresses[0]?.houseAddress || '');
  
  // Payment States
  const [paymentMethod, setPaymentMethod] = useState<'Cash on Delivery' | 'bKash' | 'Nagad'>('Cash on Delivery');
  const [bkashPhone, setBkashPhone] = useState('');
  const [bkashPin, setBkashPin] = useState('');
  const [bkashOtpSent, setBkashOtpSent] = useState(false);
  const [bkashOtp, setBkashOtp] = useState('');
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [showPin, setShowPin] = useState(false);

  // Success States
  const [placedOrder, setPlacedOrder] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const divisions = [
    'Dhaka', 'Chittagong', 'Rajshahi', 'Sylhet', 'Khulna', 'Barisal', 'Rangpur', 'Mymensingh'
  ];

  const subtotal = cart.reduce((sum, item) => sum + (item.product.discountPrice * item.quantity), 0);
  const shipmentCost = division.toLowerCase() === 'dhaka' ? 60 : 120;
  const grandTotal = subtotal + shipmentCost - couponDiscount;

  const handleNextPaymentStep = () => {
    if (paymentMethod !== 'Cash on Delivery' && !bkashOtpSent) {
      if (!bkashPhone || bkashPhone.length < 11) {
        setErrorMsg('Please enter a valid mobile financial services number.');
        return;
      }
      setPaymentLoading(true);
      setErrorMsg('');
      setTimeout(() => {
        setPaymentLoading(false);
        setBkashOtpSent(true);
      }, 1500);
    } else {
      handleFinalCheckoutSubmit();
    }
  };

  const handleFinalCheckoutSubmit = () => {
    setErrorMsg('');
    if (!fullName || !phone || !city || !area || !houseAddress) {
      setErrorMsg('Please populate all shipping address fields.');
      return;
    }

    if (paymentMethod !== 'Cash on Delivery') {
      if (bkashOtpSent && (!bkashOtp || !bkashPin)) {
        setErrorMsg('Please populate OTP / security pin fields.');
        return;
      }
    }

    setPaymentLoading(true);
    setTimeout(() => {
      const addressObj: ShippingAddress = {
        fullName, phone, division, city, area, houseAddress
      };

      try {
        const orderRes = placeOrder(addressObj, paymentMethod, couponDiscount);
        setPlacedOrder(orderRes);
      } catch (err: any) {
        setErrorMsg(err.message || 'Payment failure.');
      } finally {
        setPaymentLoading(false);
      }
    }, 2000);
  };

  const handleTrackAction = () => {
    setActiveView('tracking');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans">
      {/* Black Backdrop overlay */}
      <div 
        onClick={placedOrder ? undefined : onClose}
        className="absolute inset-0 bg-black/85 backdrop-blur-xs transition-opacity"
      />

      <div className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-900 rounded-lg overflow-hidden shadow-2xl text-white z-10 animate-fade-in max-h-[90vh] flex flex-col">
        
        {/* Header Drawer */}
        <div className="p-4 border-b border-zinc-900 flex items-center justify-between bg-black shrink-0">
          <h3 className="font-extrabold text-base text-[#D4AF37] uppercase tracking-wider">
            {placedOrder ? '🎯 Order Dispatched!' : '🛒 Premium Checkout'}
          </h3>
          {!placedOrder && (
            <button 
              onClick={onClose}
              className="text-zinc-500 hover:text-white p-1 hover:bg-zinc-900 rounded"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">

          {/* 🎯 Success Layout Card */}
          {placedOrder ? (
            <div className="text-center space-y-6 py-6 animate-scale-up">
              <div className="w-16 h-16 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full flex items-center justify-center mx-auto border border-[#D4AF37]/40 ring-4 ring-[#D4AF37]/5">
                <CheckCircle size={36} />
              </div>

              <div className="space-y-1">
                <h4 className="text-xl font-extrabold text-white">Order Confirmed Successfully!</h4>
                <p className="text-xs text-zinc-500 uppercase tracking-widest font-mono">
                  Invoice ID: <span className="text-[#D4AF37] font-bold font-mono">{placedOrder.id}</span>
                </p>
              </div>

              <div className="bg-[#111111] p-4 rounded-lg border border-zinc-900 max-w-md mx-auto text-left text-xs space-y-2.5">
                <div className="flex justify-between border-b border-zinc-900 pb-2">
                  <span className="text-zinc-500 font-semibold">Payment Method:</span>
                  <span className="text-white font-bold">{placedOrder.paymentMethod}</span>
                </div>
                <div className="flex justify-between border-b border-zinc-900 pb-2">
                  <span className="text-zinc-500 font-semibold">Total Amount Charged:</span>
                  <span className="text-[#D4AF37] font-black font-mono text-sm">৳{placedOrder.totalAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between border-b border-zinc-900 pb-2">
                  <span className="text-zinc-500 font-semibold">Dispatched Address:</span>
                  <span className="text-zinc-300 font-semibold text-right max-w-[200px] truncate" title={placedOrder.shippingAddress.houseAddress}>
                    {placedOrder.shippingAddress.houseAddress}, {placedOrder.shippingAddress.area}
                  </span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-zinc-500 font-semibold">Tracking Code:</span>
                  <span className="text-[#D4AF37] font-mono font-bold select-all bg-black px-1.5 py-0.5 rounded border border-zinc-900">{placedOrder.trackingCode}</span>
                </div>
              </div>

              <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
                Thank you for selecting <span className="text-white font-bold">Hridoy Vroom & Vogue Fashion</span>! Cash on delivery shipments are called for courier handover within 24 hours. Keep your phone reachable.
              </p>

              <div className="pt-2 flex justify-center space-x-3">
                <button
                  onClick={onClose}
                  className="border border-zinc-800 text-zinc-300 hover:text-white px-5 py-2.5 rounded font-semibold text-xs bg-zinc-950 hover:bg-zinc-900"
                >
                  Return Home
                </button>
                <button
                  id="success-track-btn"
                  onClick={handleTrackAction}
                  className="bg-[#D4AF37] hover:bg-amber-500 text-black px-5 py-2.5 rounded font-extrabold text-xs tracking-wider uppercase active:scale-95 transition"
                >
                  Track Shipments
                </button>
              </div>
            </div>
          ) : (
            // 📝 Form Fields Layout (Two Column Layout for Desktop)
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              
              {/* Shipping Address Inputs */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2 border-b border-zinc-900 pb-2 text-zinc-300">
                  <MapPin size={16} className="text-[#D4AF37]" />
                  <span className="text-xs uppercase tracking-widest font-mono font-bold">Delivery Address</span>
                </div>

                {errorMsg && (
                  <p className="p-2 text-xs bg-red-650/10 text-red-500 border border-red-500/10 rounded font-mono font-bold">
                    ⚠️ {errorMsg}
                  </p>
                )}

                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] uppercase text-zinc-500 mb-1 font-bold">Recipient Full Name *</label>
                    <input
                      type="text"
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-[#D4AF37] rounded p-2 text-xs text-white focus:outline-none"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] uppercase text-zinc-500 mb-1 font-bold">Phone Number *</label>
                      <input
                        type="text"
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-[#D4AF37] rounded p-2 text-xs text-white focus:outline-none"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase text-zinc-500 mb-1 font-bold">Division *</label>
                      <select
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-[#D4AF37] rounded p-2 text-xs text-white focus:outline-none cursor-pointer"
                        value={division}
                        onChange={(e) => setDivision(e.target.value)}
                      >
                        {divisions.map(div => (
                          <option key={div} value={div}>{div}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] uppercase text-zinc-500 mb-1 font-bold">City / Township *</label>
                      <input
                        type="text"
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-[#D4AF37] rounded p-2 text-xs text-white focus:outline-none"
                        placeholder="e.g. Dhaka - North"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase text-zinc-500 mb-1 font-bold">Area / Neighborhood *</label>
                      <input
                        type="text"
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-[#D4AF37] rounded p-2 text-xs text-white focus:outline-none"
                        placeholder="e.g. Banani"
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase text-zinc-500 mb-1 font-bold">House, Flat address & landmark *</label>
                    <textarea
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-[#D4AF37] rounded p-2 text-xs text-white focus:outline-none h-16 resize-none"
                      placeholder="e.g. House 42, Road 11, Block-D, Flat 4B"
                      value={houseAddress}
                      onChange={(e) => setHouseAddress(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Payment Selectors & Order Summary */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2 border-b border-zinc-900 pb-2 text-zinc-300">
                  <CreditCard size={16} className="text-[#D4AF37]" />
                  <span className="text-xs uppercase tracking-widest font-mono font-bold">Payment & Invoice Summary</span>
                </div>

                {/* Styled Payment Methods Tabs */}
                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    onClick={() => { setPaymentMethod('Cash on Delivery'); setBkashOtpSent(false); }}
                    className={`p-2 rounded text-[10px] font-black uppercase text-center cursor-pointer border ${
                      paymentMethod === 'Cash on Delivery'
                        ? 'bg-teal-700 font-extrabold text-white border-transparent'
                        : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200'
                    }`}
                  >
                    Cash COD
                  </button>
                  <button
                    onClick={() => { setPaymentMethod('bKash'); setBkashOtpSent(false); }}
                    className={`p-2 rounded text-[10px] font-black uppercase text-center cursor-pointer border ${
                      paymentMethod === 'bKash'
                        ? 'bg-[#E2136E] text-white border-transparent'
                        : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200'
                    }`}
                  >
                    bKash Pay
                  </button>
                  <button
                    onClick={() => { setPaymentMethod('Nagad'); setBkashOtpSent(false); }}
                    className={`p-2 rounded text-[10px] font-black uppercase text-center cursor-pointer border ${
                      paymentMethod === 'Nagad'
                        ? 'bg-[#F05A24] text-white border-transparent'
                        : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200'
                    }`}
                  >
                    Nagad Pay
                  </button>
                </div>

                {/* Conditional Payment instruction forms */}
                {paymentMethod !== 'Cash on Delivery' && (
                  <div className="bg-[#111111] border border-zinc-900 p-3.5 rounded space-y-3">
                    <p className="text-[10px] uppercase font-bold text-zinc-500 font-mono tracking-wider">
                      🎯 MFS Instant Checkout Panel
                    </p>
                    
                    {!bkashOtpSent ? (
                      <div className="space-y-2">
                        <div>
                          <label className="block text-[9px] uppercase text-zinc-600 mb-1">Your {paymentMethod} Wallet No. (11 Digits)</label>
                          <input
                            type="text"
                            placeholder="e.g. 01700000000"
                            className="w-full bg-black border border-zinc-800 focus:border-[#D4AF37] rounded p-2 text-xs text-white text-center font-mono placeholder-zinc-700 focus:outline-none"
                            value={bkashPhone}
                            onChange={(e) => setBkashPhone(e.target.value)}
                            maxLength={11}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <p className="text-[9px] text-zinc-400">
                          OTP code dispatched to <span className="font-mono text-[#D4AF37]">{bkashPhone}</span>.
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[9px] uppercase text-zinc-600 mb-1">Enter OTP Code</label>
                            <input
                              type="text"
                              placeholder="e.g. 123456"
                              className="w-full bg-black border border-zinc-800 focus:border-[#D4AF37] rounded p-1.5 text-xs text-white text-center font-mono placeholder-zinc-850 focus:outline-none"
                              value={bkashOtp}
                              onChange={(e) => setBkashOtp(e.target.value)}
                              maxLength={6}
                            />
                          </div>
                          <div className="relative">
                            <label className="block text-[9px] uppercase text-zinc-650 mb-1">MFS PIN Code</label>
                            <div className="relative">
                              <input
                                type={showPin ? "text" : "password"}
                                placeholder="e.g. ••••"
                                className="w-full bg-black border border-zinc-800 focus:border-[#D4AF37] rounded p-1.5 pr-8 text-xs text-white text-center font-mono focus:outline-none transition-all duration-200"
                                value={bkashPin}
                                onChange={(e) => setBkashPin(e.target.value)}
                                maxLength={5}
                              />
                              <button
                                type="button"
                                onClick={() => setShowPin(!showPin)}
                                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors duration-200 focus:outline-none rounded p-0.5 cursor-pointer flex items-center justify-center animate-fade-in"
                                aria-label={showPin ? "Hide pin" : "Show pin"}
                              >
                                <span className="relative flex items-center justify-center w-3.5 h-3.5 transition-transform duration-300 hover:scale-110 active:scale-95 animate-fade-in">
                                  {showPin ? (
                                    <EyeOff size={13} className="text-[#D4AF37]" />
                                  ) : (
                                    <Eye size={13} className="text-zinc-400" />
                                  )}
                                </span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Invoice Calculations list */}
                <div className="bg-[#111111] p-3.5 rounded border border-zinc-900 text-xs space-y-2">
                  <div className="max-h-24 overflow-y-auto space-y-1.5 pr-1 border-b border-zinc-900/50 pb-2 mb-2">
                    {cart.map((item) => (
                      <div key={`${item.product.id}-${item.selectedSize}`} className="flex justify-between text-[11px] text-zinc-400">
                        <span className="truncate max-w-[150px]">{item.product.name} (x{item.quantity})</span>
                        <span className="font-mono font-semibold">৳{(item.product.discountPrice * item.quantity).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between">
                    <span className="text-zinc-500">Cart Items Subtotal:</span>
                    <span className="text-white font-mono font-semibold">৳{subtotal.toLocaleString()}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-zinc-500">Shipping Delivery Fee ({division}):</span>
                    <span className="text-white font-mono font-semibold">৳{shipmentCost.toLocaleString()}</span>
                  </div>

                  {couponDiscount > 0 && (
                    <div className="flex justify-between text-green-500 font-bold">
                      <span>Promo Coupon Offset:</span>
                      <span className="font-mono">-৳{couponDiscount.toLocaleString()}</span>
                    </div>
                  )}

                  <div className="flex justify-between items-baseline pt-2 border-t border-zinc-900 text-sm">
                    <span className="font-black text-zinc-300">Sum Total:</span>
                    <span className="text-base font-black text-[#D4AF37] font-mono">৳{grandTotal.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-1.5 text-[10px] text-zinc-500 font-mono">
                  <ShieldCheck size={14} className="text-[#D4AF37] shrink-0" />
                  <span>Returns valid inside 7 days from purchase.</span>
                </div>

                <button
                  id="checkout-complete-submit-btn"
                  onClick={handleNextPaymentStep}
                  disabled={paymentLoading}
                  className="w-full bg-[#D4AF37] hover:bg-amber-500 text-black font-extrabold text-xs py-3 rounded tracking-wide uppercase active:scale-95 transition flex items-center justify-center space-x-1 cursor-pointer shadow-lg shadow-[#D4AF37]/10"
                >
                  {paymentLoading ? (
                    <span className="animate-pulse">Authorizing Security Transactions...</span>
                  ) : (
                    <>
                      <span>
                        {paymentMethod !== 'Cash on Delivery' && !bkashOtpSent 
                          ? 'Send authentication code' 
                          : 'Acknowledge & Finalize Order'}
                      </span>
                      <ChevronRight size={14} />
                    </>
                  )}
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
