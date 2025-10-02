import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAWAfBsJw3HatGfllfLM-ZRsQzZzJRnFoE",
  authDomain: "frontenddevelopment-9dbaf.firebaseapp.com",
  projectId: "frontenddevelopment-9dbaf",
  storageBucket: "frontenddevelopment-9dbaf.firebasestorage.app",
  messagingSenderId: "430356722307",
  appId: "1:430356722307:web:1a586ee8a03ec8716ce1b6",
  measurementId: "G-FJY2VSPNZQ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);