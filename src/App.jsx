import { useEffect, useState } from "react";
import NoteForm from "./components/NoteForm";
import NotesList from "./components/NotesList";
const App = () => {
  const [notes, setNotes] = useState(() => {
    return JSON.parse(localStorage.getItem("notes")) || [];
  });
  const deleteNote = (id) => {
    const confirmDeleteNote = confirm(
      `Are you sure you want to delete note with id ${id}?`
    );

    if (confirmDeleteNote) {
      setNotes(notes.filter((note) => note.id !== id));
    }
  };

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);
  return (
    <div className="max-w-lg mx-auto mt-10 p-6 shadow-gray-100 border border-gray-300 rounded-lg shadow-lg">
      <h1 className="text-xl font-semibold mb-4 text-center text-gray-400">
        Notes App
      </h1>

      <NoteForm notes={notes} setNotes={setNotes} />
      <NotesList notes={notes} deleteNote={deleteNote} />
    </div>
  );
};

export default App;
