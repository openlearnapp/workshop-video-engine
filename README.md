# OpenLearn — Video Experiments

Dieses Repo dokumentiert den Entwicklungsprozess von Lernvideos für die [OpenLearn Plattform](https://open-learn.app).

Ziel: Einen skalierbaren Video-Generator bauen, der aus einer `lektion.yaml` automatisch hochwertige Lernvideos erzeugt.

```
lektion.yaml  →  Video-Engine  →  MP4 / HTML
```

**→ [Landing Page mit allen Experimenten](https://openlearnapp.github.io/video-experiments/)**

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
| 08 | `08-option1-threejs-v2/` | Three.js | Canvas-Texturen: Schaltkreise, LGA-Pins, PCB | ✅ Option 1 |
| 09 | `09-option2-spline/` | CSS 3D | Glassmorphismus-Karten | ✅ Option 2 |
| 10 | `10-option3-blender/` | CSS/HTML | Studio/Produktfoto-Ästhetik | ✅ Option 3 |
| 11 | `11-option4-avatar/` | Canvas | Prozeduraler Avatar, HeyGen-Stil | ✅ Option 4 |
| 12 | `12-option5-gltf/` | Three.js | Prozedurale 3D-Modelle: CPU, RAM, GPU, Board | ✅ Option 5 |

---

## Lokale Entwicklung

```bash
# Alle HTML-Experimente lokal ansehen
npx serve . -p 8090
# → http://localhost:8090/
```
