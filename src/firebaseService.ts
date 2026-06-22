import { 
  collection, 
  getDocs, 
  setDoc, 
  doc, 
  deleteDoc, 
  getDoc 
} from 'firebase/firestore';
import { db } from './firebase';
import { Product, Order, User } from './types';
import { INITIAL_PRODUCTS, SEED_ORDERS } from './data';

// --- SEEDS ---
const DEFAULT_STORE_CONFIG = {
  storeTitle: 'Hridoy Vroom & Vogue Fashion',
  storeMail: 'hridoysab0@gmail.com',
  storePhone: '01712345678',
  storeAddress: 'House 44, Road 11, Banani, Dhaka, Bangladesh',
  bkashMerchant: '01755112233',
  bkashApiMode: 'Sandbox' as 'Sandbox' | 'Live',
  nagadMerchant: '01844556677',
  nagadApiMode: 'Sandbox' as 'Sandbox' | 'Live',
  smsTemplate: 'Dear {name}, your order {id} is Confirmed. Track package details instantly inside Hridoy Vroom portal.',
  emailTemplate: 'Hello {name},\n\nWe have successfully received your purchase request {id}. Our tailoring masters are preparing the fabrics for sewing.\n\nBest regards,\nHridoy Vroom.',
  couriers: [
    { name: 'Pathao Fast Delivery (MFS Express)', rate: 120, estHours: 24, active: true },
    { name: 'REDX Logistics', rate: 110, estHours: 48, active: true },
    { name: 'Sundarban Courier Service', rate: 150, estHours: 72, active: false }
  ],
  language: 'EN' as 'EN' | 'BN'
};

const DEFAULT_EMPLOYEES = [
  { id: 'emp-101', name: 'Tanvir Rahman', email: 'tanvir@vogue.bd', phone: '01711223344', role: 'Store Manager', joined: '2025-01-10', baseSalary: 45000, status: 'Active' },
  { id: 'emp-102', name: 'Nabila Islam', email: 'nabila@vogue.bd', phone: '01855667788', role: 'Fabric Designer', joined: '2025-03-22', baseSalary: 38000, status: 'Active' },
  { id: 'emp-103', name: 'Zahid Hasan', email: 'zahid@vogue.bd', phone: '01912345678', role: 'Customer Success', joined: '2025-05-15', baseSalary: 28000, status: 'Active' }
];

const DEFAULT_ROLES = [
  { id: 'role-1', name: 'Root Owner', key: 'ADMIN_FULL', permissions: ['FULL_ACCESS', 'PRODUCTS_WRITE', 'DAILY_SALES'], scope: 'Global' },
  { id: 'role-2', name: 'Store Moderator', key: 'MODERATOR_STATUS', permissions: ['PRODUCTS_WRITE', 'DAILY_SALES'], scope: 'Catalog' }
];

// --- API METHODS WITH PERSISTENCE AUTO-SEEDING ---

// 1. PRODUCTS
export async function getProducts(): Promise<Product[]> {
  try {
    const colRef = collection(db, 'products');
    const snap = await getDocs(colRef);
    if (snap.empty) {
      console.log('No products found in Firestore. Seeding database with initial assets...');
      for (const p of INITIAL_PRODUCTS) {
        await setDoc(doc(db, 'products', p.id), p);
      }
      return INITIAL_PRODUCTS;
    }
    const list: Product[] = [];
    snap.forEach((d) => {
      list.push(d.data() as Product);
    });
    return list;
  } catch (err) {
    console.error('Error fetching products from Firestore:', err);
    return INITIAL_PRODUCTS;
  }
}

export async function saveProduct(p: Product): Promise<void> {
  try {
    await setDoc(doc(db, 'products', p.id), p);
  } catch (err) {
    console.error('Error saving product in Firestore:', err);
  }
}

export async function removeProduct(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'products', id));
  } catch (err) {
    console.error('Error deleting product in Firestore:', err);
  }
}

// 2. ORDERS
export async function getOrders(): Promise<Order[]> {
  try {
    const colRef = collection(db, 'orders');
    const snap = await getDocs(colRef);
    if (snap.empty) {
      console.log('No orders found in Firestore. Seeding database with initial orders...');
      for (const o of SEED_ORDERS) {
        await setDoc(doc(db, 'orders', o.id), o);
      }
      return SEED_ORDERS;
    }
    const list: Order[] = [];
    snap.forEach((d) => {
      list.push(d.data() as Order);
    });
    // Sort orders by id or date descending
    return list;
  } catch (err) {
    console.error('Error fetching orders from Firestore:', err);
    return SEED_ORDERS;
  }
}

export async function saveOrder(o: Order): Promise<void> {
  try {
    await setDoc(doc(db, 'orders', o.id), o);
  } catch (err) {
    console.error('Error saving order in Firestore:', err);
  }
}

// 3. USERS (SHOOT CLIENT USERS WITH ADDRS)
export async function getUsers(): Promise<User[]> {
  try {
    const colRef = collection(db, 'users');
    const snap = await getDocs(colRef);
    if (snap.empty) {
      const defaultUsers: User[] = [
        { id: 'usr-admin', name: 'Md. Hridoy', email: 'hridoysab0@gmail.com', phone: '01712345678', password: 'admin123', addresses: [], role: 'admin' }
      ];
      for (const u of defaultUsers) {
        await setDoc(doc(db, 'users', u.id), u);
      }
      return defaultUsers;
    }
    const list: User[] = [];
    snap.forEach((d) => {
      list.push(d.data() as User);
    });
    return list;
  } catch (err) {
    console.error('Error fetching users from Firestore:', err);
    return [{ id: 'usr-admin', name: 'Md. Hridoy', email: 'hridoysab0@gmail.com', phone: '01712345678', password: 'admin123', addresses: [], role: 'admin' }];
  }
}

export async function saveUser(u: User): Promise<void> {
  try {
    await setDoc(doc(db, 'users', u.id), u);
  } catch (err) {
    console.error('Error saving user in Firestore:', err);
  }
}

export async function removeUser(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'users', id));
  } catch (err) {
    console.error('Error deleting user in Firestore:', err);
  }
}

// 4. EMPLOYEES
export async function getEmployees(): Promise<any[]> {
  try {
    const colRef = collection(db, 'employees');
    const snap = await getDocs(colRef);
    if (snap.empty) {
      console.log('Seeding employees to Firestore...');
      for (const e of DEFAULT_EMPLOYEES) {
        await setDoc(doc(db, 'employees', e.id), e);
      }
      return DEFAULT_EMPLOYEES;
    }
    const list: any[] = [];
    snap.forEach((d) => {
      list.push(d.data());
    });
    return list;
  } catch (err) {
    console.error('Error fetching employees from Firestore:', err);
    return DEFAULT_EMPLOYEES;
  }
}

export async function saveEmployee(e: any): Promise<void> {
  try {
    await setDoc(doc(db, 'employees', e.id), e);
  } catch (err) {
    console.error('Error saving employee in Firestore:', err);
  }
}

export async function removeEmployee(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'employees', id));
  } catch (err) {
    console.error('Error deleting employee in Firestore:', err);
  }
}

// 5. ROLES
export async function getRoles(): Promise<any[]> {
  try {
    const colRef = collection(db, 'roles');
    const snap = await getDocs(colRef);
    if (snap.empty) {
      console.log('Seeding roles to Firestore...');
      for (const r of DEFAULT_ROLES) {
        await setDoc(doc(db, 'roles', r.id), r);
      }
      return DEFAULT_ROLES;
    }
    const list: any[] = [];
    snap.forEach((d) => {
      list.push(d.data());
    });
    return list;
  } catch (err) {
    console.error('Error fetching roles from Firestore:', err);
    return DEFAULT_ROLES;
  }
}

export async function saveRole(r: any): Promise<void> {
  try {
    await setDoc(doc(db, 'roles', r.id), r);
  } catch (err) {
    console.error('Error saving role in Firestore:', err);
  }
}

export async function removeRole(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'roles', id));
  } catch (err) {
    console.error('Error deleting role in Firestore:', err);
  }
}

// 6. ADMIN SETTINGS & LANGUAGE SETTINGS
export async function getStoreConfig(): Promise<any> {
  try {
    const docRef = doc(db, 'settings', 'store_config');
    const snap = await getDoc(docRef);
    if (!snap.exists()) {
      console.log('Seeding store settings and configuration...');
      await setDoc(docRef, DEFAULT_STORE_CONFIG);
      return DEFAULT_STORE_CONFIG;
    }
    return snap.data();
  } catch (err) {
    console.error('Error fetching settings config from Firestore:', err);
    return DEFAULT_STORE_CONFIG;
  }
}

export async function saveStoreConfig(config: any): Promise<void> {
  try {
    await setDoc(doc(db, 'settings', 'store_config'), config);
  } catch (err) {
    console.error('Error saving store configuration in Firestore:', err);
  }
}
