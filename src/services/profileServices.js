import { db } from "../firebase";
import {
  doc,
  setDoc,
  getDoc,
} from "firebase/firestore";

// Profile Save
export const saveProfile = async (uid, profileData) => {
  try {
    await setDoc(doc(db, "users", uid), profileData, {
      merge: true,
    });

    return {
      success: true,
      message: "Profile Saved",
    };
  } catch (error) {
    console.log(error);

    return {
      success: false,
      message: error.message,
    };
  }
};

// Profile Load
export const getProfile = async (uid) => {
  try {
    const docRef = doc(db, "users", uid);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return docSnap.data();
    } else {
      return null;
    }
  } catch (error) {
    console.log(error);
    return null;
  }
};