// Import Firebase
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your Firebase config (from console)
const firebaseConfig = {
  apiKey: "AIzaSyDcR1bPeqctZDbgtvlR3eVfxYIZmS_4Csk",
  authDomain: "dacreatorhub1.firebaseapp.com",
  projectId: "dacreatorhub1",
  storageBucket: "dacreatorhub1.firebasestorage.app",
  messagingSenderId: "435204475051",
  appId: "1:435204475051:web:59b0f28d17485d2e1d8fee"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
