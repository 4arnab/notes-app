import React from "react";

function Note({ note, deleteNote }) {
  return (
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
  );
}

export default Note;
