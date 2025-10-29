import { db } from "./firebaseConfig";
import { addDoc, collection, getDocs, query, where, updateDoc, doc } from "firebase/firestore";

// Add new payment
export const addPayment = async (userId, amount, method) => {
  try {
    await addDoc(collection(db, "payments"), {
      userId,
      amount,
      method,
      status: "pending",
      timestamp: new Date().toISOString(),
    });
    return { success: true };
  } catch (error) {
    console.error("Error adding payment:", error);
    return { success: false, error };
  }
};

// Fetch all payments (treasurer only)
export const fetchPayments = async (userRole, userId) => {
  try {
    let q;
    if (userRole === "treasurer" || userRole === "chairman") {
      q = query(collection(db, "payments"));
    } else {
      q = query(collection(db, "payments"), where("userId", "==", userId));
    }

    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error fetching payments:", error);
    return [];
  }
};

// Approve payment (treasurer or chairman)
export const approvePayment = async (paymentId) => {
  try {
    const ref = doc(db, "payments", paymentId);
    await updateDoc(ref, { status: "approved" });
  } catch (error) {
    console.error("Error approving payment:", error);
  }
};
