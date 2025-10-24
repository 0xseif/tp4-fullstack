import  { useEffect,useState, createContext, useContext } from "react";
import Time from "./Components/Time";
import UserList from "./Components/UserList";

const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

 useEffect(() => {
    document.body.style.backgroundColor =
      theme === "light" ? "#f9f9f9" : "#1e1e1e";
    document.body.style.color = theme === "light" ? "#111" : "#f9f9f9";
    document.body.style.transition = "0.3s";
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// --- Composant qui permet de changer le thème ---
function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Thème actuel : {theme}</h2>

      {/* On évite de mettre un composant React dans un <h1> */}
      <UserList />

      <button
        onClick={toggleTheme}
        style={{
          padding: "10px 20px",
          backgroundColor: theme === "light" ? "#333" : "#ddd",
          color: theme === "light" ? "#fff" : "#000",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          marginTop: "10px",
        }}
      >
        {theme === "light" ? "🌙 Mode sombre" : "☀️ Mode clair"}
      </button>
    </div>
  );
}

// --- Composant racine ---
function App() {
  return (
    <ThemeProvider>
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h1>Application React — Hooks & Thème</h1>
        <Time />
        <ThemeToggle />
      </div>
    </ThemeProvider>
  );
}

export default App;
