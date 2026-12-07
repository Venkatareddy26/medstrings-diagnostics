import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { MotionProvider } from "./hooks/useMotion.jsx";
import "./styles/styles.css";
import "./styles/polish.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <MotionProvider>
      <App />
    </MotionProvider>
  </StrictMode>,
);
