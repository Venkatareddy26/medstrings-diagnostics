import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import { MotionProvider } from "./hooks/useMotion.jsx";
import "./styles/styles.css";
import "./styles/polish.css";
import "./styles/fonts.css";
import "./styles/memberships.css";

const bootstrap = document.getElementById("page-data");
const { catalogue, year } = bootstrap ? JSON.parse(bootstrap.textContent) : {};
const root = document.getElementById("root");
const app = (
  <StrictMode>
    <MotionProvider>
      <App initialCatalogue={catalogue} initialYear={year} />
    </MotionProvider>
  </StrictMode>
);
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
