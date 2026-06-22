import React, { useState } from 'react';
import { Order } from '../../types';
import { Clock, CheckSquare, Truck, CheckCircle2, XCircle, ArrowLeftRight, CreditCard, RotateCcw, Info, Check } from 'lucide-react';

interface OrdersManagerProps {
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => void;
  subPage: 'all' | 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled' | 'returned';
}

export const OrdersManager: React.FC<OrdersManagerProps> = ({
  orders,
  onUpdateOrderStatus,
  subPage
}) => {
  // Toast alert state
  const [successBanner, setSuccessBanner] = useState<string | null>(null);

  const showBanner = (msg: string) => {
    setSuccessBanner(msg);
    setTimeout(() => {
      setSuccessBanner(null);
    }, 4500);
  };

  // Filters orders based on specific pipeline views
  const getFilteredOrders = () => {
    switch (subPage) {
      case 'pending':
        return orders.filter(o => o.status === 'Pending');
      case 'confirmed':
        return orders.filter(o => o.status === 'Processing'); // Processing represents Confirmed/Tailor floor
      case 'shipped':
        return orders.filter(o => o.status === 'Shipped');
      case 'delivered':
        return orders.filter(o => o.status === 'Delivered');
      case 'cancelled':
        return orders.filter(o => o.status === 'Cancelled');
      case 'returned':
        return orders.filter(o => o.status === 'Returned');
      case 'all':
      default:
        return orders;
    }
  };

  const currentDisplayOrders = getFilteredOrders();

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'bg-blue-500/10 text-blue-500 border border-blue-500/20';
      case 'Processing':
        return 'bg-amber-500/10 text-amber-500 border border-amber-500/20';
      case 'Shipped':
        return 'bg-indigo-500/10 text-indigo-500 border border-indigo-500/20';
      case 'Delivered':
        return 'bg-green-500/10 text-green-500 border border-green-500/20';
      case 'Returned':
        return 'bg-purple-500/10 text-purple-500 border border-purple-500/20';
      case 'Cancelled':
      default:
        return 'bg-red-500/10 text-red-500 border border-red-500/20';
    }
  };

  const handleUpdateStatus = (id: string, nextStatus: Order['status']) => {
    onUpdateOrderStatus(id, nextStatus);
    showBanner(`Order #${id} status changed to ${nextStatus} successfully`);
  };

  return (
    <div className="space-y-6 animate-fade-in text-left">
      
      {/* Toast alert banner */}
      {successBanner && (
        <div className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/25 p-4 rounded-xl text-xs font-bold font-mono flex items-center justify-between" id="order-success-banner">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
            <span>✨ {successBanner}</span>
          </div>
          <button 
            onClick={() => setSuccessBanner(null)} 
            className="text-zinc-500 hover:text-white uppercase text-[9px] font-mono tracking-widest px-2 cursor-pointer"
          >
            DISMISS
          </button>
        </div>
      )}

      <div className="flex justify-between items-center border-b border-zinc-900 pb-3" id="orders-manager-header">
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-tight">
            {subPage === 'all' && '🛒 Dispatch Order Pipeline Logs'}
            {subPage === 'pending' && '⏳ Pending Approvals Checkpoints'}
            {subPage === 'confirmed' && '✅ Tailor Confirmed & Sewing Floor'}
            {subPage === 'shipped' && '🚚 Shipped & Courier Dispatches'}
            {subPage === 'delivered' && '📦 Successfully Handed Over Orders'}
            {subPage === 'cancelled' && '❌ Cancelled / Void Purchase Records'}
            {subPage === 'returned' && '↩️ Returns and Adjustments Ledgers'}
          </h2>
          <p className="text-[10px] text-zinc-550 uppercase tracking-widest font-mono mt-0.5">
            {subPage === 'all' && 'Review cumulative purchase logs across all customer tiers'}
            {subPage === 'pending' && 'Approve cash-on-delivery checkouts or verify bKash transactions'}
            {subPage === 'confirmed' && 'Monitor orders currently in tailoring or fabric processing'}
            {subPage === 'shipped' && 'Trace shipments delivered to Pathao and REDX courier boys'}
            {subPage === 'delivered' && 'Verified receipts that have successfully completed final checkout'}
            {subPage === 'cancelled' && 'Purchase runs that were closed out, unverified, or cancelled'}
            {subPage === 'returned' && 'Returns logged with corresponding structural coupon issuances'}
          </p>
        </div>
        <div className="bg-[#111111] px-3.5 py-1.5 rounded-lg border border-zinc-900" id="order-pipeline-stats">
          <span className="text-[9px] uppercase text-zinc-550 font-mono">Matched Logs:</span>
          <span className="block text-[#D4AF37] font-black font-mono text-xs">{currentDisplayOrders.length} orders</span>
        </div>
      </div>

      <div className="space-y-4" id="orders-list-cards">
        {currentDisplayOrders.map(order => (
          <div 
            key={order.id} 
            className="bg-zinc-950 border border-zinc-900 p-5 rounded-xl hover:border-zinc-800 transition flex flex-col md:flex-row justify-between gap-6"
            id={`order-block-${order.id}`}
          >
            {/* Customer & Address Details */}
            <div className="space-y-3 flex-1">
              <div className="flex items-center space-x-2.5">
                <span className="font-extrabold font-mono text-[#D4AF37] text-xs">{order.id}</span>
                <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase font-mono ${getStatusBadgeClass(order.status)}`}>
                  {order.status === 'Processing' ? 'Confirmed / Sewing' : order.status}
                </span>
                <span className="text-[10px] text-zinc-505 font-mono">Placed on {order.date}</span>
              </div>

              {/* Items listing info */}
              <div className="bg-black p-3 rounded-lg border border-zinc-900 text-xs">
                <span className="block text-[8px] uppercase font-mono text-zinc-500 mb-1">Apparel items ordered:</span>
                <div className="space-y-1 md:space-y-1.5">
                  {order.items.map((it, idx) => (
                    <div key={idx} className="flex justify-between items-baseline text-zinc-300">
                      <span>{it.product.name} (x{it.quantity}) - Size {it.selectedSize} [{it.selectedColor}]</span>
                      <span className="font-mono font-bold text-zinc-400">৳{((it.product.discountPrice || it.product.regularPrice) * it.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery coordinates */}
              <div className="grid grid-cols-2 gap-4 text-[11px] text-zinc-405 font-sans">
                <div>
                  <span className="block text-[8px] uppercase tracking-wider text-zinc-500 font-mono">Shopper Handover Info:</span>
                  <p className="font-bold text-zinc-200 mt-0.5">{order.customerName}</p>
                  <p className="font-mono text-[10px] text-zinc-500">{order.customerPhone}</p>
                </div>
                <div>
                  <span className="block text-[8px] uppercase tracking-wider text-zinc-500 font-mono">Shipping Coordinates:</span>
                  <p className="text-zinc-300 mt-0.5 truncate" title={order.shippingAddress.houseAddress}>
                    {order.shippingAddress.houseAddress}, {order.shippingAddress.area}, {order.shippingAddress.city}
                  </p>
                </div>
              </div>
            </div>

            {/* Financial aggregates & manual workflow actions */}
            <div className="text-right flex flex-col justify-between items-end md:w-64 shrink-0 border-t md:border-t-0 md:border-l border-zinc-900 pt-4 md:pt-0 md:pl-5">
              <div className="mb-4">
                <span className="text-[10px] uppercase text-zinc-500 font-mono block">Order Net Cost:</span>
                <span className="text-lg font-black font-mono text-white">৳{order.totalAmount.toLocaleString()}</span>
                <div className="flex items-center space-x-1 justify-end text-[10px] text-[#D4AF37] mt-0.5">
                  <CreditCard size={11} />
                  <span className="font-semibold">{order.paymentMethod}</span>
                </div>
              </div>

              {/* Unified standard actions for Order Management (Confirm, Cancel, Mark Processing, Shipped, Delivered) */}
              <div className="space-y-1.5 w-full">
                <span className="block text-[8px] uppercase text-zinc-500 tracking-wider font-mono text-center md:text-right">MANAGE ORDER STATE:</span>
                
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-1 w-full shrink-0">
                  {/* Confirm Order */}
                  <button
                    onClick={() => handleUpdateStatus(order.id, 'Processing')}
                    className="bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-black font-extrabold text-[8px] py-1.5 rounded uppercase tracking-wider font-mono cursor-pointer transition border border-emerald-500/20 text-center"
                    title="Confirm order status"
                  >
                    Confirm
                  </button>

                  {/* Cancel Order */}
                  <button
                    onClick={() => handleUpdateStatus(order.id, 'Cancelled')}
                    className="bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white font-extrabold text-[8px] py-1.5 rounded uppercase tracking-wider font-mono cursor-pointer transition border border-red-500/20 text-center"
                    title="Cancel order status"
                  >
                    Cancel
                  </button>

                  {/* Mark as Processing */}
                  <button
                    onClick={() => handleUpdateStatus(order.id, 'Processing')}
                    className="bg-amber-500/10 hover:bg-amber-500 text-amber-400 hover:text-black font-extrabold text-[8px] py-1.5 rounded uppercase tracking-wider font-mono cursor-pointer transition border border-amber-500/20 text-center"
                    title="Mark order as Processing"
                  >
                    Processing
                  </button>

                  {/* Mark as Shipped */}
                  <button
                    onClick={() => handleUpdateStatus(order.id, 'Shipped')}
                    className="bg-indigo-500/10 hover:bg-indigo-500 text-indigo-400 hover:text-white font-extrabold text-[8px] py-1.5 rounded uppercase tracking-wider font-mono cursor-pointer transition border border-indigo-500/20 text-center"
                    title="Mark order as Shipped"
                  >
                    Shipped
                  </button>

                  {/* Mark as Delivered */}
                  <button
                    onClick={() => handleUpdateStatus(order.id, 'Delivered')}
                    className="bg-green-500/10 hover:bg-green-500 text-green-400 hover:text-black font-extrabold text-[8px] py-1.5 rounded uppercase tracking-wider font-mono cursor-pointer transition border border-green-500/20 text-center"
                    title="Mark order as Delivered"
                  >
                    Delivered
                  </button>

                  {/* Return Order */}
                  <button
                    onClick={() => handleUpdateStatus(order.id, 'Returned')}
                    className="bg-purple-500/10 hover:bg-purple-500 text-purple-400 hover:text-white font-extrabold text-[8px] py-1.5 rounded uppercase tracking-wider font-mono cursor-pointer transition border border-purple-500/20 text-center"
                    title="Return order back to Inventory"
                  >
                    Returned
                  </button>
                </div>

                {order.trackingCode && (
                  <span className="text-[9px] font-mono text-zinc-500 block text-center md:text-right mt-1 uppercase select-all">
                    Courier Tracking SKU: {order.trackingCode}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}

        {currentDisplayOrders.length === 0 && (
          <div className="p-16 text-center text-zinc-550 bg-zinc-950 border border-zinc-900 rounded-xl space-y-3">
            <Clock className="text-zinc-500 mx-auto" size={32} />
            <p className="font-bold text-sm">No matched logs currently in this pipeline.</p>
            <p className="text-xs text-zinc-500 max-w-xs mx-auto">Orders will automatically filter into this viewport as customer checkouts matching these pipelines occur.</p>
          </div>
        )}
      </div>
    </div>
  );
};
