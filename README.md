# StudySpace — PT M9 (Vite + React)

Implementasi ulang halaman **Hasil Pencarian dan Filter Pencarian Aktif (Cari Tempat)** dari wireframe Tugas 1 ke dalam proyek **Vite + React** berbasis komponen, props, state imutabel, dan rendering daftar dengan `key` stabil.

## Pohon Komponen

- `App` *(root — menyimpan lifted state: `searchQuery`, `filters`, `savedIds`)*
  - `Navbar` *(props: `savedCount`; state lokal: `isMenuOpen`)*
  - `FilterPanel` *(props: `searchQuery`, `onSearchChange`, `filters`, `onToggleFacility`, `onAtmosphereChange`; state lokal: `inputText`, `errorMsg`)*
  - `PlaceList` *(props: `places`, `savedIds`, `onToggleSave`, `activeFiltersText`, `hiddenNoWifiCount`; state: tidak ada)*
    - `PlaceCard` *(props: `place`, `isSaved`, `onToggleSave`; state: tidak ada)*

## Struktur Folder

```text
StudySPACE-PT-M9/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── data/
    │   └── places.js
    └── components/
        ├── Navbar.jsx
        ├── FilterPanel.jsx
        ├── PlaceList.jsx
        └── PlaceCard.jsx
```

## Cara Menjalankan

1. Install dependensi:
   ```bash
   npm install
   ```
2. Jalankan server pengembangan lokal:
   ```bash
   npm run dev
   ```
3. Build untuk produksi (opsional):
   ```bash
   npm run build
   ```
