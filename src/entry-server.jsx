import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import { MotionProvider } from "./hooks/useMotion.jsx";

export function render(catalogue, year) {
  return renderToString(
    <StrictMode>
      <MotionProvider>
        <App initialCatalogue={catalogue} initialYear={year} />
      </MotionProvider>
    </StrictMode>,
  );
}
