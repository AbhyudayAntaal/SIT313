import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {

  apiKey: "AIzaSyATEJK-q9u2kL5qedVvF7mDOCNdIuG_AMM",
  authDomain: "dev-app-76a35.firebaseapp.com",
  projectId: "dev-app-76a35",
  storageBucket: "dev-app-76a35.firebasestorage.app",
  messagingSenderId: "229158825889",
  appId: "1:229158825889:web:d7a052f95946d1e43065e0",
  measurementId: "G-5YMQB1WMB4"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;