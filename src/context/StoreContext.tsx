/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, Order, User, CartItem, ShippingAddress } from '../types';
import { INITIAL_PRODUCTS, SEED_ORDERS, REVIEWS } from '../data';
import { 
  getProducts, saveProduct, removeProduct,
  getOrders, saveOrder,
  getUsers, saveUser, removeUser,
  getStoreConfig, saveStoreConfig
} from '../firebaseService';

interface StoreContextType {
  products: Product[];
  orders: Order[];
  cart: CartItem[];
  currentUser: User | null;
  activeView: 'home' | 'shop' | 'tracking' | 'profile' | 'admin';
  searchQuery: string;
  selectedCategory: string;
  priceRange: [number, number];
  selectedSize: string;
  selectedColor: string;
  setSearchQuery: (q: string) => void;
  setSelectedCategory: (cat: string) => void;
  setPriceRange: (range: [number, number]) => void;
  setSelectedSize: (size: string) => void;
  setSelectedColor: (color: string) => void;
  setActiveView: (view: 'home' | 'shop' | 'tracking' | 'profile' | 'admin') => void;
  loginUser: (email: string, pass: string) => { success: boolean; message: string };
  registerUser: (name: string, email: string, phone: string, pass: string) => { success: boolean; message: string };
  logoutUser: () => void;
  addToCart: (product: Product, quantity: number, size: string, color: string) => void;
  removeFromCart: (index: number) => void;
  updateCartItemQty: (index: number, quantity: number) => void;
  clearCart: () => void;
  placeOrder: (shipping: ShippingAddress, payment: 'Cash on Delivery' | 'bKash' | 'Nagad', couponDiscount: number) => Order;
  cancelOrder: (orderId: string) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  addProduct: (product: Omit<Product, 'id'>) => void;
  editProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
  triggerQuickBuy: (product: Product, size: string, color: string) => void;
  users: User[];
  addCustomer: (cust: Omit<User, 'id'>) => void;
  deleteCustomer: (userId: string) => void;
  addManualOrder: (order: Order) => void;
  language: 'EN' | 'BN';
  setLanguage: (lang: 'EN' | 'BN') => void;
  t: (key: string) => string;
}

const TRANSLATIONS: Record<string, Record<'EN' | 'BN', string>> = {
  // Navigation / Header
  "Search luxury clothes...": { EN: "Search luxury clothes...", BN: "বিলাসবহুল পোশাক খুঁজুন..." },
  "Cart": { EN: "Cart", BN: "কার্ট" },
  "Wishlist": { EN: "Wishlist", BN: "পছন্দের তালিকা" },
  "Track Order": { EN: "Track Order", BN: "অর্ডার ট্র্যাকিং" },
  "Profile": { EN: "Profile", BN: "অ্যাকাউন্ট" },
  "Admin": { EN: "Admin", BN: "ড্যাশবোর্ড" },
  "Sign In": { EN: "Sign In", BN: "লগইন করুন" },
  "Sign Out": { EN: "Sign Out", BN: "লগআউট" },
  "Home": { EN: "Home", BN: "হোম" },
  "Shop": { EN: "Shop", BN: "শপ" },
  "Shop Collection": { EN: "Shop Collection", BN: "শপ" },
  "Account": { EN: "Account", BN: "অ্যাকাউন্ট" },
  "Checkout": { EN: "Checkout", BN: "চেকআউট" },
  "Add to Cart": { EN: "Add to Cart", BN: "কার্টে যোগ করুন" },
  "Buy Now": { EN: "Buy Now", BN: "এখনই কিনুন" },
  "Search": { EN: "Search", BN: "অনুসন্ধান" },
  "Order Tracking": { EN: "Order Tracking", BN: "অর্ডার ট্র্যাকিং" },
  "Dashboard": { EN: "Dashboard", BN: "ড্যাশবোর্ড" },
  "Sales": { EN: "Sales", BN: "বিক্রয়" },
  "Products": { EN: "Products", BN: "পণ্য" },
  "Categories": { EN: "Categories", BN: "ক্যাটাগরি" },
  "Settings": { EN: "Settings", BN: "সেটিংস" },

  // Admin and section headers
  "Add Stock": { EN: "Add Stock", BN: "স্টক যুক্ত করুন" },
  "Low Stock Alerts": { EN: "Low Stock Alerts", BN: "কম স্টক সতর্কবার্তা" },
  "Out of Stock": { EN: "Out of Stock", BN: "স্টক শেষ" },
  "Stock Valuation": { EN: "Stock Valuation", BN: "স্টক মূল্যায়ন" },
  "Daily Sales": { EN: "Daily Sales", BN: "দৈনিক বিক্রয়" },
  "Weekly Sales": { EN: "Weekly Sales", BN: "সাপ্তাহিক বিক্রয়" },
  "Monthly Sales": { EN: "Monthly Sales", BN: "মাসিক বিক্রয়" },
  "Yearly Sales": { EN: "Yearly Sales", BN: "বার্ষিক বিক্রয়" },
  "Revenue Report": { EN: "Revenue Report", BN: "রাজস্ব রিপোর্ট" },
  "Product Report": { EN: "Product Report", BN: "পণ্য রিপোর্ট" },
  "Customer Report": { EN: "Customer Report", BN: "গ্রাহক রিপোর্ট" },
  "Profit Report": { EN: "Profit Report", BN: "লাভের রিপোর্ট" },
  "Create Coupon": { EN: "Create Coupon", BN: "কুপন তৈরি করুন" },
  "Edit Coupon": { EN: "Edit Coupon", BN: "কুপন সংশোধন করুন" },
  "Delete Coupon": { EN: "Delete Coupon", BN: "কুপন মুছুন" },
  "Campaign Manager": { EN: "Campaign Manager", BN: "ক্যাম্পেইন ম্যানেজার" },
  "SMS Marketing": { EN: "SMS Marketing", BN: "এসএমএস মার্কেটিং" },
  "Email Marketing": { EN: "Email Marketing", BN: "ইমেল মার্কেটিং" },
  "Product Reviews": { EN: "Product Reviews", BN: "পণ্য রিভিউ" },
  "Customer Feedback": { EN: "Customer Feedback", BN: "গ্রাহক প্রতিক্রিয়া" },
  "Support Tickets": { EN: "Support Tickets", BN: "সহায়তা টিকিট" },
  "Live Chat Support": { EN: "Live Chat Support", BN: "লাইভ চ্যাট সহায়তা" },
  "Track Consignments": { EN: "Track Consignments", BN: "কনসাইনমেন্ট ট্র্যাকিং" },
  "Courier Management": { EN: "Courier Management", BN: "কুরিয়ার ম্যানেজমেন্ট" },
  "SMS Notifications": { EN: "SMS Notifications", BN: "এসএমএস নোটিফিকেশন" },
  "Email Notifications": { EN: "Email Notifications", BN: "ইমেল নোটিফিকেশন" },
  "Brand Settings": { EN: "Brand Settings", BN: "ব্র্যান্ড সেটিংস" },
  "Language Settings": { EN: "Language Settings", BN: "ভাষা সেটিংস" },
  "Payment Settings": { EN: "Payment Settings", BN: "পেমেন্ট সেটিংস" },
  "API Settings": { EN: "API Settings", BN: "এপিআই সেটিংস" },

  // Home View
  "Premium Collections Categories": { EN: "Premium Collections Categories", BN: "প্রিমিয়াম কালেকশন ক্যাটাগরি" },
  "Aesthetic designs tailored to perfection": { EN: "Aesthetic designs tailored to perfection", BN: "নিখুঁতভাবে তৈরি নান্দনিক ডিজাইন" },
  "Flash Sale": { EN: "Flash Sale", BN: "ফ্ল্যাশ সেল" },
  "Ends In:": { EN: "Ends In:", BN: "শেষ হতে বাকি:" },
  "Featured Apparel": { EN: "Featured Apparel", BN: "বিশেষ ফ্যাশন কালেকশন" },
  "Hand-crafted tailoring styles": { EN: "Hand-crafted tailoring styles", BN: "হাতে তৈরি টেইলারিং শৈলী" },
  "All Collection": { EN: "All Collection", BN: "সব কালেকশন" },
  "Men's T-Shirts": { EN: "Men's T-Shirts", BN: "পুরুষদের টি-শার্ট" },
  "Men's Shirts": { EN: "Men's Shirts", BN: "পুরুষদের শার্ট" },
  "Men's Pants": { EN: "Men's Pants", BN: "পুরুষদের প্যান্ট" },
  "Shopping Cart": { EN: "Shopping Cart", BN: "শপিং কার্ট" },
  "Your cart is empty": { EN: "Your cart is empty", BN: "আপনার কার্ট খালি আছে" },
  "Subtotal": { EN: "Subtotal", BN: "উপমোট" },
  "Shipping": { EN: "Shipping", BN: "শিপিং" },
  "Total": { EN: "Total", BN: "মোট" },
  "Place Order": { EN: "Place Order", BN: "অর্ডার করুন" },
  "Payment Method": { EN: "Payment Method", BN: "পেমেন্ট পদ্ধতি" },
  "Cash on Delivery": { EN: "Cash on Delivery", BN: "ক্যাশ অন ডেলিভারি" },
  "Full Name": { EN: "Full Name", BN: "সম্পূর্ণ নাম" },
  "Phone Number": { EN: "Phone Number", BN: "ফোন নাম্বার" },
  "Email Address": { EN: "Email Address", BN: "ইমেল ঠিকানা" },
  "Division": { EN: "Division", BN: "বিভাগ" },
  "District": { EN: "District", BN: "জেলা" },
  "Area / Thana": { EN: "Area / Thana", BN: "থানা / এলাকা" },
  "House Address & Landmark": { EN: "House Address & Landmark", BN: "বাসার ঠিকানা ও বিবরণ" },
  "Track Your Order Status": { EN: "Track Your Order Status", BN: "আপনার অর্ডারের অবস্থা ট্র্যাক করুন" },
  "Enter your order tracking code to trace your parcel": { EN: "Enter your order tracking code to trace your parcel", BN: "আপনার পার্সেল ট্র্যাক করতে ট্র্যাকিং কোডটি লিখুন" },
  "Code": { EN: "Code", BN: "কোড" },
  "Trace Order": { EN: "Trace Order", BN: "অর্ডার ট্র্যাক করুন" },
  "Our Location": { EN: "Our Location", BN: "আমাদের অবস্থান" },
  "Quick Links": { EN: "Quick Links", BN: "কুইক লিঙ্ক" },
  "Customer Care": { EN: "Customer Care", BN: "গ্রাহক সেবা" },
  "Terms of Service": { EN: "Terms of Service", BN: "সেবার শর্তাবলী" },
  "Privacy Policy": { EN: "Privacy Policy", BN: "গোপনীয়তা নীতি" },
  "All Rights Reserved.": { EN: "All Rights Reserved.", BN: "সর্বস্বত্ব সংরক্ষিত।" },
  "Vogue Apparel": { EN: "Vogue Apparel", BN: "ভৌগ অ্যাপারেল" },
  "Hridoy Vroom & Vogue": { EN: "Hridoy Vroom & Vogue", BN: "হৃদয় ভ্রুম অ্যান্ড ভৌগ" },
  "About Our Brand": { EN: "About Our Brand", BN: "আমাদের ব্র্যান্ড সম্পর্কে" },
  "Categories List": { EN: "Categories", BN: "ক্যাটাগরি সমূহ" },
  "Luxury Fashion": { EN: "Luxury Fashion", BN: "বিলাসবহুল ফ্যাশন" },
  "Hours": { EN: "Hours", BN: "ঘন্টা" },
  "Mins": { EN: "Mins", BN: "মিনিট" },
  "Secs": { EN: "Secs", BN: "সেকেন্ড" },
  "Search Products": { EN: "Search Products", BN: "পণ্য খুঁজুন" },
  "Select Size": { EN: "Select Size", BN: "সাইজ নির্বাচন করুন" },
  "Select Color": { EN: "Select Color", BN: "রং নির্বাচন করুন" },
  "Size Guide": { EN: "Size Guide", BN: "সাইজ গাইড" },
  "In Stock": { EN: "In Stock", BN: "স্টকে আছে" },
  "Out Of Stock": { EN: "Out Of Stock", BN: "স্টক শেষ" },
  "Vogue Premium Clothing Store": { EN: "Vogue Premium Clothing Store", BN: "ভৌগ প্রিমিয়াম ক্লথিং স্টোর" }
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<'EN' | 'BN'>(() => {
    const saved = localStorage.getItem('vogue_language_preference');
    return (saved === 'BN' || saved === 'EN') ? saved : 'EN';
  });

  const t = (key: string): string => {
    if (language === 'EN') return key;
    if (!key) return '';
    const item = TRANSLATIONS[key];
    if (item && item.BN) return item.BN;

    // Advanced, Fallback normalize matching rules to catch variants
    const cleansed = key.toLowerCase().trim().replace(/[^a-zA-Z0-9\s]/g, '');
    for (const [englishKey, values] of Object.entries(TRANSLATIONS)) {
      const targetCleansed = englishKey.toLowerCase().trim().replace(/[^a-zA-Z0-9\s]/g, '');
      if (targetCleansed === cleansed || cleansed.includes(targetCleansed) || targetCleansed.includes(cleansed)) {
        return values.BN;
      }
    }

    // Direct fallbacks for specific required words
    const lowerKey = key.toLowerCase();
    if (lowerKey === 'home') return 'হোম';
    if (lowerKey === 'shop' || lowerKey === 'shop collection') return 'শপ';
    if (lowerKey === 'cart' || lowerKey === 'shopping cart') return 'কার্ট';
    if (lowerKey === 'wishlist') return 'পহন্দের তালিকা';
    if (lowerKey === 'account' || lowerKey === 'profile') return 'অ্যাকাউন্ট';
    if (lowerKey === 'checkout') return 'চেকআউট';
    if (lowerKey.includes('add to cart')) return 'কার্টে যোগ করুন';
    if (lowerKey.includes('buy now')) return 'এখনই কিনুন';
    if (lowerKey === 'search' || lowerKey.includes('search')) return 'অনুসন্ধান';
    if (lowerKey === 'order tracking' || lowerKey.includes('track order') || lowerKey.includes('tracking')) return 'অর্ডার ট্র্যাকিং';
    if (lowerKey === 'dashboard') return 'ড্যাশবোর্ড';
    if (lowerKey === 'sales' || lowerKey === 'total sales') return 'বিক্রয়';
    if (lowerKey === 'products' || lowerKey === 'all products') return 'পণ্য';
    if (lowerKey === 'categories') return 'ক্যাটাগরি';
    if (lowerKey === 'settings') return 'সেটিংস';
    if (lowerKey.includes('brand settings')) return 'সেটিংস';
    if (lowerKey.includes('language settings')) return 'সেটিংস';
    if (lowerKey.includes('payment settings')) return 'সেটিংস';
    if (lowerKey.includes('api settings')) return 'সেটিংস';

    return key;
  };

  // Load products, orders, users, cart, wishlist from localStorage or seeds
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('vogue_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('vogue_orders');
    return saved ? JSON.parse(saved) : SEED_ORDERS;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('vogue_users');
    return saved ? JSON.parse(saved) : [
      { id: 'usr-admin', name: 'Md. Hridoy', email: 'hridoysab0@gmail.com', phone: '01712345678', password: 'admin123', addresses: [], role: 'admin' }
    ];
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('vogue_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('vogue_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    const saved = localStorage.getItem('vogue_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeView, setActiveView] = useState<'home' | 'shop' | 'tracking' | 'profile' | 'admin'>('home');

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [selectedSize, setSelectedSize] = useState('All');
  const [selectedColor, setSelectedColor] = useState('All');

  // Change language and sync to Firebase Firestore permanently
  const changeLanguage = async (newLang: 'EN' | 'BN') => {
    setLanguage(newLang);
    localStorage.setItem('vogue_language_preference', newLang);
    try {
      const config = await getStoreConfig();
      await saveStoreConfig({
        ...config,
        language: newLang
      });
    } catch (err) {
      console.error('Failed to save language settings in Firebase Firestore:', err);
    }
  };

  // Hot sync all collections from Firebase on mount
  useEffect(() => {
    async function loadDataFromFirebase() {
      try {
        const dbProducts = await getProducts();
        setProducts(dbProducts);

        const dbOrders = await getOrders();
        setOrders(dbOrders);

        const dbUsers = await getUsers();
        setUsers(dbUsers);

        const dbConfig = await getStoreConfig();
        if (dbConfig) {
          if (dbConfig.language) {
            setLanguage(dbConfig.language);
          }
          if (dbConfig.storeTitle) localStorage.setItem('vogue_setting_store_title', dbConfig.storeTitle);
          if (dbConfig.storeMail) localStorage.setItem('vogue_setting_store_mail', dbConfig.storeMail);
          if (dbConfig.storePhone) localStorage.setItem('vogue_setting_store_phone', dbConfig.storePhone);
          if (dbConfig.storeAddress) localStorage.setItem('vogue_setting_store_address', dbConfig.storeAddress);
          if (dbConfig.bkashMerchant) localStorage.setItem('vogue_setting_bkash_merchant', dbConfig.bkashMerchant);
          if (dbConfig.bkashApiMode) localStorage.setItem('vogue_setting_bkash_mode', dbConfig.bkashApiMode);
          if (dbConfig.nagadMerchant) localStorage.setItem('vogue_setting_nagad_merchant', dbConfig.nagadMerchant);
          if (dbConfig.nagadApiMode) localStorage.setItem('vogue_setting_nagad_mode', dbConfig.nagadApiMode);
          if (dbConfig.smsTemplate) localStorage.setItem('vogue_setting_sms_template', dbConfig.smsTemplate);
          if (dbConfig.emailTemplate) localStorage.setItem('vogue_setting_email_template', dbConfig.emailTemplate);
          if (dbConfig.couriers) localStorage.setItem('vogue_setting_couriers', JSON.stringify(dbConfig.couriers));
        }
      } catch (err) {
        console.error('Failed to pull live databases from Firebase on mount:', err);
      }
    }
    loadDataFromFirebase();
  }, []);

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('vogue_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('vogue_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('vogue_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('vogue_current_user', currentUser ? JSON.stringify(currentUser) : '');
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('vogue_language_preference', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('vogue_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('vogue_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Auth Functions
  const loginUser = (email: string, pass: string) => {
    const matched = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === pass);
    if (matched) {
      setCurrentUser(matched);
      if (matched.role === 'admin') {
        setActiveView('admin');
      } else {
        setActiveView('home');
      }
      return { success: true, message: `Welcome back, ${matched.name}!` };
    }
    return { success: false, message: 'Invalid credentials. Please try again.' };
  };

  const registerUser = (name: string, email: string, phone: string, pass: string) => {
    const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { success: false, message: 'An account with this email already exists!' };
    }
    const newUser: User = {
      id: `usr-${Date.now()}`,
      name,
      email,
      phone,
      password: pass,
      addresses: [],
      role: 'customer'
    };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    saveUser(newUser);
    setCurrentUser(newUser);
    setActiveView('home');
    return { success: true, message: 'Registration successful! Happy Shopping.' };
  };

  const logoutUser = () => {
    setCurrentUser(null);
    setActiveView('home');
    setCart([]);
  };

  // Cart Functions
  const addToCart = (product: Product, quantity: number, size: string, color: string) => {
    setCart(prev => {
      // Check if item of same size and color already exists
      const existIdx = prev.findIndex(item => 
        item.product.id === product.id && 
        item.selectedSize === size && 
        item.selectedColor === color
      );

      if (existIdx > -1) {
        const updated = [...prev];
        updated[existIdx] = {
          ...updated[existIdx],
          quantity: updated[existIdx].quantity + quantity
        };
        return updated;
      } else {
        return [...prev, { product, quantity, selectedSize: size, selectedColor: color }];
      }
    });
  };

  const removeFromCart = (index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const updateCartItemQty = (index: number, quantity: number) => {
    if (quantity < 1) return;
    setCart(prev => {
      const updated = [...prev];
      updated[index] = { ...updated[index], quantity };
      return updated;
    });
  };

  const clearCart = () => setCart([]);

  // Wishlist Functions
  const toggleWishlist = (product: Product) => {
    setWishlist(prev => {
      const exists = prev.some(item => item.id === product.id);
      if (exists) {
        return prev.filter(item => item.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  };

  // Immediate Buy Now
  const triggerQuickBuy = (product: Product, size: string, color: string) => {
    setCart([{ product, quantity: 1, selectedSize: size, selectedColor: color }]);
  };

  // Ordering & Checkout
  const placeOrder = (shipping: ShippingAddress, payment: 'Cash on Delivery' | 'bKash' | 'Nagad', couponDiscount: number) => {
    // Calculate total amount
    const subtotal = cart.reduce((sum, item) => sum + (item.product.discountPrice * item.quantity), 0);
    const shipCost = shipping.division.toLowerCase() === 'dhaka' ? 60 : 120;
    const finalTotal = subtotal + shipCost - couponDiscount;

    const newOrder: Order = {
      id: `VOGUE-${Math.floor(10000 + Math.random() * 90000)}-${shipping.division.slice(0, 3).toUpperCase()}`,
      userId: currentUser ? currentUser.id : null,
      customerName: shipping.fullName,
      customerEmail: currentUser ? currentUser.email : `${shipping.fullName.toLowerCase().replace(/\s/g, '')}@guest.com`,
      customerPhone: shipping.phone,
      shippingAddress: shipping,
      items: [...cart],
      totalAmount: finalTotal,
      status: 'Pending',
      date: new Date().toISOString().split('T')[0],
      paymentMethod: payment,
      trackingCode: `TRK-${Math.floor(10000000 + Math.random() * 90000000)}`
    };

    // Update orders state
    setOrders(prev => [newOrder, ...prev]);
    saveOrder(newOrder);

    // Update products stock
    setProducts(prevProducts => {
      const updated = prevProducts.map(p => {
        const boughtItem = cart.find(c => c.product.id === p.id);
        if (boughtItem) {
          const newStock = Math.max(0, p.stock - boughtItem.quantity);
          const updatedProd = { ...p, stock: newStock };
          saveProduct(updatedProd);
          return updatedProd;
        }
        return p;
      });
      return updated;
    });

    // Save address back to current user if logged in and not already there
    if (currentUser) {
      setCurrentUser(prevUser => {
        if (!prevUser) return null;
        const exists = prevUser.addresses.some(a => 
          a.houseAddress === shipping.houseAddress && a.area === shipping.area
        );
        if (!exists) {
          const updatedUser = {
            ...prevUser,
            addresses: [shipping, ...prevUser.addresses]
          };
          saveUser(updatedUser);
          // Also update users array
          setUsers(allUsers => allUsers.map(u => u.id === prevUser.id ? updatedUser : u));
          return updatedUser;
        }
        return prevUser;
      });
    }

    // Clear active shopping cart
    setCart([]);
    return newOrder;
  };

  const cancelOrder = (orderId: string) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        const updated = { ...o, status: 'Cancelled' as const };
        saveOrder(updated);
        return updated;
      }
      return o;
    }));
  };

  // Admin Controls
  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        const updated = { ...o, status };
        saveOrder(updated);
        return updated;
      }
      return o;
    }));
  };

  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...productData,
      id: `prod-${Date.now()}`
    };
    setProducts(prev => [newProduct, ...prev]);
    saveProduct(newProduct);
  };

  const editProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => {
      if (p.id === updatedProduct.id) {
        saveProduct(updatedProduct);
        return updatedProduct;
      }
      return p;
    }));
  };

  const deleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    removeProduct(productId);
  };

  const addCustomer = (customerData: Omit<User, 'id'>) => {
    const newUser: User = {
      ...customerData,
      id: `usr-${Date.now()}`
    };
    setUsers(prev => [newUser, ...prev]);
    saveUser(newUser);
  };

  const deleteCustomer = (userId: string) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
    removeUser(userId);
  };

  const addManualOrder = (newOrder: Order) => {
    setOrders(prev => [newOrder, ...prev]);
    saveOrder(newOrder);
  };

  return (
    <StoreContext.Provider value={{
      products, orders, cart, currentUser, activeView,
      searchQuery, selectedCategory, priceRange, selectedSize, selectedColor,
      setSearchQuery, setSelectedCategory, setPriceRange, setSelectedSize, setSelectedColor,
      setActiveView, loginUser, registerUser, logoutUser,
      addToCart, removeFromCart, updateCartItemQty, clearCart,
      placeOrder, cancelOrder, updateOrderStatus,
      addProduct, editProduct, deleteProduct,
      wishlist, toggleWishlist, triggerQuickBuy,
      users, addCustomer, deleteCustomer, addManualOrder,
      language, setLanguage: changeLanguage, t
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
