"use client";
import { useEffect, useSyncExternalStore } from "react";
import NavBar from "./NavBar";
import Showcase from "./Showcase";
import Work from "./Work";
import RedDot from "./RedDot";
import Footers from "./Footers";

// The page is dark unless the visitor chose light. The choice lives in the
// browser, and an empty value means light.
const listeners = new Set();
const theme = {
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  isDark: () => localStorage.theme !== "",
  set(isDark) {
    localStorage.theme = isDark ? "dark" : "";
    listeners.forEach((listener) => listener());
  },
};

export default function Home() {
  const isDarkMode = useSyncExternalStore(theme.subscribe, theme.isDark, () => true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  return (
    <>
      <NavBar isDarkMode={isDarkMode} setIsDarkMode={theme.set} />
      <main>
        <Showcase />
        <RedDot>
          <Work />
        </RedDot>
      </main>
      <Footers isDarkMode={isDarkMode} />
    </>
  );
}
