// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBHoqdm4lVw7piVmtHCDVBevtJRstOMhfw",
  authDomain: "login-3621d.firebaseapp.com",
  projectId: "login-3621d",
  storageBucket: "login-3621d.firebasestorage.app",
  messagingSenderId: "790534574668",
  appId: "1:790534574668:web:dcdab8f8aa39e7af839ae9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);