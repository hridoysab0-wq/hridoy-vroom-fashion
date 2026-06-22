/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, FAQItem, Review, Order } from './types';

export const INITIAL_PRODUCTS: Product[] = [];

export const FAQS: FAQItem[] = [
  {
    question: 'How long does delivery take inside Bangladesh?',
    answer: 'Standard delivery inside Dhaka metropolitan takes 24 to 48 hours. Deliveries outside Dhaka are dispatched via premium couriers (Sundarban/SA Paribahan/Pathao) and take 2 to 4 working days.'
  },
  {
    question: 'Can I choose Cash on Delivery (COD)?',
    answer: 'Absolutely! We offer Cash on Delivery nationwide. You can inspect the package upon courier arrival and pay in cash.'
  },
  {
    question: 'How do I pay using bKash or Nagad?',
    answer: 'During checkout, you can choose bKash or Nagad. Follow instructions to complete mock payment instantly. Your order gets verified immediately once confirmed.'
  },
  {
    question: 'What is your size exchange policy?',
    answer: 'We want you to have the perfect fit. Standard exchange is valid up to 7 days from purchase. Fabric must be unwashed with tags intact. Contact customer support via our hotline for quick collection.'
  },
  {
    question: 'Where is your physical outlet located?',
    answer: 'Hridoy Vroom & Vogue Fashion boutique showroom is located at Block-D, Banani Road 11, Dhaka, Bangladesh. Drop by for custom tailored experiences!'
  }
];

export const REVIEWS: Review[] = [];

export const SEED_ORDERS: Order[] = [];
