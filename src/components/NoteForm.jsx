import { useState } from "react";
import Text from "./inputs/Text";
function NoteForm({ notes, setNotes }) {
  const [isFormVisible, showIsFormVisible] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "medium",
    category: "personal",
  });

  const handleChange = (e) => {
    console.log(e.target.value);
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title === "" || formData.description === "") {
      alert("Please fill out all fields");
      return;
    }

    const newNote = {
      id: Date.now(),
      ...formData,
    };

    console.log(newNote);
    setNotes([...notes, newNote]);
    setFormData({
      title: "",
      description: "",
      priority: "medium",
      category: "personal",
    });

    showIsFormVisible(!isFormVisible);
  };
  return (
    <>
      <button
        className=" mb-3 bg-orange-500 text-white hover:bg-orange-700 hover:text-white px-4 py-2 rounded w-full"
        onClick={() => showIsFormVisible(!isFormVisible)}
      >
        {isFormVisible ? "Close -" : "Add new note + "}
      </button>
      {isFormVisible && (
        <form onSubmit={(e) => handleSubmit(e)} className="mb-6">
          <Text
            handleChange={handleChange}
            label="Title"
            title="title"
            value={formData.title}
          />
          <div className="mb-4">
            <label htmlFor="Priority" className="block font-semibold">
              Priority
            </label>
            <select
              value={formData.priority}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              name="priority"
              id="priority"
            >
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
          <div className="mb-4">
            <label htmlFor="category" className="block font-semibold">
              Category
            </label>
            <select
              value={formData.category}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              name="category"
              id="category"
            >
              <option value="work">work</option>
              <option value="personal">personal</option>
              <option value="ideas">ideas</option>
            </select>
          </div>
          <div className="mb-4">
            <label htmlFor="description" className="block font-semibold">
              Description
            </label>
            <input
              name="description"
              placeholder="enter description"
              value={formData.description}
              onChange={handleChange}
              type="text"
              className="w-full p-2 border rounded"
            />
          </div>

          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4 w-full cursor-pointer">
            Add Note
          </button>
        </form>
      )}
    </>
  );
}

export default NoteForm;
