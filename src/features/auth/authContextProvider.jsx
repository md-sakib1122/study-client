import AuthContext from "./AuthContext";
import { auth } from "../../firebase/firebase.init";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,      
  onAuthStateChanged,
  updateProfile
} from "firebase/auth";
import { useEffect, useState } from "react";
function AuthContextProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
   const [loading, setLoading] = useState(true);
   const [dirk, setDirk] = useState(false);
  const provider = new GoogleAuthProvider();
  function signUp(email, password) {
    return createUserWithEmailAndPassword(auth, email, password);
  }

  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  function logOut() {
    return signOut(auth);
  }

  function loginWithGoogle() {
    return signInWithPopup(auth, provider);
  }

  function updateProfiles(name, photo) {
    return updateProfile(auth.currentUser, {
      displayName: name,
      photoURL: photo,
    });
  }
  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
      
        const uid = user.uid;
        setCurrentUser(user);
        setLoading(false)
        // ...
      } else {
        // User is signed out
        // ...
         setLoading(false)
      
      }
    });

    () => unSubscribe();
  }, []);

  const authData = {
    login,
    signUp,
    logOut,
    loginWithGoogle,
    currentUser,
    setCurrentUser,
    updateProfiles,
    loading,
    setDirk,
    dirk,
  };

  return <AuthContext value={authData}>{!loading && children}</AuthContext>;
}

export default AuthContextProvider;
