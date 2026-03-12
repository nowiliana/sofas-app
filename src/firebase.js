import { initializeApp } from "firebase/app";
import { getAuth, setPersistence, browserLocalPersistence } from "firebase/auth";
import { getFirestore, enableIndexedDbPersistence } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAUcBCWfQkQP0LH2ILEKFxqLAU79BmVyrc",
  authDomain: "sofas-app.firebaseapp.com",
  projectId: "sofas-app",
  storageBucket: "sofas-app.firebasestorage.app",
  messagingSenderId: "1041131050675",
  appId: "1:1041131050675:web:56760398b46e8f586d82c6"
};

const app  = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db   = getFirestore(app);

// Keep user logged in even when offline
setPersistence(auth, browserLocalPersistence);

// Allow Firestore to work offline (caches data locally)
enableIndexedDbPersistence(db).catch((err) => {
  if (err.code === "failed-precondition") {
    console.warn("Firestore persistence failed: multiple tabs open.");
  } else if (err.code === "unimplemented") {
    console.warn("Firestore persistence not supported in this browser.");
  }
});

export default app;