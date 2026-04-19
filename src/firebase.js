// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth'; // ✅ this line is important!

const firebaseConfig = {
  apiKey: "AIzaSyClHsoWI2-L8DyiN8E1aGtUNmQDlZrRMck",
  authDomain: "signup-370b5.firebaseapp.com",
  projectId: "signup-370b5",
  storageBucket: "signup-370b5.firebasestorage.app",
  messagingSenderId: "378152846759",
  appId: "1:378152846759:web:183f9eae979f32db536282",
  measurementId: "G-ZFEGNWTNR1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Correct export
const auth = getAuth(app);
export { auth };