// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { 
  getFirestore, 
  enableIndexedDbPersistence 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD3_At6qcT5QQ-JF214V2gW9xhO0bJcQp4",
  authDomain: "kannadiga-tech-fms.firebaseapp.com",
  databaseURL: "https://kannadiga-tech-fms-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "kannadiga-tech-fms",
  storageBucket: "kannadiga-tech-fms.firebasestorage.app",
  messagingSenderId: "888541405482",
  appId: "1:888541405482:web:0531cb47ed2745b1e07e53",
  measurementId: "G-9QS5XNJH3M"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Enable offline persistence for low-signal areas (basements/pantries)
enableIndexedDbPersistence(db).catch((err) => {
  if (err.code === 'failed-precondition') {
    console.warn("Offline persistence failed: Multiple tabs open.");
  } else if (err.code === 'unimplemented') {
    console.warn("Browser doesn't support offline persistence.");
  }
});
