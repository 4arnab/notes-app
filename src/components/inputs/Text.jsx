import React from "react";

function Text({ label, title, handleChange, value }) {
  return (
    <div className="mb-4">
      <label htmlFor={title} className="block font-semibold">
        {label}
      </label>
      <input
        name={title}
        placeholder="enter title"
        value={value}
        onChange={handleChange}
        type="text"
        className="w-full p-2 border rounded"
      />
    </div>
  );
}

export default Text;
