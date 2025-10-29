// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration

const firebaseConfig = {
  apiKey: "AIzaSyC35mZIO7woxYQftpYiTU_Q3cwymIxtoQI",
  authDomain: "chama-app-fd9a0.firebaseapp.com",
  projectId: "chama-app-fd9a0",
  storageBucket: "chama-app-fd9a0.firebasestorage.app",
  messagingSenderId: "1011958745907",
  appId: "1:1011958745907:web:9ee08cf91d69c32331cc46"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services for use in your app
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);



