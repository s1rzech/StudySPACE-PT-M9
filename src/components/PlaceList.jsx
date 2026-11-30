import PlaceCard from "./PlaceCard";

export default function PlaceList({
  places,
  savedIds,
  onToggleSave,
  activeFiltersText,
  hiddenNoWifiCount,
}) {
  return (
    <section aria-labelledby="results-heading">
      <div className="results-header">
        <h1 id="results-heading" aria-live="polite">
          {places.length} tempat ditemukan{" "}
          <span className="filter-summary">({activeFiltersText})</span>
        </h1>
      </div>

      {places.length === 0 ? (
        <p className="empty-state">
          Tidak ada tempat yang cocok dengan kata kunci atau filter aktif.
        </p>
      ) : (
        <div className="cards-grid">
          {places.map((place) => (
            <PlaceCard
              key={place.id}
              place={place}
              isSaved={savedIds.includes(place.id)}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      )}

      {hiddenNoWifiCount > 0 && (
        <p className="wifi-note">
          Catatan: {hiddenNoWifiCount} tempat disembunyikan karena tidak
          memiliki fasilitas Wi-Fi.
        </p>
      )}
    </section>
  );
}
