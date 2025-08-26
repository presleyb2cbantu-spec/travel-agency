import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.10/firebase-app-compat.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.6.10/firebase-firestore-compat.js";

// Your Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAQhXGWhfb4nH6LTVvTIEMA5GcE8JpFWK0",
    authDomain: "travelagency-3648b.firebaseapp.com",
    projectId: "travelagency-3648b",
    storageBucket: "travelagency-3648b.firebasestorage.app",
    messagingSenderId: "80753961220",
    appId: "1:80753961220:web:568cb5c82709b120bbc851",
};

// Initialize Firebase and export the database instance
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);