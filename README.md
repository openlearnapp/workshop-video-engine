# OpenLearn — Video Experiments

Dieses Repo dokumentiert den Entwicklungsprozess von Lernvideos für die [OpenLearn Plattform](https://open-learn.app).

Ziel: Einen skalierbaren Video-Generator bauen, der aus einer `lektion.yaml` automatisch hochwertige Lernvideos erzeugt.

```
lektion.yaml  →  Video-Engine  →  MP4 / HTML
```

---

## Entwicklungs-Chronik

| # | Ordner | Technik | Was gelernt | Status |
|---|--------|---------|-------------|--------|
| 01 | `01-linux-was-ist-linux/` | HTML/CSS | Erster Entwurf — zu simpel | Archiv |
| 02 | `02-linux-cinematic/` | HTML/CSS | Cinematic dark theme | Archiv |
| 03 | `03-linux-trailer/` | HTML/CSS | Trailer-Stil, zu kurz | Archiv |
| 04 | `04-homepage-concept/` | HTML/CSS | Lernplattform-UI, falsche Richtung | Archiv |
| 05 | `05-lesson-teacher/` | HTML/CSS | Avatar + Erklärung | Archiv |
| 06 | `06-threejs-cinematic-3d/` | Three.js + WebGL | **Durchbruch**: ACES, PBR, Bloom, Spring-Physik | ✅ Referenz |
| 07 | `07-cpu-real-architecture/` | SVG | CPU-Diagramm — zu flach | Abgebrochen |

---

## Wichtige Erkenntnisse (Phase 1)

1. Reine HTML/CSS-Animationen wirken nicht wie Videos — zu statisch
2. **Experiment 06** war der erste echte Durchbruch — ACES + PBR + Bloom macht 3D filmisch
3. Flache SVG-Diagramme (07) funktionieren nicht — man braucht echte 3D-Tiefe

---

## Lokale Entwicklung

```bash
# Alle HTML-Experimente lokal ansehen
npx serve . -p 8090
# → http://localhost:8090/
```
