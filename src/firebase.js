
// // import { initializeApp } from "firebase/app";
// // import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
// // import { addDoc, collection, getFirestore } from "firebase/firestore";

// // const firebaseConfig = {
// //   apiKey: "AIzaSyCy7vUwT_pPpwCoWGWRB1Y63JwgVnW_Lss",
// //   authDomain: "netfilix-clone-9bd77.firebaseapp.com",
// //   projectId: "netfilix-clone-9bd77",
// //   storageBucket: "netfilix-clone-9bd77.firebasestorage.app",
// //   messagingSenderId: "783955668132",
// //   appId: "1:783955668132:web:f44f3728df386dd2790a31"
// // };

// // // Initialize Firebase
// // const app = initializeApp(firebaseConfig);
// // const auth = getAuth(app);
// // const db = getFirestore(app);
// // const signup = async(name,email,password)=>{
// //     try {
// //        const res = await createUserWithEmailAndPassword(auth,email,password)
// //        const user = res.user;
// //        await addDoc(collection(db,'user'),{
// //         uid:user.uid,
// //         name,
// //         authprovider:"local",
// //         email,


// //        })
// //     } catch (error) {
// //         console.log(error)
// //         alert(error)
        
// //     }
// // }

// // const login= async(email,password)=>{
// //     try {
// //        const res = await signInWithEmailAndPassword(auth,email,password)
       
// //     } catch (error) {
// //         console.log(error)
// //         alert(error)
        
// //     }
// // }
// // const logout=()=>{
// //     signOut(auth);

// // }

// // export{auth,db,login,signup,logout};

// import { initializeApp } from "firebase/app";
// import { 
//   createUserWithEmailAndPassword, 
//   getAuth, 
//   signInWithEmailAndPassword, 
//   signOut 
// } from "firebase/auth";
// import { addDoc, collection, getFirestore } from "firebase/firestore";
// import { toast } from "react-toastify";

// const firebaseConfig = {
//   apiKey: "AIzaSyCy7vUwT_pPpwCoWGWRB1Y63JwgVnW_Lss",
//   authDomain: "netfilix-clone-9bd77.firebaseapp.com",
//   projectId: "netfilix-clone-9bd77",
//   storageBucket: "netfilix-clone-9bd77.firebasestorage.app",
//   messagingSenderId: "783955668132",
//   appId: "1:783955668132:web:f44f3728df386dd2790a31"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const auth = getAuth(app);
// const db = getFirestore(app);

// // Sign Up
// const signup = async (name, email, password) => {
//   try {
//     const res = await createUserWithEmailAndPassword(auth, email, password);
//     const user = res.user;

//     // Save user in Firestore
//     await addDoc(collection(db, "users"), {
//       uid: user.uid,
//       name,
//       authProvider: "local",
//       email,
//     });

//     return user;
//   } catch (error) {
//     console.error("Signup Error:", error.code, error.message);
//     if (error.code === "auth/email-already-in-use") {
//       alert("This email is already registered. Please Sign In instead.");
//     } else {
//        toast.error(error.code);
//     }
//     throw error;
//   }
// };

// // Login
// const login = async (email, password) => {
//   try {
//     const res = await signInWithEmailAndPassword(auth, email, password);
//     return res.user;
//   } catch (error) {
//     console.error("Login Error:", error.code, error.message);
//     toast.error(error.code)
//     throw error;
//   }
// };

// // Logout
// const logout = () => {
//   return signOut(auth);
// };

// export { auth, db, login, signup, logout };
import { initializeApp } from "firebase/app";
import { 
  createUserWithEmailAndPassword, 
  getAuth, 
  signInWithEmailAndPassword, 
  signOut 
} from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyCy7vUwT_pPpwCoWGWRB1Y63JwgVnW_Lss",
  authDomain: "netfilix-clone-9bd77.firebaseapp.com",
  projectId: "netfilix-clone-9bd77",
  storageBucket: "netfilix-clone-9bd77.firebasestorage.app",
  messagingSenderId: "783955668132",
  appId: "1:783955668132:web:f44f3728df386dd2790a31"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Helper: map Firebase error codes to friendly text
const getErrorMessage = (code) => {
  switch (code) {
    case "auth/email-already-in-use":
      return "This email is already registered. Please Sign In instead.";
    case "auth/invalid-email":
      return "Invalid email format.";
    case "auth/wrong-password":
      return "Incorrect password. Try again.";
    case "auth/user-not-found":
      return "No account found with this email.";
    case "auth/weak-password":
      return "Password should be at least 6 characters.";
    default:
      return "Something went wrong. Please try again.";
  }
};

// Sign Up
const signup = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;

    // Save user in Firestore
    await addDoc(collection(db, "users"), {
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    });

    toast.success("Account created successfully!");
    return user;
  } catch (error) {
    console.error("Signup Error:", error.code, error.message);
    toast.error(getErrorMessage(error.code.split('/')[1].split('-').join(" ")));
    throw error;
  }
};

// Login
const login = async (email, password) => {
  try {
    const res = await signInWithEmailAndPassword(auth, email, password);
    toast.success("Welcome back!");
    return res.user;
  } catch (error) {
    console.error("Login Error:", error.code, error.message);
    toast.error(getErrorMessage(error.code.split('/')[1].split('-').join(" ")));
    throw error;
  }
};

// Logout
const logout = async () => {
  try {
    await signOut(auth);
    toast.success("Logged out successfully.");
  } catch (error) {
    toast.error("Error logging out. Try again.");
  }
};

export { auth, db, login, signup, logout };
