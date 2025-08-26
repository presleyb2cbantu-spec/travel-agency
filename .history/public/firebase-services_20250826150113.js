// firebase-services.js

import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.10/firebase-app-compat.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.6.10/firebase-firestore-compat.js";

const firebaseConfig = {
    // ... your config here
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Export the database instance for other files to use
export { db };