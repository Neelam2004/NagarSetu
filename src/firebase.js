import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCpD01W8TvgKOHCs2q-FxFead1IHbajblk",
  authDomain: "nagarsetu-ff5b6.firebaseapp.com",
  projectId: "nagarsetu-ff5b6",
  storageBucket: "nagarsetu-ff5b6.firebasestorage.app",
  messagingSenderId: "881086316012",
  appId: "1:881086316012:web:2b3bac654b42aab7f0d4c9",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);