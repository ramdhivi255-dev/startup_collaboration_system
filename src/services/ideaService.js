import { db } from '../firebase';
import { 
  collection, 
  addDoc, 
  getDocs, 
  getDoc, 
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy, 
  where,
  serverTimestamp 
} from 'firebase/firestore';

const ideasCollection = collection(db, 'ideas');

/**
 * Creates a new startup idea in Firestore.
 * @param {Object} formData - The idea data (title, description, problem, solution, category, tech).
 * @param {string} createdByEmail - The email of the creator.
 * @returns {Promise<DocumentReference>}
 */
export async function createIdea(formData, createdByEmail) {
  const ideaDocument = {
    title: formData.title.trim(),
    description: formData.description.trim(),
    problemStatement: formData.problemStatement.trim(),
    proposedSolution: formData.proposedSolution.trim(),
    category: formData.category,
    technologiesUsed: formData.technologiesUsed.trim(),
    createdBy: createdByEmail,
    createdDate: serverTimestamp()
  };
  
  return await addDoc(ideasCollection, ideaDocument);
}

/**
 * Retrieves all ideas from Firestore, ordered by creation date descending.
 * @returns {Promise<Array>} List of ideas.
 */
export async function getAllIdeas() {
  const q = query(ideasCollection, orderBy('createdDate', 'desc'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(docSnap => {
    const data = docSnap.data();
    return {
      id: docSnap.id,
      ...data,
      // Handle timestamp converting to readable date format safely
      createdDate: data.createdDate ? data.createdDate.toDate().toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
    };
  });
}

/**
 * Retrieves a single idea by ID.
 * @param {string} id - The document ID of the idea.
 * @returns {Promise<Object|null>} The idea data or null.
 */
export async function getIdeaById(id) {
  const docRef = doc(db, 'ideas', id);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    const data = docSnap.data();
    return {
      id: docSnap.id,
      ...data,
      createdDate: data.createdDate ? data.createdDate.toDate().toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
    };
  }
  return null;
}

/**
 * Updates a startup idea document.
 * @param {string} id - The document ID.
 * @param {Object} formData - The fields to update.
 * @returns {Promise<void>}
 */
export async function updateIdea(id, formData) {
  const docRef = doc(db, 'ideas', id);
  const updateData = {
    title: formData.title.trim(),
    description: formData.description.trim(),
    problemStatement: formData.problemStatement.trim(),
    proposedSolution: formData.proposedSolution.trim(),
    category: formData.category,
    technologiesUsed: formData.technologiesUsed.trim()
  };
  return await updateDoc(docRef, updateData);
}

/**
 * Deletes a startup idea document.
 * @param {string} id - The document ID.
 * @returns {Promise<void>}
 */
export async function deleteIdea(id) {
  const docRef = doc(db, 'ideas', id);
  return await deleteDoc(docRef);
}

/**
 * Retrieves ideas submitted by a specific user.
 * @param {string} email - The creator's email address.
 * @returns {Promise<Array>} List of ideas.
 */
export async function getIdeasByUser(email) {
  const q = query(ideasCollection, where('createdBy', '==', email), orderBy('createdDate', 'desc'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(docSnap => {
    const data = docSnap.data();
    return {
      id: docSnap.id,
      ...data,
      createdDate: data.createdDate ? data.createdDate.toDate().toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
    };
  });
}
