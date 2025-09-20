import { useState } from "react";

export default function AddProject({ onAdd }) {
  // ===== STATE =====
  const [title, setTitle] = useState("");           // tracks text input for project title
  const [description, setDescription] = useState(""); // tracks textarea input for description

  // ===== HANDLER =====
  // Runs when form submits.
  // Prevents page reload, validates title, then calls parent’s onAdd callback.
  // Resets inputs after successful add.
  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return; // guard: don’t allow empty title

    onAdd({
      title: title.trim(),
      description: description.trim(),
      imageUrl: "" // placeholder in case we extend later
    });

    // reset fields
    setTitle("");
    setDescription("");
  };

  // ===== RENDER =====
  return (
    <form onSubmit={submit}>
      <h2>Add Project</h2>

      <label>Title</label>
      <input
        value={title}
        onChange={e => setTitle(e.target.value)} // keep state in sync w/ input
      />

      <label>Description</label>
      <textarea
        value={description}
        onChange={e => setDescription(e.target.value)} // keep state in sync w/ textarea
      />

      <button type="submit">Add</button>
    </form>
  );
}
