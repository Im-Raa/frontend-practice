import { styles } from "../../../styles/styles";
import { useTasks } from "../hooks/useTasks";
import { TaskForm } from "./TaskForm";
import { TaskItem } from "./TaskItem";
import { TaskSearch } from "./TaskSearch";

export function TaskList() {
  const {
    tasks,
    filteredTasks,
    searchQuery,
    setSearchQuery,
    addTask,
    toggleTask,
    deleteTask,
  } = useTasks();

  const hasTasks = tasks.length > 0;
  const hasResults = filteredTasks.length > 0;

  return (
    <section style={styles.card}>
      <h2 style={styles.name}>Lista de Tareas</h2>

      <TaskForm onAddTask={addTask} />

      {hasTasks && (
        <TaskSearch query={searchQuery} onSearchChange={setSearchQuery} />
      )}

      {!hasTasks ? (
        <p style={{ ...styles.city, marginTop: "16px" }}>
          No hay tareas pendientes
        </p>
      ) : !hasResults ? (
        <p style={{ ...styles.city, marginTop: "16px" }}>
          No se encontraron tareas para "{searchQuery}"
        </p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, marginTop: "16px" }}>
          {filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
