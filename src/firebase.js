import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyCyGgb2S7O60Fih_MC2BD8vNR20RUV9mmY",
    authDomain: "notes-taking-d170f.firebaseapp.com",
    projectId: "notes-taking-d170f",
    storageBucket: "notes-taking-d170f.firebasestorage.app",
    messagingSenderId: "610421599694",
    appId: "1:610421599694:web:c72cd58d539ad134ca4f9f",
    measurementId: "G-TE3M4N5TJC"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
