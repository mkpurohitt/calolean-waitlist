// lib/firebase.js
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDxy0gIx_rpmLopcdc4KXefHjwiUpKM4MU",
  authDomain: "calolean-waitlist.firebaseapp.com",
  projectId: "calolean-waitlist",
  storageBucket: "calolean-waitlist.firebasestorage.app",
  messagingSenderId: "118849790689",
  appId: "1:118849790689:web:8e969d268fffdefdfd0da0",
  measurementId: "G-CYN8PWTQ86"
};

// Initialize Firebase only once
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export { db };