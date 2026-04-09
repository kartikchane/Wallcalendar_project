// src/hooks/useNotes.js
import { useState, useEffect } from "react";

const STORAGE_KEY = "wc_notes_v2";

export function useNotes() {
  const [notes, setNotes] = useState(() => {
    // Vite runs only in browser — safe to read localStorage directly on init
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // Persist on every change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch { /* quota exceeded etc. — fail silently */ }
  }, [notes]);

  const addNote = ({ text, rangeLabel, startDate, endDate }) => {
    setNotes((prev) => [
      {
        id: Date.now(),
        text,
        rangeLabel,
        startIso:  startDate ? startDate.toISOString() : null,
        endIso:    endDate   ? endDate.toISOString()   : null,
        createdAt: new Date().toLocaleDateString("en-IN"),
      },
      ...prev,
    ]);
  };

  const deleteNote = (id) =>
    setNotes((prev) => prev.filter((n) => n.id !== id));

  return { notes, addNote, deleteNote };
}
