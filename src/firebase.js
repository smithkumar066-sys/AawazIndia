import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBhGPUq0vb1tzOyFUgeTCJn6_f7Fu00G_E",
  authDomain: "aawazindia.firebaseapp.com",
  projectId: "aawazindia",
  storageBucket: "aawazindia.firebasestorage.app",
  messagingSenderId: "993294582491",
  appId: "1:993294582491:web:23c7749d15976e6f6a02fe"
};

const app = initializeApp(firebaseConfig);

// Authentication
export const auth = getAuth(app);

// Firestore Database
export const db = getFirestore(app);

export default app;