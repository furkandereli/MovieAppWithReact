import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";

export default function ThemeSelector() {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <div className="theme-selector">
      <button
        className={`btn btn-outline-secondary ms-1 d-flex align-items-center justify-content-center`}
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      >
        <i
          className={`bi bi-moon-stars${
            theme === "dark" ? " text-white" : "-fill"
          }`}
        ></i>
      </button>
    </div>
  );
}
