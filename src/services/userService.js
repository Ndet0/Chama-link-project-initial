import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from 'firebase/firestore';
import { db } from './firebaseConfig';

const usersCollection = collection(db, 'users');

export const addUser = async (userData) => {
  try {
    const docRef = await addDoc(usersCollection, userData);
    return docRef.id;
  } catch (error) {
    console.error('Error adding user: ', error);
  }
};

export const getUsers = async () => {
  try {
    const querySnapshot = await getDocs(usersCollection);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting users: ', error);
  }
};

export const updateUser = async (id, updatedData) => {
  try {
    const userDoc = doc(db, 'users', id);
    await updateDoc(userDoc, updatedData);
  } catch (error) {
    console.error('Error updating user: ', error);
  }
};

export const deleteUser = async (id) => {
  try {
    const userDoc = doc(db, 'users', id);
    await deleteDoc(userDoc);
  } catch (error) {
    console.error('Error deleting user: ', error);
  }
};
