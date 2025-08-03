import React from "react";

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
        <div
          className={`"rounded  border-l-4  shadow-gray-300 p-6 mb-4 bg-white shadow-md 
            "`}
          style={{
            borderLeftColor:
              note.priority === "low"
                ? "red"
                : note.priority === "medium"
                ? "orange"
                : "green",
          }}
          key={note.id}
        >
          <h2>{note.title}</h2>
          <p>
            {" "}
            Difficulty <strong>{note.priority}</strong>
          </p>
          <p>
            Note Category <strong>{note.category}</strong>
          </p>
          <p>{note.description}</p>
          <button
            className="bg-red-500 text-white py-1 px-4 rounded-md mt-2"
            onClick={() => deleteNote(note.id)}
          >
            x
          </button>
        </div>
      ))}
    </div>
  );
}

export default NotesList;
