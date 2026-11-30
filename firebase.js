import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  getAuth
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  serverTimestamp,
  setDoc,
  writeBatch
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyB8okCz0nQnFO8AHiT9u49BnJfYDcEkiIk",
  authDomain: "visual-netica.firebaseapp.com",
  projectId: "visual-netica",
  storageBucket: "visual-netica.firebasestorage.app",
  messagingSenderId: "66168413983",
  appId: "1:66168413983:web:997597b45928d761571a2a",
  measurementId: "G-XJQFY9VDM9"
};

const app = initializeApp(firebaseConfig);

window.firebaseClient = {
  auth: getAuth(app),
  db: getFirestore(app),
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  writeBatch
};
