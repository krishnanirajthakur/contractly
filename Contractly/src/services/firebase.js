// src/services/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore, collection, deleteDoc, doc, query, where, getDocs, addDoc, setDoc, updateDoc, serverTimestamp, writeBatch, getDoc } from "firebase/firestore";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, GoogleAuthProvider, signInWithPopup, sendPasswordResetEmail } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY || "AIzaSyC7OBMqkhA3D7Nb47maL5slDG0Yn24u_ok",
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN || "justest-contractly.firebaseapp.com",
  projectId: process.env.VITE_FIREBASE_PROJECT_ID || "justest-contractly",
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET || "justest-contractly.firebasestorage.app",
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "1033986481431",
  appId: process.env.VITE_FIREBASE_APP_ID || "1:1033986481431:web:1234567890abcdef"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

export const adminNukeProjects = async () => {
  const q = query(collection(db, "projects"));
  const snapshot = await getDocs(q);
  const batch = writeBatch(db);
  snapshot.docs.forEach((docSnap) => {
    batch.delete(docSnap.ref);
  });
  await batch.commit();
};

// Auth functions
export const loginEmail = (email, password) => signInWithEmailAndPassword(auth, email, password);
export const registerEmail = (email, password) => createUserWithEmailAndPassword(auth, email, password);
export const loginGoogle = () => {
  const provider = new GoogleAuthProvider();
  return signInWithPopup(auth, provider);
};
export const logout = () => signOut(auth);
export const resetPassword = (email) => sendPasswordResetEmail(auth, email);

// User role check (Firestore custom claims or doc)
// User role check (Firestore custom claims or doc)
export const isAdmin = async (userId) => {
  const userDoc = await getDoc(doc(db, "users", userId));
  return userDoc.exists() && userDoc.data().role === "admin";
};

