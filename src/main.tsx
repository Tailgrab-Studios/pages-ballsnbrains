import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { HeadScripts } from "./components/ExternalScripts/index.tsx";

// Renderizar scripts do head
const headRoot = document.createElement("div");
headRoot.id = "head-scripts";
document.head.appendChild(headRoot);
createRoot(headRoot).render(<HeadScripts />);

// Renderizar a aplicação principal com scripts do body
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
    {/* Temporariamente desativado
    <BodyScripts />
    */}
  </StrictMode>
);
