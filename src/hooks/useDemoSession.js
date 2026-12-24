import { useEffect, useState } from "react";

// DEMO ONLY. This is not authentication: it switches sample content on for the
// current tab. Replace it with the real Medstrings login before launch.
const KEY = "medstrings-demo";
export const demoPatient = "Demo Patient";
// Public sample details shown on the login page. Never put a real login here:
// everything in this file is delivered to visitors.
export const demoLogin = { username: "demo", password: "demo123" };
export const isDemoLogin = (username, password) =>
  username.trim().toLowerCase() === demoLogin.username &&
  password === demoLogin.password;

export function startDemo() {
  try {
    sessionStorage.setItem(KEY, "yes");
  } catch {
    /* Without storage the homepage opens in its signed-out state. */
  }
  window.location.assign("/home/");
}

export function endDemo() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    /* Nothing was stored. */
  }
  window.location.assign("/login/");
}

export default function useDemoSession() {
  // Match the prerendered signed-out HTML first, then read the browser.
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => {
    try {
      setSignedIn(sessionStorage.getItem(KEY) === "yes");
    } catch {
      /* Stay signed out. */
    }
  }, []);
  return signedIn;
}
