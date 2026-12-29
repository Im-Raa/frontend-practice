import { styles } from "../../../styles/styles";

export function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li
      style={{
        ...styles.description,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "8px",
      }}
    >
      <label
        style={{
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
          textDecoration: task.completed ? "line-through" : "none",
        }}
      >
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span> {task.text} </span>
      </label>
      <button
        type="button"
        onClick={() => onDelete(task.id)}
        aria-label={`Eliminar tarea ${task.text}`}
      >
        Eliminar
      </button>
    </li>
  );
}
