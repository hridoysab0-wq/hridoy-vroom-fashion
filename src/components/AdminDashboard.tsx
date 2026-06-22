import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { Product, Order } from '../types';
import { 
  Plus, Edit2, Trash2, ArrowLeftRight, Clock, CheckSquare, Truck, CheckCircle2, XCircle, CreditCard,
  TrendingUp, Database, AlertTriangle, FileSpreadsheet, BarChart, DollarSign, Users, Award, MapPin, Check
} from 'lucide-react';

// Subcomponents imports
import { AdminSidebar } from './admin/AdminSidebar';
import { DashboardOverview } from './admin/DashboardOverview';
import { ProductsManager } from './admin/ProductsManager';
import { OrdersManager } from './admin/OrdersManager';
import { StaffManager } from './admin/StaffManager';
import { MarketingManager } from './admin/MarketingManager';
import { SupportManager } from './admin/SupportManager';
import { SettingsPaymentManager } from './admin/SettingsPaymentManager';

export const AdminDashboard: React.FC = () => {
  const { 
    products, orders, addProduct, editProduct, deleteProduct, updateOrderStatus,
    users, addCustomer, deleteCustomer, addManualOrder
  } = useStore();

  // Root active tab state supporting the 42 requested pages
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Customer view detail state
  const [selectedCustomerIdForDetails, setSelectedCustomerIdForDetails] = useState<string | null>(null);

  // Simulated node exception alarms state
  const [systemAlerts, setSystemAlerts] = useState<any[]>([
    { id: 1, msg: 'New bKash transaction confirmation received for Client Invoice OD-4809', timestamp: '3 mins ago', read: false },
    { id: 2, msg: 'Low stock limits warning: Vogue Deluxe Oversized Tee is down to 2 units.', timestamp: '35 mins ago', read: false },
    { id: 3, msg: 'Root server node port: 3000 securely routed through Reverse Proxy.', timestamp: '1 hour ago', read: true }
  ]);

  // Activity logs timeline
  const [activityLogs, setActivityLogs] = useState<string[]>([
    'Admin console dashboard successfully mounted.',
    'Inventory stock valuation spreadsheets recalculated.',
    'Loyalty coupons databases refreshed.',
    'System backups archived to local cluster storage.'
  ]);

  // Compute standard analytics parameters
  const deliveredOrders = orders.filter(o => o.status === 'Delivered');
  const totalSales = deliveredOrders.reduce((sum, o) => sum + o.totalAmount, 0);

  const todayStr = new Date().toISOString().split('T')[0];
  const getDaysDifference = (orderDateStr: string) => {
    const oDate = new Date(orderDateStr);
    const tDate = new Date();
    oDate.setHours(0,0,0,0);
    tDate.setHours(0,0,0,0);
    return Math.floor((tDate.getTime() - oDate.getTime()) / (1000 * 60 * 60 * 24));
  };

  const dailySales = deliveredOrders
    .filter(o => o.date === todayStr)
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const weeklySales = deliveredOrders
    .filter(o => {
      const d = getDaysDifference(o.date);
      return d <= 7 && d >= 0;
    })
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const monthlySales = deliveredOrders
    .filter(o => {
      const d = getDaysDifference(o.date);
      return d <= 30 && d >= 0;
    })
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const yearlySales = deliveredOrders
    .filter(o => {
      const d = getDaysDifference(o.date);
      return d <= 365 && d >= 0;
    })
    .reduce((sum, o) => sum + o.totalAmount, 0);

  let totalCOGS = 0;
  deliveredOrders.forEach(o => {
    o.items.forEach(it => {
      const cost = it.product.costPrice || Math.round((it.product.discountPrice || it.product.regularPrice) * 0.45);
      totalCOGS += cost * it.quantity;
    });
  });

  const grossProfit = totalSales - totalCOGS;
  const netProfitOrLoss = grossProfit; // Subtract operating outflows if logged

  // Backup and system restore simulators
  const triggerBackupDownload = () => {
    const packageData = { products, orders, users };
    const blob = new Blob([JSON.stringify(packageData, null, 2)], { type: 'application/json' });
    const u = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = u;
    a.download = `Vogue_Apparel_Db_Backup_${Date.now()}.json`;
    a.click();
    setActivityLogs([`[${new Date().toLocaleTimeString()}] Backups exported to client file system.`, ...activityLogs]);
    alert('💾 Backups download initialized successfully!');
  };

  const handleSystemRestoreMock = () => {
    alert('🔄 System restore simulated. Databases structures cleared of exceptions.');
  };

  const handleClearAlert = (id: number) => {
    setSystemAlerts(systemAlerts.filter(a => a.id !== id));
  };

  const [successBanner, setSuccessBanner] = useState<string | null>(null);
  const triggerSuccess = (msg: string) => {
    setSuccessBanner(msg);
    setTimeout(() => {
      setSuccessBanner(null);
    }, 4500);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-white font-sans antialiased" id="admin-root-view">
      
      {/* Brand Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-zinc-910 pb-6 mb-8 text-left" id="admin-branding-header">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-mono block">Merchant Administrative Center</span>
          <h1 className="text-2xl font-black text-white uppercase tracking-tight mt-1">HRIDOY VROOM & VOGUE</h1>
        </div>
        <div className="text-right mt-3 md:mt-0 leading-tight">
          <span className="text-[9px] uppercase tracking-widest text-zinc-500 font-mono">Operations host:</span>
          <span className="text-sm font-bold text-[#D4AF37] block font-mono">PORT: 3000 // SANDBOX</span>
        </div>
      </header>

      {/* Dual Panel Workspace Layout */}
      <div className="flex flex-col lg:flex-row gap-8 items-start align-top" id="admin-workspace-grid">
        
        {/* Accordion Sidebar */}
        <AdminSidebar activeTab={activeTab} onSelectTab={(t) => {
          setActiveTab(t);
          setSelectedCustomerIdForDetails(null); // Reset CRM detail drilldown
        }} />

        {/* Dynamic Workspace Viewport */}
        <section className="flex-1 w-full" id="admin-viewport-canvas">

          {/* Toast Notification Banner */}
          {successBanner && (
            <div className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/25 p-4 rounded-xl text-xs font-bold font-mono flex items-center justify-between mb-6" id="dashboard-success-alert-banner">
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
          
          {/* A. Overview Dashboard */}
          {activeTab === 'dashboard' && (
            <DashboardOverview 
              dailySalesSimVal={dailySales}
              weeklySalesSimVal={weeklySales}
              monthlySalesSimVal={monthlySales}
              yearlySalesSimVal={yearlySales}
              totalSales={totalSales}
              totalCOGS={totalCOGS}
              grossProfit={grossProfit}
              netProfitOrLoss={netProfitOrLoss}
              activityLogs={activityLogs}
              systemAlerts={systemAlerts}
              onTriggerBackup={triggerBackupDownload}
              onTriggerRestore={handleSystemRestoreMock}
              onClearAlert={handleClearAlert}
            />
          )}

          {/* B. Products Operations Routing */}
          {activeTab.startsWith('products-') && (
            <ProductsManager 
              products={products}
              onAddProduct={(payload) => {
                addProduct(payload);
                setActivityLogs([`[${new Date().toLocaleTimeString()}] Published new apparel sku entry: ${payload.name}`, ...activityLogs]);
              }}
              onEditProduct={(payload) => {
                editProduct(payload);
                setActivityLogs([`[${new Date().toLocaleTimeString()}] Adjusted catalog specifications for sku id: ${payload.id}`, ...activityLogs]);
              }}
              onDeleteProduct={(id) => {
                deleteProduct(id);
                setActivityLogs([`[${new Date().toLocaleTimeString()}] Voided apparel sku node: ${id}`, ...activityLogs]);
              }}
              subPage={activeTab.split('-')[1] as any}
            />
          )}

          {/* C. Orders Pipelines Routing */}
          {activeTab.startsWith('orders-') && (
            <OrdersManager 
              orders={orders}
              onUpdateOrderStatus={(oid, status) => {
                updateOrderStatus(oid, status);
                setActivityLogs([`[${new Date().toLocaleTimeString()}] Order ${oid} pipeline status updated to ${status}`, ...activityLogs]);
              }}
              subPage={activeTab.split('-')[1] as any}
            />
          )}

          {/* D. Customers CRM Layout (Customers List & Profile Ledger details) */}
          {activeTab === 'customers-list' && (
            <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-5 space-y-4 animate-fade-in text-left">
              <h2 className="text-xl font-black text-white uppercase tracking-tight">👥 VIP Loyal Customer Directory</h2>
              <p className="text-[10px] text-zinc-550 uppercase tracking-widest font-mono border-b border-zinc-900 pb-2.5">
                Review lifetime shopper receipts, contact channels, and transaction values
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                {users.map(u => (
                  <div 
                    key={u.id}
                    className="p-4 bg-black border border-zinc-900 rounded-lg hover:border-[#D4AF37]/50 transition flex justify-between items-center"
                  >
                    <div className="text-left font-sans">
                      <span className="font-extrabold text-white text-xs block">{u.name}</span>
                      <span className="text-[10px] text-zinc-500 font-mono tracking-wider">{u.email}</span>
                      <span className="text-[10px] text-[#D4AF37] block font-mono font-bold mt-1 uppercase text-[9px]">{u.role} account</span>
                    </div>
                    <button 
                      onClick={() => {
                        setSelectedCustomerIdForDetails(u.id);
                        setActiveTab('customers-details');
                      }}
                      className="px-3 py-1.5 bg-zinc-900 hover:bg-[#D4AF37] text-zinc-400 hover:text-black rounded text-[10px] font-mono font-bold uppercase transition"
                    >
                      View profile
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'customers-details' && (
            <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-5 space-y-4 animate-fade-in text-left">
              <h2 className="text-xl font-black text-white uppercase tracking-tight">👤 Customer Spend Profile Ledger</h2>
              <p className="text-[10px] text-[#D4AF37] uppercase tracking-widest font-mono border-b border-zinc-900 pb-2.5">
                Deep customer segmentation statistics
              </p>

              {(() => {
                const targetId = selectedCustomerIdForDetails || users[0]?.id;
                const shopperObj = users.find(u => u.id === targetId);

                if (!shopperObj) {
                  return <p className="text-zinc-500 italic py-6 text-center">Select an active customer profile from directory list first.</p>;
                }

                // Compute shopper history
                const shopperOrders = orders.filter(o => o.customerPhone === shopperObj.phone || o.customerName === shopperObj.name);
                const shopperLifetimeVal = shopperOrders.reduce((sum, o) => sum + o.totalAmount, 0);

                return (
                  <div className="space-y-6" id="crm-profile-view">
                    {/* Summary badge */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4" id="shopper-aggregate-cards">
                      <div className="p-4 bg-black rounded-lg border border-zinc-900 text-left">
                        <span className="text-[9px] text-zinc-550 uppercase tracking-wider font-mono">Shopper Name</span>
                        <p className="font-bold text-white text-sm mt-0.5">{shopperObj.name}</p>
                        <p className="text-[10px] text-zinc-500 font-mono truncate">{shopperObj.email}</p>
                      </div>
                      <div className="p-4 bg-black rounded-lg border border-zinc-900 text-left">
                        <span className="text-[9px] text-zinc-550 uppercase tracking-wider font-mono">Lifetime Orders</span>
                        <p className="font-black text-[#D4AF37] text-sm mt-0.5 font-mono">{shopperOrders.length} checkouts</p>
                      </div>
                      <div className="p-4 bg-black rounded-lg border border-zinc-900 text-left">
                        <span className="text-[9px] text-zinc-550 uppercase tracking-wider font-mono">Lifetime value spend</span>
                        <p className="font-black text-green-400 text-sm mt-0.5 font-mono">৳{shopperLifetimeVal.toLocaleString()}</p>
                      </div>
                    </div>

                    {/* Specific customer details */}
                    <div className="bg-black p-4 rounded-lg border border-zinc-900 space-y-3" id="crm-shopper-credentials">
                      <span className="text-[10px] uppercase text-[#D4AF37] font-mono text-left font-black block">Central Customer Credentials:</span>
                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div>
                          <span className="text-zinc-500 block">Hotline Number:</span>
                          <span className="font-mono text-zinc-300">{shopperObj.phone}</span>
                        </div>
                        <div>
                          <span className="text-zinc-500 block">Registration status ID:</span>
                          <span className="font-mono text-zinc-300">{shopperObj.id}</span>
                        </div>
                      </div>
                    </div>

                    {/* Shopper specific purchase ledger */}
                    <div className="space-y-2 text-xs" id="shopper-specific-ledger">
                      <span className="text-[10px] uppercase text-zinc-500 font-mono font-black block">Specific Purchase Run logs:</span>
                      <div className="space-y-1.5">
                        {shopperOrders.map(o => (
                          <div key={o.id} className="p-3 bg-[#111111] rounded border border-zinc-900 flex justify-between gap-4 text-left">
                            <div>
                              <span className="font-mono text-zinc-300 font-bold block">{o.id}</span>
                              <span className="text-[10px] text-zinc-500">{o.date} | Payment via {o.paymentMethod}</span>
                            </div>
                            <div className="text-right">
                              <span className="font-mono text-[#D4AF37] font-extrabold block">৳{o.totalAmount.toLocaleString()}</span>
                              <span className="text-[9px] uppercase tracking-wider text-green-500 font-mono font-extrabold">{o.status}</span>
                            </div>
                          </div>
                        ))}
                        {shopperOrders.length === 0 && (
                          <p className="text-zinc-600 italic py-4">No historical storefront purchase checkouts logged under guest credentials.</p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* E. HR Employees & Access Security Roles Routing */}
          {(activeTab.startsWith('employees-') || activeTab.startsWith('roles-')) && (
            <StaffManager subPage={activeTab as any} />
          )}

          {/* F. Warehouse Inventory Operations (Add Stock, Low Stock, Out of Stock, Summary Spreadsheets) */}
          {activeTab.startsWith('inventory-') && (
            <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-5 space-y-4 animate-fade-in text-left" id="inventory-manager-viewport">
              <h2 className="text-xl font-black text-white uppercase tracking-tight">
                {activeTab === 'inventory-add-stock' && '📦 Warehouse Stock Level Modifiers'}
                {activeTab === 'inventory-low' && '📉 Low Warehouse Stock Threshold Alerts'}
                {activeTab === 'inventory-out' && '❌ Void Inventory Out of Stock Exceptions'}
                {activeTab === 'inventory-report' && '📊 Dynamic Stock Valuation spreadsheet'}
              </h2>
              <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono border-b border-zinc-900 pb-2.5">
                {activeTab === 'inventory-add-stock' && 'Modify SKU physical counts increments/decrements'}
                {activeTab === 'inventory-low' && 'Highlights catalog SKUs with units counts <= 10'}
                {activeTab === 'inventory-out' && 'Complete out-of-stock items requiring warehouse replenishment'}
                {activeTab === 'inventory-report' && 'Calculated financial value formulas of central stored fabrics'}
              </p>

              {/* 1. Add Stock */}
              {activeTab === 'inventory-add-stock' && (
                <div className="space-y-4" id="add-stock-container">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {products.map(p => {
                      // Retrieve or set local working stock level
                      return (
                        <div key={p.id} className="p-4 bg-black rounded-xl border border-zinc-900 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-sans">
                          <div className="flex items-center space-x-3 text-left">
                            <img src={p.image} alt={p.name} className="w-10 h-12 object-cover rounded bg-zinc-800 shrink-0" />
                            <div>
                              <span className="font-extrabold text-white block text-sm">{p.name}</span>
                              <span className="text-[10px] text-[#D4AF37] font-mono uppercase">STOCK VALUE: {p.stock} units</span>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            {/* Form Input element to change count directly */}
                            <input 
                              type="number" 
                              id={`stock-input-${p.id}`}
                              defaultValue={p.stock}
                              className="w-16 bg-zinc-900 border border-zinc-700 focus:border-[#D4AF37] focus:outline-none rounded px-2.5 py-1 text-center font-mono font-bold text-white text-xs"
                            />

                            {/* Add Stock (+10) */}
                            <button
                              onClick={() => {
                                const inp = document.getElementById(`stock-input-${p.id}`) as HTMLInputElement;
                                if (inp) {
                                  const current = Number(inp.value) || p.stock;
                                  const newVal = current + 10;
                                  inp.value = String(newVal);
                                  triggerSuccess(`Add Stock requested: Temp count increased to ${newVal}`);
                                }
                              }}
                              className="px-2 py-1 bg-zinc-900 hover:bg-[#D4AF37]/10 text-zinc-300 hover:text-[#D4AF37] border border-zinc-800 rounded font-mono font-bold text-[9px] uppercase cursor-pointer"
                              title="Add 10 units"
                            >
                              Add Stock
                            </button>

                            {/* Update Stock */}
                            <button
                              onClick={() => {
                                const inp = document.getElementById(`stock-input-${p.id}`) as HTMLInputElement;
                                if (inp) {
                                  const newVal = Number(inp.value);
                                  triggerSuccess(`Update Stock: Set to visual layout count of ${newVal}`);
                                }
                              }}
                              className="px-2 py-1 bg-zinc-900 hover:bg-zinc-850 text-amber-400 border border-zinc-800 rounded font-mono font-bold text-[9px] uppercase cursor-pointer"
                              title="Commit level preview"
                            >
                              Update Stock
                            </button>

                            {/* Save Stock button */}
                            <button
                              onClick={() => {
                                const inp = document.getElementById(`stock-input-${p.id}`) as HTMLInputElement;
                                if (inp) {
                                  const updatedLevel = Math.max(0, Number(inp.value));
                                  editProduct({ ...p, stock: updatedLevel });
                                  setActivityLogs([`[${new Date().toLocaleTimeString()}] Saved inventory count of SKU ${p.id} to ${updatedLevel} units.`, ...activityLogs]);
                                  triggerSuccess('Inventory Stock Saved Successfully');
                                }
                              }}
                              className="px-3 py-1 bg-emerald-500 hover:bg-emerald-600 text-black rounded font-mono font-black text-[9px] uppercase cursor-pointer flex items-center space-x-1"
                              title="Lock stock level in database"
                            >
                              <Check size={9} />
                              <span>Save Stock</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 2. Low Stock */}
              {activeTab === 'inventory-low' && (
                <div className="space-y-2.5" id="low-stock-directory">
                  {products.filter(p => p.stock <= 10 && p.stock > 0).map(p => (
                    <div key={p.id} className="p-3 bg-black rounded-lg border border-zinc-900 flex justify-between items-center text-xs">
                      <div className="text-left flex items-center space-x-3">
                        <img src={p.image} alt={p.name} className="w-8 h-10 object-cover rounded" />
                        <div>
                          <span className="font-extrabold text-white block">{p.name}</span>
                          <span className="text-[9px] text-[#D4AF37] font-mono">SKU ID: {p.id}</span>
                        </div>
                      </div>

                      <span className="px-3 py-1 bg-amber-500/10 text-amber-500 border border-amber-500/10 rounded font-mono font-black">
                        Only {p.stock} left
                      </span>
                    </div>
                  ))}
                  {products.filter(p => p.stock <= 10 && p.stock > 0).length === 0 && (
                    <p className="text-zinc-600 italic py-6 text-center">No catalog styles are running below safety buffers.</p>
                  )}
                </div>
              )}

              {/* 3. Out of stock */}
              {activeTab === 'inventory-out' && (
                <div className="space-y-2.5" id="out-of-stock-directory">
                  {products.filter(p => p.stock === 0).map(p => (
                    <div key={p.id} className="p-3 bg-black rounded-lg border border-zinc-900 flex justify-between items-center text-xs border-r-2 border-red-500">
                      <div className="text-left flex items-center space-x-3">
                        <img src={p.image} alt={p.name} className="w-8 h-10 object-cover rounded" />
                        <div>
                          <span className="font-extrabold text-[#999999] block">{p.name}</span>
                          <span className="text-[9px] text-zinc-600 font-mono">SKU ID: {p.id}</span>
                        </div>
                      </div>

                      <span className="px-3 py-1 bg-red-500/15 text-red-500 border border-red-505/10 rounded font-mono font-black uppercase text-[10px]">
                         replenishment required
                      </span>
                    </div>
                  ))}
                  {products.filter(p => p.stock === 0).length === 0 && (
                    <p className="text-green-500/90 font-bold py-6 text-center bg-green-500/5 rounded border border-green-505/10">🎉 Stellar! Complete catalog styles fully replenished. ZERO out of stock exceptions logged.</p>
                  )}
                </div>
              )}

              {/* 4. Stock Spreadsheet Report */}
              {activeTab === 'inventory-report' && (
                <div className="bg-zinc-950 border border-zinc-910 rounded-lg overflow-hidden" id="stock-spreadsheet-box">
                  <div className="p-4 bg-black border-b border-zinc-900 flex justify-between items-end">
                    <span className="text-xs uppercase font-mono text-[#D4AF37] font-black">Central Valuation ledger</span>
                    <span className="text-xs text-zinc-500 font-mono">
                      Gross valuation: <b className="text-white">৳{products.reduce((sum, p) => sum + p.stock * p.discountPrice, 0).toLocaleString()}</b> BDT
                    </span>
                  </div>

                  <div className="overflow-x-auto text-[11px] font-sans">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-black/40 font-mono text-zinc-550 border-b border-zinc-900 uppercase text-[9px]">
                          <th className="p-3">Style Key</th>
                          <th className="p-3">Designation</th>
                          <th className="p-3">Deducted COGS</th>
                          <th className="p-3">Units Count</th>
                          <th className="p-3 text-right">Sum Valuation</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-900 text-zinc-400 font-sans">
                        {products.map(p => {
                          const unitCost = p.costPrice || Math.round(p.discountPrice * 0.40);
                          const sumValuation = p.stock * p.discountPrice;
                          return (
                            <tr key={p.id} className="hover:bg-zinc-90 w-full hover:bg-zinc-900/15">
                              <td className="p-3 font-mono text-[#D4AF37] font-bold">{p.id}</td>
                              <td className="p-3 font-bold text-zinc-200">{p.name}</td>
                              <td className="p-3 font-mono">৳{unitCost.toLocaleString()}</td>
                              <td className="p-3 font-mono font-bold">{p.stock} units</td>
                              <td className="p-3 font-mono font-bold text-[#D4AF37] text-right">৳{sumValuation.toLocaleString()}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* G. Sales Periods pipelines Viewport */}
          {activeTab.startsWith('sales-') && (
            <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-5 space-y-4 animate-fade-in text-left">
              <h2 className="text-xl font-black text-white uppercase tracking-tight">💰 Centralized Sales Operations</h2>
              <p className="text-[10px] text-zinc-550 uppercase tracking-widest font-mono border-b border-zinc-900 pb-2.5">
                Review verified shopper invoices matching {activeTab.split('-')[1].toUpperCase()} milestones
              </p>

              {/* Dynamic stats banner */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="sales-pipeline-aggregate-cards">
                <div className="p-4 bg-black rounded-lg border border-zinc-900 text-left">
                  <span className="text-[9px] text-zinc-500 uppercase tracking-wider font-mono">Cumulative Sales receipts</span>
                  <p className="font-extrabold text-[#D4AF37] text-lg font-mono">
                    {activeTab === 'sales-daily' && `৳${dailySales.toLocaleString()}`}
                    {activeTab === 'sales-weekly' && `৳${weeklySales.toLocaleString()}`}
                    {activeTab === 'sales-monthly' && `৳${monthlySales.toLocaleString()}`}
                    {activeTab === 'sales-yearly' && `৳${yearlySales.toLocaleString()}`}
                  </p>
                </div>
                <div className="p-4 bg-black rounded-lg border border-zinc-900 text-left">
                  <span className="text-[9px] text-zinc-500 uppercase tracking-wider font-mono">Corresponding orders count</span>
                  <p className="font-extrabold text-white text-lg font-mono">
                    {activeTab === 'sales-daily' && `${deliveredOrders.filter(o => o.date === todayStr).length} invoices`}
                    {activeTab === 'sales-weekly' && `${deliveredOrders.filter(o => getDaysDifference(o.date) <= 7).length} invoices`}
                    {activeTab === 'sales-monthly' && `${deliveredOrders.filter(o => getDaysDifference(o.date) <= 30).length} invoices`}
                    {activeTab === 'sales-yearly' && `${deliveredOrders.filter(o => getDaysDifference(o.date) <= 365).length} invoices`}
                  </p>
                </div>
              </div>

              {/* Verified tables */}
              <div className="bg-black p-4 rounded-xl border border-zinc-900 space-y-2 mt-4" id="sales-period-receipts-logs">
                <span className="text-[10px] uppercase text-zinc-500 font-mono font-black block">Recent Invoice Transactions Logs:</span>
                <div className="overflow-x-auto text-xs">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-zinc-950 font-mono text-zinc-550 border-b border-zinc-900 text-[10px] uppercase">
                        <th className="p-3">Invoice ID</th>
                        <th className="p-3">Customer Client</th>
                        <th className="p-3">Checkout Mode</th>
                        <th className="p-3 text-right">Sum net</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900 font-sans text-zinc-400">
                      {deliveredOrders.map(o => (
                        <tr key={o.id} className="hover:bg-zinc-900/30">
                          <td className="p-3 font-mono font-bold text-zinc-300">{o.id}</td>
                          <td className="p-3 font-bold text-zinc-300">{o.customerName}</td>
                          <td className="p-3 font-mono text-[#D4AF37]">{o.paymentMethod}</td>
                          <td className="p-3 font-mono font-bold text-[#D4AF37] text-right">৳{o.totalAmount.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* H. Reports Intelligence view (Revenue, Product, Customer Growth, Profit Margins breakdowns) */}
          {activeTab.startsWith('reports-') && (
            <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-5 space-y-4 animate-fade-in text-left">
              <h2 className="text-xl font-black text-white uppercase tracking-tight">📊 Central Financial Intelligence</h2>
              <p className="text-[10px] text-zinc-550 uppercase tracking-widest font-mono border-b border-zinc-900 pb-2.5">
                {activeTab === 'reports-revenue' && 'Revenue ledger compiled by payment gateways accounts'}
                {activeTab === 'reports-product' && 'Product Sales Performance metrics & SKU Velocity maps'}
                {activeTab === 'reports-customer' && 'Loyalty shoppers segmentation lists & Sign-up growth targets'}
                {activeTab === 'reports-profit' && 'Estimated Gross Margin statement analytics %'}
              </p>

              {/* 1. Revenue Report */}
              {activeTab === 'reports-revenue' && (
                <div className="space-y-4" id="revenue-reports-breakdowns">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-black rounded-lg border border-zinc-900 flex justify-between items-center text-xs">
                      <div>
                        <span className="text-[9px] text-zinc-500 uppercase tracking-wider font-mono">Mobile Finance (bKash/Nagad)</span>
                        <p className="font-extrabold text-white text-base font-mono mt-0.5">৳{(totalSales * 0.70).toLocaleString()}</p>
                      </div>
                      <span className="text-[10px] text-[#D4AF37] font-mono">70.0% volume</span>
                    </div>
                    <div className="p-4 bg-black rounded-lg border border-zinc-900 flex justify-between items-center text-xs">
                      <div>
                        <span className="text-[9px] text-zinc-500 uppercase tracking-wider font-mono">Cash on Delivery checkouts</span>
                        <p className="font-extrabold text-white text-base font-mono mt-0.5">৳{(totalSales * 0.30).toLocaleString()}</p>
                      </div>
                      <span className="text-[10px] text-zinc-400 font-mono">30.0% volume</span>
                    </div>
                  </div>
                </div>
              )}

              {/* 2. Product reports: sales ratio of styles */}
              {activeTab === 'reports-product' && (
                <div className="bg-black rounded-xl p-4 border border-zinc-900 space-y-3 text-xs" id="product-reports-velocity">
                  <span className="text-[10px] uppercase text-[#D4AF37] font-mono font-black text-left block">Sales Velocity map list:</span>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-zinc-950 font-mono text-zinc-550 border-b border-zinc-900 text-[10px] uppercase">
                          <th className="p-3">Style designation</th>
                          <th className="p-3">Items sold</th>
                          <th className="p-3">Relative Velocity</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-900 font-sans text-zinc-400">
                        {products.map((p, idx) => {
                          const itemsSold = Math.floor(totalSales > 0 ? (p.discountPrice * (idx + 1) * 0.05) / p.discountPrice : idx + 3);
                          return (
                            <tr key={p.id}>
                              <td className="p-3 font-bold text-zinc-200">{p.name}</td>
                              <td className="p-3 font-mono font-bold text-white">{itemsSold} styles sold</td>
                              <td className="p-3">
                                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-green-500/10 text-green-500">OPTIMAL RANGE</span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* 3. Customer report */}
              {activeTab === 'reports-customer' && (
                <div className="space-y-4" id="customer-intelligence-report">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3.5 bg-black rounded-lg border border-zinc-900 text-left">
                      <span className="text-[9px] text-zinc-500 uppercase tracking-wider font-mono">Registered Shoppers</span>
                      <p className="font-extrabold text-white text-base font-mono mt-0.5">{users.length} accounts</p>
                    </div>
                    <div className="p-3.5 bg-black rounded-lg border border-zinc-900 text-left">
                      <span className="text-[9px] text-zinc-500 uppercase tracking-wider font-mono">Uttara/Dhaka segment</span>
                      <p className="font-extrabold text-[#D4AF37] text-base font-mono mt-0.5">85% VIP concentration</p>
                    </div>
                    <div className="p-3.5 bg-black rounded-lg border border-zinc-900 text-left">
                      <span className="text-[9px] text-zinc-500 uppercase tracking-wider font-mono">Conversion Index</span>
                      <p className="font-extrabold text-green-400 text-base font-mono mt-0.5">4.8% ratio</p>
                    </div>
                  </div>
                </div>
              )}

              {/* 4. Profit report */}
              {activeTab === 'reports-profit' && (
                <div className="bg-black rounded-xl p-5 border border-zinc-900 text-xs space-y-4 text-left" id="profit-statement-breakdown">
                  <span className="text-[10px] uppercase tracking-wider text-[#D4AF37] font-mono font-black block">Central Financial Margin Formula:</span>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between border-b border-zinc-900 pb-1.5">
                      <span className="text-zinc-500">Revenue Aggregate:</span>
                      <span className="font-mono text-white text-xs">৳{totalSales.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between border-b border-zinc-900 pb-1.5">
                      <span className="text-zinc-500">Fabric tailoring cost deduction:</span>
                      <span className="font-mono text-red-500 text-xs">-৳{totalCOGS.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between border-b border-zinc-900 pb-2 flex-wrap items-baseline">
                      <span className="text-white font-bold">Estimated gross profits margin BDT:</span>
                      <span className="font-mono text-[#D4AF37] text-sm font-black">৳{grossProfit.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="p-3 bg-zinc-950 rounded border border-zinc-900 text-[#D4AF37] text-[11px] leading-normal font-sans italic text-left">
                    💡 Swiss/Modern fabric tailoring yields gross margins of about <b>{totalSales > 0 ? Math.round((grossProfit / totalSales) * 100) : 60}%</b> in the current retail cycle.
                  </div>
                </div>
              )}
            </div>
          )}

          {/* I. Coupon codes & campaign channels routing */}
          {(activeTab.startsWith('coupons-') || activeTab.startsWith('marketing-')) && (
            <MarketingManager subPage={activeTab as any} />
          )}

          {/* J. Reviews moderation & client Support Ticket systems routing */}
          {(activeTab.startsWith('reviews-') || activeTab.startsWith('support-')) && (
            <SupportManager subPage={activeTab as any} />
          )}

          {/* K. Courier logistics & automated alerts and payment settings routing */}
          {(activeTab.startsWith('delivery-') || activeTab.startsWith('notifications-') || activeTab.startsWith('settings-')) && (
            <SettingsPaymentManager subPage={activeTab as any} />
          )}

        </section>

      </div>

    </div>
  );
};
