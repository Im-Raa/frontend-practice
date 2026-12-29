import { useState } from "react";
import { styles } from "../../../styles/styles";

export function TaskForm({ onAddTask }) {
  const [text, setText] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedText = text.trim();
    if (!trimmedText) return;

    onAddTask(trimmedText);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ ...styles.div, marginTop: "16px" }}>
      <label htmlFor="task-input">Nueva tarea</label>
      <input
        id="task-input"
        type="text"
        placeholder="Escribe tu tarea..."
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button type="submit" disabled={!text.trim()}>
        Agregar
      </button>
    </form>
  );
}
