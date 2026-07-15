import { db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";

export async function testFirestore() {
  try {
    const docRef = await addDoc(collection(db, "test"), {
      message: "Hello Firestore",
      time: new Date()
    });

    console.log("Document ID:", docRef.id);
    alert("Firestore Connected Successfully!");
  } catch (error) {
    console.error(error);
    alert("Firestore Error");
  }
}