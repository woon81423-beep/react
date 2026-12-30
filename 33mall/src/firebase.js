// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD5-mdM_IGZtoEfsj-rgVuZlY8WufjXzqI",
  authDomain: "mall-board.firebaseapp.com",
  projectId: "mall-board",
  storageBucket: "mall-board.firebasestorage.app",
  messagingSenderId: "99846246769",
  appId: "1:99846246769:web:5c82559e2ff3f947fa26d0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
