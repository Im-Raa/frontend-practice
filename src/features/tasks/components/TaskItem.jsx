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
        textDecoration: task.completed ? "line-through" : "none",
      }}
    >
      <span onClick={() => onToggle(task.id)} style={{ cursor: "pointer" }}>
        {task.text}
      </span>
      <button type="button" onClick={() => onDelete(task.id)}>
        Eliminar
      </button>
    </li>
  );
}
