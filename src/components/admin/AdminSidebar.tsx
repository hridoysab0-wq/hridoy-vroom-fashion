import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  BarChart, Package, ShoppingCart, Users, Play, Plus, Trash2, Edit2, 
  X, Check, AlertTriangle, TrendingUp, DollarSign, Wallet, Percent, 
  HelpCircle, Sparkles, Sliders, Settings, Shield, Bell, FileText, 
  Image as ImageIcon, RefreshCw, Key, ShieldAlert, CreditCard, Send, 
  Lock, Phone, Mail, Globe, Share2, Database, Download, Upload, CheckCircle, Flame,
  FileSpreadsheet, MessageSquare, Truck, Calendar, MapPin, Star, ThumbsUp, ChevronDown, ChevronUp, UserCheck, UserX,
  Clock, CheckSquare, CheckCircle2, XCircle, ArrowLeftRight, Ticket
} from 'lucide-react';

interface SidebarCategory {
  title: string;
  icon: React.ReactNode;
  items: { id: string; label: string; icon: React.ReactNode }[];
}

interface AdminSidebarProps {
  activeTab: string;
  onSelectTab: (tabId: string) => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ activeTab, onSelectTab }) => {
  const { language, t } = useStore();
  // Collapsible toggle states for folders
  const [collapsed, setCollapsed] = useState<{ [key: string]: boolean }>({
    products: false,
    orders: false,
    customers: false,
    employees: true,
    roles: true,
    inventory: false,
    sales: true,
    reports: true,
    coupons: true,
    marketing: true,
    reviews: true,
    support: true,
    delivery: true,
    notifications: true,
    settings: true
  });

  const toggleCollapse = (folder: string) => {
    setCollapsed(prev => ({ ...prev, [folder]: !prev[folder] }));
  };

  const menuGroups: { key: string; title: string; icon: React.ReactNode; items: { id: string; label: string; icon: React.ReactNode }[] }[] = [
    {
      key: 'products',
      title: '📦 Products',
      icon: <Package size={14} />,
      items: [
        { id: 'products-list', label: 'All Apparels', icon: <Package size={12} /> },
        { id: 'products-add', label: 'Add Product', icon: <Plus size={12} /> },
        { id: 'products-edit', label: 'Edit Product', icon: <Edit2 size={12} /> },
        { id: 'products-delete', label: 'Delete Product', icon: <Trash2 size={12} /> }
      ]
    },
    {
      key: 'orders',
      title: '🛒 Orders',
      icon: <ShoppingCart size={14} />,
      items: [
        { id: 'orders-all', label: 'All Orders', icon: <ShoppingCart size={12} /> },
        { id: 'orders-pending', label: 'Pending Orders', icon: <Clock size={12} className="text-blue-400" /> },
        { id: 'orders-confirmed', label: 'Confirmed Orders', icon: <CheckSquare size={12} className="text-amber-400" /> },
        { id: 'orders-shipped', label: 'Shipped Orders', icon: <Truck size={12} className="text-indigo-400" /> },
        { id: 'orders-delivered', label: 'Delivered Orders', icon: <CheckCircle2 size={12} className="text-green-400" /> },
        { id: 'orders-cancelled', label: 'Cancelled Orders', icon: <XCircle size={12} className="text-red-400" /> },
        { id: 'orders-returned', label: 'Returned Orders', icon: <ArrowLeftRight size={12} className="text-purple-400" /> }
      ]
    },
    {
      key: 'customers',
      title: '👥 Customers',
      icon: <Users size={14} />,
      items: [
        { id: 'customers-list', label: 'Customer List', icon: <Users size={12} /> },
        { id: 'customers-details', label: 'Customer Details', icon: <FileText size={12} /> }
      ]
    },
    {
      key: 'employees',
      title: '👨‍💼 Employees',
      icon: <UserCheck size={14} />,
      items: [
        { id: 'employees-list', label: 'Employee List', icon: <UserCheck size={12} /> },
        { id: 'employees-add', label: 'Add Employee', icon: <Plus size={12} /> },
        { id: 'employees-edit', label: 'Edit Employee', icon: <Edit2 size={12} /> },
        { id: 'employees-remove', label: 'Remove Employee', icon: <UserX size={12} /> }
      ]
    },
    {
      key: 'roles',
      title: '🔐 Access Roles',
      icon: <Shield size={14} />,
      items: [
        { id: 'roles-create', label: 'Create Role', icon: <Plus size={12} /> },
        { id: 'roles-assign', label: 'Assign Role', icon: <ShieldAlert size={12} /> },
        { id: 'roles-remove', label: 'Remove Role', icon: <X size={12} /> }
      ]
    },
    {
      key: 'inventory',
      title: '📦 Inventory',
      icon: <Database size={14} />,
      items: [
        { id: 'inventory-add-stock', label: 'Add Stock', icon: <Plus size={12} /> },
        { id: 'inventory-low', label: 'Low Stock Alerts', icon: <AlertTriangle size={12} className="text-amber-500" /> },
        { id: 'inventory-out', label: 'Out of Stock', icon: <X size={12} className="text-red-500" /> },
        { id: 'inventory-report', label: 'Stock Valuation', icon: <FileSpreadsheet size={12} /> }
      ]
    },
    {
      key: 'sales',
      title: '💰 Sales Analysis',
      icon: <DollarSign size={14} />,
      items: [
        { id: 'sales-daily', label: 'Daily Sales', icon: <Calendar size={12} /> },
        { id: 'sales-weekly', label: 'Weekly Sales', icon: <Calendar size={12} /> },
        { id: 'sales-monthly', label: 'Monthly Sales', icon: <Calendar size={12} /> },
        { id: 'sales-yearly', label: 'Yearly Sales', icon: <Calendar size={12} /> }
      ]
    },
    {
      key: 'reports',
      title: '📊 Reports Ledger',
      icon: <BarChart size={14} />,
      items: [
        { id: 'reports-revenue', label: 'Revenue Report', icon: <TrendingUp size={12} /> },
        { id: 'reports-product', label: 'Product Report', icon: <Package size={12} /> },
        { id: 'reports-customer', label: 'Customer Report', icon: <Users size={12} /> },
        { id: 'reports-profit', label: 'Profit Report', icon: <TrendingUp size={12} /> }
      ]
    },
    {
      key: 'coupons',
      title: '🎟 Coupons Studio',
      icon: <Ticket size={14} />,
      items: [
        { id: 'coupons-create', label: 'Create Coupon', icon: <Plus size={12} /> },
        { id: 'coupons-edit', label: 'Edit Coupon', icon: <Edit2 size={12} /> },
        { id: 'coupons-delete', label: 'Delete Coupon', icon: <Trash2 size={12} /> }
      ]
    },
    {
      key: 'marketing',
      title: '📢 Curated Promo',
      icon: <Flame size={14} />,
      items: [
        { id: 'marketing-campaigns', label: 'Campaign Manager', icon: <Plus size={12} /> },
        { id: 'marketing-sms', label: 'SMS Marketing', icon: <Send size={12} /> },
        { id: 'marketing-email', label: 'Email Marketing', icon: <Mail size={12} /> }
      ]
    },
    {
      key: 'reviews',
      title: '⭐ Ratings Studio',
      icon: <Star size={14} />,
      items: [
        { id: 'reviews-products', label: 'Product Reviews', icon: <Star size={12} /> },
        { id: 'reviews-feedback', label: 'Customer Feedback', icon: <ThumbsUp size={12} /> }
      ]
    },
    {
      key: 'support',
      title: '💬 Client Support',
      icon: <MessageSquare size={14} />,
      items: [
        { id: 'support-tickets', label: 'Support Tickets', icon: <FileText size={12} /> },
        { id: 'support-chat', label: 'Live Chat Support', icon: <MessageSquare size={12} /> }
      ]
    },
    {
      key: 'delivery',
      title: '🚚 Logistics Floor',
      icon: <Truck size={14} />,
      items: [
        { id: 'delivery-track', label: 'Track Consignments', icon: <MapPin size={12} /> },
        { id: 'delivery-courier', label: 'Courier Management', icon: <Truck size={12} /> }
      ]
    },
    {
      key: 'notifications',
      title: '🔔 Alert Configs',
      icon: <Bell size={14} />,
      items: [
        { id: 'notifications-sms', label: 'SMS Notifications', icon: <Send size={12} /> },
        { id: 'notifications-email', label: 'Email Notifications', icon: <Mail size={12} /> }
      ]
    },
    {
      key: 'settings',
      title: '⚙ Settings Room',
      icon: <Settings size={14} />,
      items: [
        { id: 'settings-store', label: 'Brand Settings', icon: <Sliders size={12} /> },
        { id: 'settings-language', label: 'Language Settings', icon: <Globe size={12} /> },
        { id: 'settings-payment', label: 'Payment Settings', icon: <CreditCard size={12} /> },
        { id: 'settings-api', label: 'API Settings', icon: <Key size={12} /> }
      ]
    }
  ];

  return (
    <aside className="w-full lg:w-64 bg-zinc-950 border border-zinc-910 rounded-xl p-4 space-y-4 shrink-0 text-left" id="admin-sidebar-menu">
      {/* 🏠 Main Dashboard quick static link */}
      <div>
        <button 
          onClick={() => onSelectTab('dashboard')}
          className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
            activeTab === 'dashboard'
              ? 'bg-[#D4AF37] text-black'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50'
          }`}
          id="btn-sidebar-dashboard-home"
        >
          <Sliders size={14} />
          <span>🏠 {t('Dashboard')}</span>
        </button>
      </div>

      {/* Accordion List Categories */}
      <div className="space-y-1" id="sidebar-accordion-groups">
        {menuGroups.map(group => {
          const isCollapsed = collapsed[group.key];
          // Check if any sub-item is active
          const isSubItemActive = group.items.some(it => it.id === activeTab);

          // Retain leading emoji/characters and translate the actual text cleanly
          const match = group.title.match(/^([^\w]*)(.*)$/);
          const emojiPrefix = match ? match[1] : '';
          const titleText = match ? match[2].trim() : group.title;
          const translatedTitle = emojiPrefix + t(titleText);

          return (
            <div key={group.key} className="space-y-1 border-b border-zinc-900 pb-1 pt-1 first:pt-0 last:border-b-0 last:pb-0">
              {/* Folder Accordion head */}
              <button
                onClick={() => toggleCollapse(group.key)}
                className={`w-full flex items-center justify-between px-3 py-1.5 rounded text-[11px] font-black uppercase tracking-wider transition text-left cursor-pointer ${
                  isSubItemActive 
                    ? 'text-[#D4AF37]' 
                    : 'text-zinc-300 hover:text-white hover:bg-zinc-900/30'
                }`}
              >
                <div className="flex items-center space-x-2">
                  {group.icon}
                  <span>{translatedTitle}</span>
                </div>
                {isCollapsed ? <ChevronDown size={11} /> : <ChevronUp size={11} />}
              </button>

              {/* Accordion children items */}
              {!isCollapsed && (
                <div className="pl-5 space-y-0.5 animate-fade-in text-left">
                  {group.items.map(subItem => {
                    const isActive = activeTab === subItem.id;
                    return (
                      <button
                        key={subItem.id}
                        onClick={() => onSelectTab(subItem.id)}
                        className={`w-full flex items-center space-x-2.5 px-2 py-1.5 rounded transition font-sans text-xs text-left cursor-pointer ${
                          isActive
                            ? 'bg-zinc-900 text-[#D4AF37] font-bold border-l-2 border-[#D4AF37]'
                            : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/15'
                        }`}
                        id={`btn-sidebar-${subItem.id}`}
                      >
                        {subItem.icon}
                        <span className="truncate">{t(subItem.label)}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
};
