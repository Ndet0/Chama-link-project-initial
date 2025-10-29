import { db } from "./firebaseConfig";
import { collection, getDocs } from "firebase/firestore";

async function testFirestore() {
  try {
    const querySnapshot = await getDocs(collection(db, "users"));
    querySnapshot.forEach((doc) => {
      console.log(`${doc.id} =>`, doc.data());
    });
  } catch (error) {
    console.error("Error connecting to Firestore:", error);
  }
}

testFirestore();
