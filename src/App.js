import React, { useEffect, useState, useCallback } from "react";
import "./App.scss";
import TopNavbar from "./components/TopNavbar";
import About from "./components/About";
import Resume from "./components/Resume";
import Certifications from "./components/Certifications";

const DEFAULT_THEME = "dark";
const DEFAULT_BRAND_NAME = "Richard LH";

const App = () => {
  const [theme, setTheme] = useState(DEFAULT_THEME);
  const [brandName, setBrandName] = useState(DEFAULT_BRAND_NAME);

  useEffect(() => {
    document.documentElement.lang = "en";
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const controller = new AbortController();

    const loadSharedMetadata = async () => {
      try {
        const response = await fetch("portfolio_shared_data.json", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) return;

        const data = await response.json();
        const name = data?.basic_info?.name;
        if (name) {
          setBrandName(name);
          document.title = name;
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error loading shared metadata:", error);
        }
      }
    };

    loadSharedMetadata();
    return () => controller.abort();
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"));
  }, []);

  return (
    <div className="app-shell">
      <TopNavbar
        brandName={brandName}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />
      <main className="app-main">
        <About />
        <Resume />
        <Certifications />
      </main>
    </div>
  );
};

export default App;
