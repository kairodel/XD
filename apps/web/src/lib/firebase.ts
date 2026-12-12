import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Public web config. It identifies the project; Firestore rules protect the data.
const firebaseConfig = {
  apiKey: "AIzaSyC4UzdRxppaz5op7Q5ZrXCVpqkAb8U-np8",
  authDomain: "txxd-6f103.firebaseapp.com",
  projectId: "txxd-6f103",
  storageBucket: "txxd-6f103.firebasestorage.app",
  messagingSenderId: "872964535202",
  appId: "1:872964535202:web:403c0ffb7fd49cca8bf8fb",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
