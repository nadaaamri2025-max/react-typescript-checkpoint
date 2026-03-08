import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
/**
 * Entry point of the React app.
 * - Uses ReactDOM.createRoot (React 18).
 * - Renders the App component inside the "root" div in public/index.html.
 */
const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement, // Type assertion ensures TS knows this is not null
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
