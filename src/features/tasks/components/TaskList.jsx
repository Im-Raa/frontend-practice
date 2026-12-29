import { styles } from "../../../styles/styles";
import { useTasks } from "../hooks/useTasks";
import { TaskForm } from "./TaskForm";
import { TaskItem } from "./TaskItem";

export function TaskList() {
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();

  return (
    <section style={styles.card}>
      <h2 style={styles.name}>Lista de Tareas</h2>

      <TaskForm onAddTask={addTask} />

      {tasks.length === 0 ? (
        <p style={{ ...styles.city, marginTop: "16px" }}>
          No hay tareas pendientes
        </p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, marginTop: "16px" }}>
          {tasks.map((task) => (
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
