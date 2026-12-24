import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import ClinicCare from "./pages/ClinicCare.jsx";
import DemoLogin from "./pages/DemoLogin.jsx";
import MemberHome from "./pages/MemberHome.jsx";
import { MotionProvider } from "./hooks/useMotion.jsx";

export { featuredPackages } from "./lib/care.js";

const pages = { "clinic-care": ClinicCare, home: MemberHome, login: DemoLogin };
export function renderPage(name, props) {
  const Page = pages[name];
  return renderToString(
    <StrictMode>
      <MotionProvider>
        <Page {...props} />
      </MotionProvider>
    </StrictMode>,
  );
}

export function render(catalogue, year) {
  return renderToString(
    <StrictMode>
      <MotionProvider>
        <App initialCatalogue={catalogue} initialYear={year} />
      </MotionProvider>
    </StrictMode>,
  );
}
