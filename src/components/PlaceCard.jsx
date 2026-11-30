export default function PlaceCard({ place, isSaved, onToggleSave }) {
  return (
    <article className="place-card">
      <div className="card-top">
        <span className="badge-example">Data Contoh</span>
        <span className="atmosphere-tag">Suasana: {place.atmosphere}</span>
      </div>

      <h2>{place.name}</h2>
      <p className="place-area">{place.area}</p>
      <p className="place-hours">Jam operasional: {place.hours}</p>

      <ul className="facility-list">
        <li>Wi-Fi: {place.wifi ? "Tersedia" : "Tidak tersedia"}</li>
        <li>Stopkontak: {place.outlet ? "Tersedia" : "Tidak tersedia"}</li>
      </ul>

      <button
        type="button"
        className={`save-btn ${isSaved ? "saved" : ""}`}
        aria-pressed={isSaved}
        aria-label={
          isSaved
            ? `Hapus ${place.name} dari favorit`
            : `Simpan ${place.name} ke favorit`
        }
        onClick={() => onToggleSave(place.id)}
      >
        {isSaved ? "♥ Tersimpan di Favorit" : "♡ Simpan ke Favorit"}
      </button>
    </article>
  );
}
