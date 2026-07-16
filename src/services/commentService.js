import { db } from '../firebase';
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  orderBy,
  serverTimestamp
} from 'firebase/firestore';

/**
 * Get all comments for a specific idea, ordered by date ascending.
 * @param {string} ideaId
 * @returns {Promise<Array>}
 */
export async function getComments(ideaId) {
  const commentsRef = collection(db, 'ideas', ideaId, 'comments');
  const q = query(commentsRef, orderBy('createdAt', 'asc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(docSnap => {
    const data = docSnap.data();
    return {
      id: docSnap.id,
      ...data,
      createdAt: data.createdAt
        ? data.createdAt.toDate().toISOString().split('T')[0]
        : new Date().toISOString().split('T')[0]
    };
  });
}

/**
 * Add a new comment to an idea's subcollection.
 * @param {string} ideaId
 * @param {string} text
 * @param {string} authorEmail
 * @returns {Promise<DocumentReference>}
 */
export async function addComment(ideaId, text, authorEmail) {
  const commentsRef = collection(db, 'ideas', ideaId, 'comments');
  return await addDoc(commentsRef, {
    text: text.trim(),
    author: authorEmail,
    createdAt: serverTimestamp()
  });
}

/**
 * Delete a comment from an idea's subcollection.
 * @param {string} ideaId
 * @param {string} commentId
 * @returns {Promise<void>}
 */
export async function deleteComment(ideaId, commentId) {
  const commentRef = doc(db, 'ideas', ideaId, 'comments', commentId);
  return await deleteDoc(commentRef);
}
