import { useCallback, useEffect, useRef, useState } from "react";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "@/firebase";
import { friendlyFirestoreError } from "@/lib/auth-utils";

export function useNotes(uid) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const latestRequest = useRef(0);

  const loadNotes = useCallback(async () => {
    const requestId = ++latestRequest.current;
    setLoading(true);
    setError("");
    try {
      const snapshot = await getDocs(query(collection(db, "notes"), where("userId", "==", uid)));
      if (requestId !== latestRequest.current) return;
      const result = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));

      result.sort((a, b) => (b.createdAt?.toMillis?.() ?? Number.MAX_SAFE_INTEGER) - (a.createdAt?.toMillis?.() ?? Number.MAX_SAFE_INTEGER));
      setNotes(result);
    } catch (err) {
      if (requestId !== latestRequest.current) return;
      setError(friendlyFirestoreError(err));
    } finally {
      if (requestId === latestRequest.current) setLoading(false);
    }
  }, [uid]);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  async function addNote({ title, content }) {
    await addDoc(collection(db, "notes"), {
      title,
      content,
      userId: uid,
      createdAt: serverTimestamp(),
    });
    await loadNotes();
  }

  async function updateNote(id, { title, content }) {
    await updateDoc(doc(db, "notes", id), { title, content });
    await loadNotes();
  }

  async function removeNote(id) {
    await deleteDoc(doc(db, "notes", id));
    await loadNotes();
  }

  return { notes, loading, error, reload: loadNotes, addNote, updateNote, removeNote };
}
