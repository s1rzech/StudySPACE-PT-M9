import { useState } from "react";
import { PLACES } from "./data/places";
import Navbar from "./components/Navbar";
import FilterPanel from "./components/FilterPanel";
import PlaceList from "./components/PlaceList";
import "./App.css";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    wifi: true,
    outlet: true,
    atmosphere: "Semua",
  });
  const [savedIds, setSavedIds] = useState([]);

  function handleToggleFacility(facilityKey) {
    setFilters((prev) => ({
      ...prev,
      [facilityKey]: !prev[facilityKey],
    }));
  }

  function handleAtmosphereChange(level) {
    setFilters((prev) => ({
      ...prev,
      atmosphere: level,
    }));
  }

  function handleToggleSave(placeId) {
    setSavedIds((prev) =>
      prev.includes(placeId)
        ? prev.filter((id) => id !== placeId)
        : [...prev, placeId]
    );
  }

  const filteredPlaces = PLACES.filter((place) => {
    const matchesSearch =
      searchQuery === "" ||
      place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.area.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesWifi = !filters.wifi || place.wifi;
    const matchesOutlet = !filters.outlet || place.outlet;
    const matchesAtmosphere =
      filters.atmosphere === "Semua" ||
      place.atmosphere === filters.atmosphere;

    return matchesSearch && matchesWifi && matchesOutlet && matchesAtmosphere;
  });

  const hiddenNoWifiCount = filters.wifi
    ? PLACES.filter((p) => !p.wifi).length
    : 0;

  const activeList = [];
  if (filters.wifi) activeList.push("Wi-Fi");
  if (filters.outlet) activeList.push("Stopkontak");
  if (filters.atmosphere !== "Semua") {
    activeList.push(`Suasana ${filters.atmosphere}`);
  }
  const activeFiltersText =
    activeList.length > 0 ? activeList.join(", ") : "Semua filter";

  return (
    <div id="top" className="app-shell">
      <Navbar savedCount={savedIds.length} />

      <main id="cari" className="container">
        <FilterPanel
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filters={filters}
          onToggleFacility={handleToggleFacility}
          onAtmosphereChange={handleAtmosphereChange}
        />

        <PlaceList
          places={filteredPlaces}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          activeFiltersText={activeFiltersText}
          hiddenNoWifiCount={hiddenNoWifiCount}
        />
      </main>

      <footer className="site-footer">
        <p>© 2026 StudySpace · Data bersifat estimasi (Data Contoh)</p>
      </footer>
    </div>
  );
}
