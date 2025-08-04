import React from "react";
import Note from "./Note";

function NotesList({ notes, deleteNote }) {
  if (notes.length === 0)
    return (
      <div className="text-gray-500 text-center">
        No notes found, please add notes
      </div>
    );

  return (
    <div className="mt-4">
      {notes.map((note) => (
        <Note note={note} deleteNote={deleteNote} key={note.id} />
      ))}
    </div>
  );
}

export default NotesList;
