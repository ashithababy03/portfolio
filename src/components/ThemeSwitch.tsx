import { useEffect, useState } from "react";
import { LuMoon, LuSun } from "react-icons/lu";

function ThemeSwitch() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem("theme") === "dark";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      //
    }
  }, [isDark]);

  return (
    console.log("isDark", isDark),
    (
      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label="Dark theme"
        title={isDark ? "Switch to light theme" : "Switch to dark theme"}
        onClick={() => setIsDark((d) => !d)}
        className="relative flex h-9 w-18 items-center justify-between rounded-full border border-taupe-300 bg-taupe-100 px-0.75 transition-colors dark:border-taupe-700 dark:bg-taupe-800"
      >
        {/* Highlight circle that slides behind the active icon */}
        <span
          aria-hidden="true"
          className={`absolute left-0.75 top-0.75 size-7 rounded-full bg-white shadow-sm transition-transform duration-200 dark:bg-taupe-600 ${
            isDark ? "translate-x-9" : "translate-x-0"
          }`}
        />
        <span className="relative z-10 flex size-7 items-center justify-center">
          <LuSun
            size={16}
            aria-hidden="true"
            className={isDark ? "text-taupe-400" : "text-taupe-900"}
          />
        </span>
        <span className="relative z-10 flex size-7 items-center justify-center">
          <LuMoon
            size={16}
            aria-hidden="true"
            className={isDark ? "text-white" : "text-taupe-600"}
          />
        </span>
      </button>
    )
  );
}

export default ThemeSwitch;
