import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "mimetic-fusion-kfbwx",
  appId: "1:604122830219:web:77f8930c1d7a34799d8b8e",
  apiKey: "AIzaSyB2dC7Xvqif2u196y4n0jQDbuTQ6aoIfHw",
  authDomain: "mimetic-fusion-kfbwx.firebaseapp.com",
  storageBucket: "mimetic-fusion-kfbwx.firebasestorage.app",
  messagingSenderId: "604122830219"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, "ai-studio-1d5aeef7-9b13-4625-965e-4b72bf911b0d");
