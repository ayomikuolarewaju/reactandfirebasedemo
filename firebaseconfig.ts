import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAWPSZbOPnty5rjUOcYWLMWGqAYoXdaUcU",
  authDomain: "tododemo-5fd6b.firebaseapp.com",
  projectId: "tododemo-5fd6b",
  storageBucket: "tododemo-5fd6b.firebasestorage.app",
  messagingSenderId: "713388424860",
  appId: "1:713388424860:web:8f270f0a8df6eeb6697759",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
