// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAvmLmjoUxRXpsUqxSK7doHoTvCokBUMC8",
  authDomain: "new-prototype-mop1g.firebaseapp.com",
  projectId: "new-prototype-mop1g",
  storageBucket: "new-prototype-mop1g.firebasestorage.app",
  messagingSenderId: "960302053596",
  appId: "1:960302053596:web:334764e63062fd56099c19"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
