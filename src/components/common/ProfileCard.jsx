import { styles } from "../../styles/styles";

export function ProfileCard({ person }) {
  return (
    <article style={styles.card}>
      <img src={person.src} alt={person.name} style={styles.avatar} />
      <h2 style={styles.name}>{person.name}</h2>
      <p style={styles.occupation}>{person.occupation}</p>
      <p style={styles.city}>{person.city}</p>
      <p style={styles.description}>{person.description}</p>
    </article>
  );
}
