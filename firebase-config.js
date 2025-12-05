import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getDatabase, ref } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";

// Replace with your real Firebase config
export const app = initializeApp({
    apiKey: "AIzaSyBv0v_nvrmi6ud0tjQVMfY6yiJ7nq8DwlY",
    authDomain: "nitp---livescore.firebaseapp.com",
    databaseURL: "https://nitp---livescore-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "nitp---livescore",
    storageBucket: "nitp---livescore.firebasestorage.app",
    messagingSenderId: "1060022732540",
    appId: "1:1060022732540:web:a3751b394883d0e3063979"
});

export const db = getDatabase(app);
export const scoreRef = ref(db, "score");
