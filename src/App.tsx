import React from "react";
import Greeting from "./Components/Greeting.tsx";
import Counter from "./Components/Counter.tsx";

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>React TypeScript Checkpoint</h1>

      {/* Greeting Component */}
      <Greeting name="Nada" />

      {/* Counter Component */}
      <Counter />
    </div>
  );
}

export default App;
