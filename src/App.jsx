import { TarjetaPresentacion, styles } from "./TarjetaPresentacion";

const persons = [
  {
    id: 1,
    name: "Raúl Bernal",
    occupation: "Ingeniero en sistemas",
    city: "Estado de México",
    description: "Empezando a construir applicaciones",
    src: "https://unavatar.io/apple-music/artist:cachirula",
  },
  {
    id: 2,
    name: "Jos Mosk",
    occupation: "Ingeniero en sistemas",
    city: "Estado de México",
    description: "Front-End Profesional",
    src: "https://unavatar.io/apple-music/artist:cachirula",
  },
  {
    id: 3,
    name: "Diego Mask",
    occupation: "Ingeniero en sistemas",
    city: "Estado de México",
    description: "Back-End Profesional",
    src: "https://unavatar.io/apple-music/artist:cachirula",
  },
];

export default function App() {
  return (
    <main style={styles.page}>
      {persons.map((person) => (
        <TarjetaPresentacion key={person.id} person={person} />
      ))}
    </main>
  );
}
