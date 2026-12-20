
/* =====================================
   BR COLLECTION - FIREBASE CONFIGURATION
===================================== */

// FIREBASE SDK IMPORTS

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import {
    getAnalytics,
    isSupported
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-analytics.js";

import {
    getAuth,
    GoogleAuthProvider,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    sendPasswordResetEmail,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    getDoc,
    doc,
    setDoc,
    updateDoc,
    deleteDoc,
    query,
    where,
    orderBy,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

import {
    getStorage,
    ref,
    uploadBytes,
    getDownloadURL,
    deleteObject
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-storage.js";


// FIREBASE CONFIGURATION

const firebaseConfig = {

    apiKey: "AIzaSyCJcqijifMGcJ2VNO6Wc316t-GZ0HPgadg",

    authDomain: "br-collection-8b023.firebaseapp.com",

    databaseURL: "https://br-collection-8b023-default-rtdb.firebaseio.com",

    projectId: "br-collection-8b023",

    storageBucket: "br-collection-8b023.firebasestorage.app",

    messagingSenderId: "568591471832",

    appId: "1:568591471832:web:14c71749ae456b1dd033ad",

    measurementId: "G-B0L8YGF1ZQ"

};


// INITIALIZE FIREBASE

const app = initializeApp(firebaseConfig);


// FIREBASE SERVICES

const auth = getAuth(app);

const db = getFirestore(app);

const storage = getStorage(app);


// GOOGLE AUTH PROVIDER

const googleProvider = new GoogleAuthProvider();


// ANALYTICS INITIALIZATION

let analytics = null;

isSupported()
    .then(supported => {

        if (supported) {

            analytics = getAnalytics(app);

        }

    })
    .catch(error => {

        console.log("Analytics unavailable:", error.message);

    });


// EXPORT FIREBASE SERVICES

export {

    app,

    auth,

    db,

    storage,

    analytics,

    googleProvider,


    // AUTHENTICATION FUNCTIONS

    createUserWithEmailAndPassword,

    signInWithEmailAndPassword,

    signInWithPopup,

    sendPasswordResetEmail,

    signOut,

    onAuthStateChanged,


    // FIRESTORE FUNCTIONS

    collection,

    addDoc,

    getDocs,

    getDoc,

    doc,

    setDoc,

    updateDoc,

    deleteDoc,

    query,

    where,

    orderBy,

    serverTimestamp,


    // STORAGE FUNCTIONS

    ref,

    uploadBytes,

    getDownloadURL,

    deleteObject

};
