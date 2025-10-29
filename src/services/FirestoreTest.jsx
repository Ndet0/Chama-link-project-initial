import React, { useEffect } from "react";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "./firebaseConfig";

const FirestoreTest = () => {
  useEffect(() => {
    const testFirestore = async () => {
      try {
        // 1️⃣ Add a test document
        const docRef = await addDoc(collection(db, "testCollection"), {
          name: "Festus Kisoi",
          role: "App Creator",
          timestamp: new Date(),
        });
        console.log("✅ Document written with ID: ", docRef.id);

        // 2️⃣ Read all documents from the test collection
        const querySnapshot = await getDocs(collection(db, "testCollection"));
        querySnapshot.forEach((doc) => {
          console.log(`📦 ${doc.id} =>`, doc.data());
        });
      } catch (e) {
        console.error("❌ Error adding document: ", e);
      }
    };

    testFirestore();
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>🔍 Firestore Test</h2>
      <p>Open your browser console (Ctrl + Shift + I → Console) to see results.</p>
    </div>
  );
};

export default FirestoreTest;
