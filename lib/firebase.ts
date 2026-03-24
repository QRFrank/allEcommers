import { initializeApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAt5bXumzCwDQixJeCqV8y_UyZ1sBhboUE",
  authDomain: "allecoomers.firebaseapp.com",
  projectId: "allecoomers",
  storageBucket: "allecoomers.firebasestorage.app",
  messagingSenderId: "564399214151",
  appId: "1:564399214151:web:248f7e219bd21ca776ab62"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

export const ADMIN_UID = "IcyH94RSgISg3F3RiqsHl1iyo0t1";
export const CLOUDINARY_CLOUD = "dv8ul3hqe";
