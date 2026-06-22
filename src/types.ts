/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  category: 'T-Shirts' | 'Shirts' | 'Pants';
  image: string;
  regularPrice: number;
  discountPrice: number;
  costPrice: number; // For admin profit-loss calculations
  description: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  stock: number;
  rating: number;
  reviewsCount: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  isTrending?: boolean;
  isFlashSale?: boolean;
}

export interface Review {
  id: string;
  userName: string;
  userRating: number;
  comment: string;
  date: string;
  productName: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  division: string;
  city: string;
  area: string;
  houseAddress: string;
}

export interface Order {
  id: string;
  userId: string | null; // guest is null
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: ShippingAddress;
  items: CartItem[];
  totalAmount: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled' | 'Returned';
  date: string; // YYYY-MM-DD format for database/reports
  paymentMethod: 'Cash on Delivery' | 'bKash' | 'Nagad';
  trackingCode: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  password?: string;
  addresses: ShippingAddress[];
  role: 'customer' | 'admin';
}
