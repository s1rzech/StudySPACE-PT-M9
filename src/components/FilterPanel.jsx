import { useState } from "react";

const ATMOSPHERES = ["Semua", "Tenang", "Sedang", "Ramai"];

export default function FilterPanel({
  searchQuery,
  onSearchChange,
  filters,
  onToggleFacility,
  onAtmosphereChange,
}) {
  const [inputText, setInputText] = useState(searchQuery);
  const [errorMsg, setErrorMsg] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = inputText.trim();

    if (trimmed.length === 1) {
      setErrorMsg("Masukkan minimal 2 karakter untuk mencari tempat.");
      return;
    }

    setErrorMsg("");
    onSearchChange(trimmed);
  }

  function handleInputChange(event) {
    const val = event.target.value;
    setInputText(val);

    if (val.trim() === "") {
      setErrorMsg("");
      onSearchChange("");
    }
  }

  return (
    <section className="filter-panel" aria-label="Pencarian dan filter tempat">
      <form className="search-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="search-input" className="sr-only">
          Cari nama atau area tempat belajar
        </label>
        <div className="search-row">
          <input
            id="search-input"
            type="search"
            className="search-input"
            placeholder="Cari nama tempat atau area (mis. BSD, Serpong)..."
            value={inputText}
            onChange={handleInputChange}
            aria-invalid={errorMsg ? "true" : undefined}
            aria-describedby={errorMsg ? "search-error" : undefined}
          />
          <button type="submit" className="btn-primary">
            Cari
          </button>
        </div>
        {errorMsg && (
          <p id="search-error" className="error-text" role="alert">
            {errorMsg}
          </p>
        )}
      </form>

      <div className="filter-groups">
        <div className="filter-group" role="group" aria-label="Filter fasilitas">
          <span className="filter-label">Fasilitas:</span>
          <button
            type="button"
            className={`chip ${filters.wifi ? "active" : ""}`}
            aria-pressed={filters.wifi}
            onClick={() => onToggleFacility("wifi")}
          >
            Wi-Fi
          </button>
          <button
            type="button"
            className={`chip ${filters.outlet ? "active" : ""}`}
            aria-pressed={filters.outlet}
            onClick={() => onToggleFacility("outlet")}
          >
            Stopkontak
          </button>
        </div>

        <div className="filter-group" role="group" aria-label="Filter suasana">
          <span className="filter-label">Estimasi Suasana:</span>
          {ATMOSPHERES.map((level) => (
            <button
              key={level}
              type="button"
              className={`chip ${filters.atmosphere === level ? "active" : ""}`}
              aria-pressed={filters.atmosphere === level}
              onClick={() => onAtmosphereChange(level)}
            >
              {level}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
