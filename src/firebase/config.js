import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCtsg3YHGC3sI14Ibns3YbP5spuTZD2NeM",
  authDomain: "projectoparcial-e1bd3.firebaseapp.com",
  projectId: "projectoparcial-e1bd3",
  storageBucket: "projectoparcial-e1bd3.firebasestorage.app",
  messagingSenderId: "401945562503",
  appId: "1:401945562503:web:7745f4f9ecf7d89b2f5722",
  measurementId: "G-KFJN4TP82P"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);