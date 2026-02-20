// firebase.js

import { initializeApp }
from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

import {
  getFirestore,
  setDoc,
  doc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";


// YOUR FIREBASE CONFIG
const firebaseConfig = {
  apiKey: "AIzaSyDmwV4HOMnkYOgFRwMXMccub2-UzriIiXk",
  authDomain: "smart-travel-planner-3110a.firebaseapp.com",
  projectId: "smart-travel-planner-3110a",
  storageBucket: "smart-travel-planner-3110a.firebasestorage.app",
  messagingSenderId: "337793865075",
  appId: "1:337793865075:web:e98a9b4ab058c726f56106",
  measurementId: "G-VFYQHPLJJW"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);


// SIGNUP
export async function signupUser(name,email,password){
  const userCred = await createUserWithEmailAndPassword(auth,email,password);
  const user = userCred.user;

  await setDoc(doc(db,"users",user.uid),{
    name,
    email,
    createdAt:new Date()
  });
}

// LOGIN
export async function loginUser(email,password){
  return await signInWithEmailAndPassword(auth,email,password);
}

// LOGOUT
export function logoutUser(){
  return signOut(auth);
}

// AUTH STATE
export function checkAuth(cb){
  onAuthStateChanged(auth,cb);
}