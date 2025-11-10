// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDl6_LPlSpBVvQuTo6-7vP7PXWW6p-y0oc",
  authDomain: "bald-olympics.firebaseapp.com",
  databaseURL: "https://bald-olympics-default-rtdb.firebaseio.com",
  projectId: "bald-olympics",
  storageBucket: "bald-olympics.appspot.com",   // ✅ FIXED
  messagingSenderId: "353887283277",
  appId: "1:353887283277:web:267a4b7d95edf3b1259404",
  measurementId: "G-ZZ19PRGT26"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Analytics is optional — comment out on SSR / localhost
let analytics = null;
try {
  analytics = getAnalytics(app);
} catch (err) {
  console.warn("Analytics not supported in this environment");
}

export { app };
