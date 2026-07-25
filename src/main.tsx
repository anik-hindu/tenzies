import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const root = document.getElementById("root") as HTMLElement;

if (!root) {
  throw new Error(
    "Failed to find the root element. Ensure it exists in your index.html.",
  );
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
