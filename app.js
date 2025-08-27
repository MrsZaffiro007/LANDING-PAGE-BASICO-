const { useState } = React;

function ListaComponent() {
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");

  const agregarItem = () => {
    if (input.trim() !== "") {
      setItems([...items, input.trim()]);
      setInput("");
    }
  };

  return (
    <div style={{ width: "100%", maxWidth: "500px" }}>
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Agregar una idea..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ flex: 1, padding: "0.5rem" }}
        />
        <button onClick={agregarItem}>Agregar</button>
      </div>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {items.map((item, index) => (
          <li key={index} style={{
            background: "#e0f7fa",
            padding: "0.75rem",
            borderRadius: "4px",
            marginBottom: "0.5rem"
          }}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<ListaComponent />);
