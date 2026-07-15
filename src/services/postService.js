import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  updateDoc,
  doc
} from "firebase/firestore";

import { db } from "../firebase";

const postRef = collection(db, "posts");

// Add Post
export const addPost = async (post) => {
  await addDoc(postRef, post);
};

// Get All Posts
export const getPosts = async () => {
  const snapshot = await getDocs(postRef);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

// Delete Post
export const removePost = async (id) => {
  await deleteDoc(doc(db, "posts", id));
};

// Like Post
export const likePost = async (id, likes) => {
  await updateDoc(doc(db, "posts", id), {
    likes: likes + 1,
  });
};

// Add Comment
export const addComment = async (id, comments) => {
  await updateDoc(doc(db, "posts", id), {
    comments,
  });
};