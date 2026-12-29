import { ProfileCard } from "./components/common/ProfileCard";
import { persons } from "./data/persons";
import { TaskList } from "./features/tasks";
import { styles } from "./styles/styles";

export default function App() {
  return (
    <main style={styles.page}>
      <div style={styles.div}>
        {persons.map((person) => (
          <ProfileCard key={person.id} person={person} />
        ))}
      </div>
      <div style={styles.div}>
        <TaskList />
      </div>
    </main>
  );
}
