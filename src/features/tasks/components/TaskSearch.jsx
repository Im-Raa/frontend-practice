import { styles } from "../../../styles/styles";

export const TaskSearch = ({ query, onSearchChange }) => {
  return (
    <div style={{ ...styles.div, marginTop: "16px" }}>
      <label htmlFor="task-search">Buscar tarea</label>
      <input
        id="task-search"
        type="search"
        placeholder="Filtrar por nombre..."
        value={query}
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </div>
  );
};
