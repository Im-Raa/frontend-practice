export default function App() {
  return (
    <main style={styles.page}>
      <TarjetaPresentacion />
    </main>
  );
}

function TarjetaPresentacion() {
  return (
    <article style={styles.card}>
      <img
        src="https://unavatar.io/apple-music/artist:cachirula"
        alt="Cachis"
        style={styles.avatar}
      />
      <h1 style={styles.name}>Raúl Bernal</h1>
      <p style={styles.occupation}>Ingeniero en sistemas</p>
      <p style={styles.city}>Estado de México</p>
      <p style={styles.description}>
        Empezando a construir applicaciones jijiji
      </p>
    </article>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f3f4f6",
    fontFamily: "system-ui, -apple-system, sans-serif",
    padding: "16px",
    margin: 0,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    padding: "28px",
    maxWidth: "340px",
    width: "100%",
    textAlign: "center",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
    border: "1px solid #e5e7eb",
  },
  avatar: {
    width: "92px",
    height: "92px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "16px",
  },
  name: {
    margin: "0 0 4px 0",
    fontSize: "22px",
    fontWeight: "700",
    color: "#111827",
  },
  occupation: {
    margin: "0 0 6px 0",
    fontSize: "15px",
    fontWeight: "600",
    color: "#2563eb",
  },
  city: {
    margin: "0 0 14px 0",
    fontSize: "13px",
    color: "#6b7280",
  },
  description: {
    margin: 0,
    fontSize: "14px",
    lineHeight: "1.5",
    color: "#374151",
  },
};
