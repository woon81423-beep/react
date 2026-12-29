// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBNruuzWGsWV15_P8mPUKeqTOWU2uEFT6A",
  authDomain: "news-38136.firebaseapp.com",
  projectId: "news-38136",
  storageBucket: "news-38136.firebasestorage.app",
  messagingSenderId: "94695641823",
  appId: "1:94695641823:web:33e9087a4c7698ac710f6a",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
