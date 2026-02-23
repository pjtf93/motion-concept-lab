import { useEffect, useState } from "react";
import HeaderWaterEffect from "./components/HeaderWaterEffect.jsx";

const THEMES = ["light", "dark", "system"];

function getInitialTheme() {
  const stored = window.localStorage.getItem("theme");
  return THEMES.includes(stored) ? stored : "system";
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    if (theme === "system") {
      window.localStorage.removeItem("theme");
    } else {
      window.localStorage.setItem("theme", theme);
    }

    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <>
      <HeaderWaterEffect />

      <div className="container">
        <header className="site-header">
          <h1>Header Animation Clone</h1>
          <p>
            WebGL metaball/water effect copied from{" "}
            <a href="https://lucumr.pocoo.org/about/" target="_blank" rel="noreferrer">
              lucumr.pocoo.org/about/
            </a>
            .
          </p>
        </header>

        <section className="theme-switcher" aria-label="Theme selector">
          {THEMES.map((option) => (
            <button
              key={option}
              type="button"
              data-theme={option}
              className={theme === option ? "is-active" : ""}
              onClick={() => setTheme(option)}
            >
              {option.charAt(0).toUpperCase() + option.slice(1)}
            </button>
          ))}
        </section>

        <main className="body">
          <p>Hover the blue header band to trigger the red accent blobs.</p>
        </main>
      </div>
    </>
  );
}
