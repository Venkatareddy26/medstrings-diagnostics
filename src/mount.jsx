import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { MotionProvider } from "./hooks/useMotion.jsx";
import "./styles/styles.css";
import "./styles/polish.css";
import "./styles/fonts.css";
import "./styles/care.css";

export default function mount(Page) {
  const bootstrap = document.getElementById("page-data");
  const props = bootstrap
    ? JSON.parse(bootstrap.textContent)
    : { year: new Date().getFullYear() };
  const root = document.getElementById("root");
  const app = (
    <StrictMode>
      <MotionProvider>
        <Page {...props} />
      </MotionProvider>
    </StrictMode>
  );
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
