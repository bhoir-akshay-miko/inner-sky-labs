// Single source of truth for the Firebase config used by the lead-capture
// form (see components/LeadModal.js). The original static site pasted this
// same config into all three HTML files separately - this fixes that for
// real, since every page now imports from here instead.
//
// The apiKey below is not a secret - it only identifies the Firebase
// project. Access to the "leads" collection is controlled by Firestore
// Security Rules (allow create only, deny read/update/delete), not by
// hiding this object.
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAkqh5xB54dy9UtEdXvIzZRUBRNAAtas1U",
  authDomain: "chidakashi-kavach.firebaseapp.com",
  projectId: "chidakashi-kavach",
  storageBucket: "chidakashi-kavach.firebasestorage.app",
  messagingSenderId: "849467296728",
  appId: "1:849467296728:web:6dea41aff71b1b620b40ad",
  measurementId: "G-4GCLV8Q1L8",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app);
