import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";

export default function Pagination({
  page,
  totalPages,
  setSearchParams,
  query,
}) {
  const { theme } = useContext(ThemeContext);
  const textColor = theme === "dark" ? "light" : "dark";

  return (
    <div className="container py-3">
      <div className="border p-3">
        <div className="d-flex justify-content-between align-items-center">
          <button
            className={`btn btn-outline-${textColor}`}
            disabled={page <= 1}
            onClick={() =>
              setSearchParams({ q: query, page: Number(page) - 1 })
            }
          >
            Geri
          </button>
          <span>
            Sayfa {page} / {totalPages}
          </span>
          <button
            className={`btn btn-outline-${textColor}`}
            disabled={page >= totalPages}
            onClick={() =>
              setSearchParams({ q: query, page: Number(page) + 1 })
            }
          >
            İleri
          </button>
        </div>
      </div>
    </div>
  );
}
