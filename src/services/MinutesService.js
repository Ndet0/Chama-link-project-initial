import { db } from "./firebaseConfig";
import { addDoc, collection, getDocs, query, orderBy } from "firebase/firestore";

export const addMinute = async (title, content, authorId) => {
  try {
    await addDoc(collection(db, "minutes"), {
      title,
      content,
      authorId,
      createdAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error saving minute:", error);
  }
};

export const fetchMinutes = async () => {
  try {
    const q = query(collection(db, "minutes"), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error fetching minutes:", error);
    return [];
  }
};
l