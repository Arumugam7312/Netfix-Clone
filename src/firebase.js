import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyAladUmw2empmBzU2JkBpDBpt0xAt52NqU",
  authDomain: "netfix-clone-55f11.firebaseapp.com",
  projectId: "netfix-clone-55f11",
  storageBucket: "netfix-clone-55f11.firebasestorage.app",
  messagingSenderId: "345552804035",
  appId: "1:345552804035:web:1e6e4c0359f9a4d206ea76"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);


const signup = async (name, email, password) => {
      try {
       const res = await createUserWithEmailAndPassword(auth, email, password);
       const user = res.user;
       await addDoc(collection(db, "user"), {
        uid : user.uid,
        name,
        authProvider : "local",
        email,
       });
      } catch(error) {
          console.log(error);
          toast.error(error.code.split('/')[1].split('-').join(" "));
      }
}


const login = async (email, password) => {
    try {
       await signInWithEmailAndPassword(auth, email, password);
    } catch(error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
    }
}


const logout = () => {
  signOut(auth);
}


export {auth, db, login, signup, logout};