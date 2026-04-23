# OpenLearn — Video Experiments

Dieses Repo dokumentiert den Entwicklungsprozess von Lernvideos für die [OpenLearn Plattform](https://open-learn.app).

Ziel: Einen skalierbaren Video-Generator bauen, der aus einer `lektion.yaml` automatisch hochwertige Lernvideos erzeugt.

```
lektion.yaml  →  Video-Engine  →  MP4 / HTML
```

**→ [Landing Page mit allen Experimenten](https://openlearnapp.github.io/video-experiments/)**

---

## Entwicklungs-Chronik

Die Experimente sind nummeriert und zeigen den echten Fortschritt — inklusive Sackgassen und Verbesserungen.

| # | Ordner | Technik | Was gelernt | Status |
|---|--------|---------|-------------|--------|
| 01 | `01-linux-was-ist-linux/` | HTML/CSS | Erster Entwurf — zu simpel | Archiv |
| 02 | `02-linux-cinematic/` | HTML/CSS | Cinematic dark theme | Archiv |
| 03 | `03-linux-trailer/` | HTML/CSS | Trailer-Stil, zu kurz | Archiv |
| 04 | `04-homepage-concept/` | HTML/CSS | Lernplattform-UI, falsche Richtung | Archiv |
| 05 | `05-lesson-teacher/` | HTML/CSS | Avatar + Erklärung | Archiv |
| 06 | `06-threejs-cinematic-3d/` | Three.js + WebGL | **Durchbruch**: ACES, PBR, Bloom, Spring-Physik — sieht filmisch aus | ✅ Referenz |
| 07 | `07-cpu-real-architecture/` | SVG | CPU-Architektur als Diagramm — zu flach | Abgebrochen |
| 08 | `08-option1-threejs-v2/` | Three.js | Canvas-Texturen auf 3D-Körpern: Schaltkreise, LGA-Pins | ✅ Option 1 |
| 09 | `09-option2-spline/` | CSS 3D | Glassmorphismus-Karten, Spline-Stil ohne Abo | ✅ Option 2 |
| 10 | `10-option3-blender/` | CSS/HTML | Studio/Produktfoto-Ästhetik, helles Design | ✅ Option 3 |
| 11 | `11-option4-avatar/` | Canvas | Vollständiger prozeduraler Avatar, HeyGen-Stil | ✅ Option 4 |
| 12 | `12-option5-gltf/` | Three.js + GLTFLoader | Prozedurale 3D-Modelle: CPU, RAM, GPU, Motherboard | ✅ Option 5 |
| R | `remotion-workshop-videos/` | Remotion + React | **Finale Render-Pipeline**: JSX → MP4, Edge TTS Audio, Lifestyle-Fotos | 🔄 Aktiv |

---

## Der Remotion-Ansatz (finale Richtung)

Remotion erlaubt es, Videos mit React-Komponenten zu beschreiben und als echte MP4-Dateien zu rendern.

```
lektion.yaml
    ↓
Remotion-Composition (JSX)
    ↓
npm run render → out/linux-lektion-01.mp4
```

**5 Stil-Optionen** — direkt im Remotion Studio vergleichbar unter `http://localhost:3001`:

| Composition ID | Stil |
|----------------|------|
| `Option1-Lifestyle` | Echte Foto-Hintergründe + Speaker-Avatar |
| `Option2-Cinematic3D` | 3D CPU explodiert — @remotion/three |
| `Option3-SplitScreen` | Avatar links / Content rechts (HeyGen-Stil) |
| `Option4-Dokumentar` | Vollbild-Foto + Ken Burns (Netflix-Stil) |
| `Option5-Terminal` | Matrix-Regen, Typewriter, Terminal-Film |

---

## Technischer Stack

| Paket | Version | Wofür |
|-------|---------|-------|
| remotion | 4.0.451 | Video-Render-Engine |
| @remotion/three | 4.0.451 | Three.js in Remotion |
| three | r170+ | 3D-Engine |
| react | 19.x | Komponenten |
| Edge TTS | — | Natürliche Sprachausgabe (DE) |

---

## Lokale Entwicklung

```bash
# Alle HTML-Experimente lokal ansehen
npx serve . -p 8090
# → http://localhost:8090/

# Remotion Studio starten (interaktive Vorschau)
cd remotion-workshop-videos
npm install
npm run studio
# → http://localhost:3001

# Video als MP4 rendern
npm run render
# → out/linux-lektion-01.mp4
```

---

## Wichtige Erkenntnisse

1. **Experiment 06** war der erste echte Durchbruch — ACES Tone Mapping + PBR-Materialien lassen 3D filmisch aussehen
2. **Flache Animationen** (01–05, 07) reichen nicht — man braucht echte 3D-Tiefe oder echte Foto-Hintergründe
3. **Remotion** ist die richtige Render-Pipeline — Code beschreibt das Video, `npm run render` produziert MP4
4. **Lifestyle-Fotos** als Hintergrund (echte Aufnahmen von Personen, Serverräumen, Hardware) machen Videos sofort glaubwürdiger
5. **Edge TTS** (kostenlos, offline) liefert gute deutsche Sprachausgabe ohne KI-Abo

---

## Nächste Schritte

- [ ] Einen Stil wählen (Entscheidung ausstehend)
- [ ] Echte Stock-Video-Clips als Hintergründe einbinden (Pexels, kostenlos)
- [ ] YAML-Schema für Lektionen definieren (`lektion.yaml → Video`)
- [ ] Template auf andere Kurse ausweiten (Arabisch, Spanisch, k0rdent)
