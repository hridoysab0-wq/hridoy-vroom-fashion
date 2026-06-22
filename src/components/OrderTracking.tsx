/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Search, MapPin, Truck, CheckCircle2, Clock, ShieldAlert, Phone, Copy, Check } from 'lucide-react';

export const OrderTracking: React.FC = () => {
  const { orders } = useStore();
  const [searchVal, setSearchVal] = useState('');
  const [matchedOrder, setMatchedOrder] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedId, setCopiedId] = useState('');

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setMatchedOrder(null);

    const val = searchVal.trim().toUpperCase();
    if (!val) {
      setErrorMsg('Please input an Order ID or a Tracking Code.');
      return;
    }

    const found = orders.find(
      o => o.id.toUpperCase() === val || o.trackingCode.toUpperCase() === val
    );

    if (found) {
      setMatchedOrder(found);
    } else {
      setErrorMsg('No order matched this query ID. Check copy inputs below!');
    }
  };

  const handleCopy = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(''), 2000);
  };

  const getStepStatus = (step: 'Pending' | 'Shipped' | 'Delivered', orderStatus: string) => {
    if (orderStatus === 'Cancelled') return 'cancelled';

    const levels = { 'Pending': 1, 'Shipped': 2, 'Delivered': 3 };
    const currentLevel = levels[orderStatus as keyof typeof levels] || 1;
    const stepLevel = levels[step];

    if (currentLevel > stepLevel) return 'completed';
    if (currentLevel === stepLevel) return 'active';
    return 'upcoming';
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-6 bg-black border border-zinc-900 rounded-xl space-y-8 text-white font-sans my-10 shadow-2xl">
      
      {/* Search Header layout */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white inline-flex items-center space-x-2">
          <Truck className="text-[#D4AF37]" size={26} />
          <span>Track Shipping Dispatch</span>
        </h2>
        <p className="text-zinc-500 text-xs uppercase tracking-widest font-mono">
          Interactive real-time delivery tracking inside Bangladesh.
        </p>
      </div>

      {/* Track queries form */}
      <form onSubmit={handleTrackSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          placeholder="E.g. VOGUE-94827-DK or TRK-382901"
          className="flex-1 bg-zinc-900 border border-zinc-800 focus:border-[#D4AF37] px-4 py-2.5 rounded text-xs focus:outline-none uppercase font-mono tracking-wider"
          value={searchVal}
          onChange={(e) => setSearchVal(e.target.value)}
        />
        <button
          type="submit"
          className="bg-[#D4AF37] hover:bg-amber-500 text-black font-extrabold text-xs px-6 py-2.5 rounded transition duration-250 cursor-pointer flex items-center justify-center space-x-1 uppercase"
        >
          <Search size={14} />
          <span>Track Status</span>
        </button>
      </form>

      {errorMsg && (
        <p className="text-center text-xs text-red-500 font-bold font-mono">⚠️ {errorMsg}</p>
      )}

      {/* 📦 Match Outputs display */}
      {matchedOrder ? (
        <div className="bg-[#111111] p-6 rounded-lg border border-zinc-900 space-y-6 antialiased animate-scale-up">
          
          {/* Main order metadata layout */}
          <div className="flex flex-col md:flex-row justify-between border-b border-zinc-900 pb-4 gap-4">
            <div>
              <p className="text-xs text-zinc-500">Order Reference:</p>
              <h4 className="text-base font-black text-[#D4AF37] font-mono">{matchedOrder.id}</h4>
              <p className="text-[10px] text-zinc-600 mt-0.5">Placed on: {matchedOrder.date}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 md:text-right">Tracking Dispatch Code:</p>
              <h4 className="text-sm font-bold text-zinc-300 font-mono md:text-right">{matchedOrder.trackingCode}</h4>
              <span className={`inline-block mt-1 px-2.5 py-0.5 text-[9px] font-black uppercase rounded ${
                matchedOrder.status === 'Delivered' ? 'bg-green-500/10 text-green-500' :
                matchedOrder.status === 'Cancelled' ? 'bg-red-500/10 text-red-500' :
                matchedOrder.status === 'Shipped' ? 'bg-amber-500/10 text-amber-500' : 'bg-blue-500/10 text-blue-500'
              }`}>
                ● {matchedOrder.status}
              </span>
            </div>
          </div>

          {/* Stepper dispatch tracking indicator panel */}
          {matchedOrder.status === 'Cancelled' ? (
            <div className="p-4 bg-red-500/5 text-red-500 border border-red-500/10 rounded flex items-center space-x-2">
              <ShieldAlert size={18} />
              <p className="text-xs font-bold uppercase font-mono">This dispatch reference has been Cancelled/Voided by merchant.</p>
            </div>
          ) : (
            <div className="py-2.5">
              <p className="text-[10px] uppercase font-bold tracking-widest text-zinc-500 mb-6 font-mono">
                Logistics checkpoints:
              </p>

              <div className="relative flex justify-between items-center max-w-lg mx-auto">
                {/* Horizontal line */}
                <div className="absolute top-4 left-0 w-full h-[3px] bg-zinc-800 z-0" />
                <div 
                  className="absolute top-4 left-0 h-[3px] bg-[#D4AF37] z-0 transition-all duration-500" 
                  style={{
                    width: matchedOrder.status === 'Pending' ? '0%' :
                           matchedOrder.status === 'Shipped' ? '50%' : '100%'
                  }}
                />

                {/* Step 1: Pending */}
                <div className="relative flex flex-col items-center z-10 text-center">
                  <div className={`w-9 h-9 rounded-full border-2 flex items-center justify-center transition-all ${
                    getStepStatus('Pending', matchedOrder.status) === 'completed' || getStepStatus('Pending', matchedOrder.status) === 'active'
                      ? 'bg-black border-[#D4AF37] text-[#D4AF37]'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-500'
                  }`}>
                    <Clock size={16} />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase mt-2 text-zinc-300">Placed COD</span>
                  <span className="text-[8px] text-zinc-500">Awaiting Call</span>
                </div>

                {/* Step 2: Shipped */}
                <div className="relative flex flex-col items-center z-10 text-center">
                  <div className={`w-9 h-9 rounded-full border-2 flex items-center justify-center transition-all ${
                    getStepStatus('Shipped', matchedOrder.status) === 'completed'
                      ? 'bg-[#D4AF37] border-transparent text-black'
                      : getStepStatus('Shipped', matchedOrder.status) === 'active'
                      ? 'bg-black border-[#D4AF37] text-[#D4AF37]'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-500'
                  }`}>
                    <Truck size={16} />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase mt-2 text-zinc-300">Transit</span>
                  <span className="text-[8px] text-zinc-500">Pathao Courier</span>
                </div>

                {/* Step 3: Delivered */}
                <div className="relative flex flex-col items-center z-10 text-center">
                  <div className={`w-9 h-9 rounded-full border-2 flex items-center justify-center transition-all ${
                    getStepStatus('Delivered', matchedOrder.status) === 'active'
                      ? 'bg-[#D4AF37] border-transparent text-black font-black'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-500'
                  }`}>
                    <CheckCircle2 size={16} />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase mt-2 text-zinc-300">Received</span>
                  <span className="text-[8px] text-zinc-500">Handed Cash</span>
                </div>
              </div>
            </div>
          )}

          {/* Detailed package list summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-zinc-900 text-xs">
            {/* Cargo delivery items */}
            <div className="space-y-2.5">
              <p className="text-[10px] uppercase text-zinc-500 font-bold font-mono tracking-wider">Package items:</p>
              <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                {matchedOrder.items.map((it: any, index: number) => (
                  <div key={index} className="flex justify-between text-zinc-300 border-b border-zinc-900 pb-1">
                    <span>{it.product.name} (x{it.quantity}) - {it.selectedSize}/{it.selectedColor}</span>
                    <span className="font-mono font-bold text-[#D4AF37]">৳{(it.product.discountPrice * it.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between items-baseline pt-1.5 font-bold">
                <span>Charged Bill subtotal:</span>
                <span className="text-[#D4AF37] font-black text-sm font-mono">৳{matchedOrder.totalAmount.toLocaleString()}</span>
              </div>
            </div>

            {/* Consignee Shipping updates */}
            <div className="space-y-2 bg-black/40 p-3 rounded border border-zinc-900">
              <p className="text-[10px] uppercase text-zinc-500 font-bold font-mono tracking-wider">Consignee Shipping Detail:</p>
              <div className="space-y-1 text-zinc-300">
                <p className="font-bold text-white text-xs">{matchedOrder.shippingAddress.fullName}</p>
                <p className="text-[11px]">Phone: <span className="font-mono text-[#D4AF37]">{matchedOrder.shippingAddress.phone}</span></p>
                <div className="flex items-start space-x-1 pt-1 text-[11px] text-zinc-400">
                  <MapPin size={12} className="text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>
                    {matchedOrder.shippingAddress.houseAddress}, {matchedOrder.shippingAddress.area}, {matchedOrder.shippingAddress.city} ({matchedOrder.shippingAddress.division} Division)
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-2 pt-2 text-zinc-500 text-[11px]">
            <span>Need immediate exchange or change? Contact Support.</span>
            <span className="flex items-center space-x-1 text-white font-bold font-mono">
              <Phone size={11} className="text-[#D4AF37]" />
              <span>Hotline helpline: 01712-345678</span>
            </span>
          </div>

        </div>
      ) : (
        // 📋 Demo Order references helper segment
        <div className="bg-[#111111] p-4 rounded-lg border border-zinc-900 text-xs space-y-3 max-w-md mx-auto">
          <p className="font-bold text-[#D4AF37] uppercase tracking-wider font-mono text-[10px] mb-1">
            💡 Sandbox Testing? Copy seed tracking references below:
          </p>

          <div className="space-y-1.5 text-[11px]">
            {orders.slice(0, 3).map((o) => (
              <div key={o.id} className="flex justify-between items-center bg-black/50 p-2 rounded border border-zinc-850">
                <div>
                  <span className="text-zinc-400">Name:</span> <span className="text-white font-semibold">{o.customerName}</span><br />
                  <span className="text-zinc-400">Status:</span> <span className={`font-mono text-[10px] font-bold ${
                    o.status === 'Delivered' ? 'text-green-500' :
                    o.status === 'Shipped' ? 'text-amber-500' : 'text-blue-500'
                  }`}>{o.status}</span>
                </div>
                
                <div className="flex items-center space-x-1">
                  <span className="bg-zinc-900 text-zinc-300 px-1.5 py-1 rounded font-mono font-bold font-mono text-[10px] border border-zinc-800">{o.id}</span>
                  <button
                    onClick={() => handleCopy(o.id)}
                    className="text-zinc-500 hover:text-[#D4AF37] p-1 transition"
                    title="Copy Order ID"
                  >
                    {copiedId === o.id ? <Check size={12} className="text-green-500" /> : <Copy size={12} />}
                  </button>
                  <button
                    onClick={() => { setSearchVal(o.id); setSearchVal(o.id); }}
                    className="text-[10px] text-[#D4AF37] hover:underline font-bold px-1.5 py-1 rounded"
                  >
                    Load
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
