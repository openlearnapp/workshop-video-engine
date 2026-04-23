# Changelog

## 2026-04-23 — Phase 2: 5 Stil-Optionen

### Experiments

#### 08: Three.js v2 — Canvas-Texturen auf 3D-Körpern

Aufbauend auf Experiment 06 — jetzt mit prozeduralen Texturen auf jedem 3D-Körper:
- `circuitTex()` — Schaltkreis-Traces, Via-Pads, IC-Outlines
- `brushedAlumTex()` — gebürstetes Aluminium (IHS)
- `pcbTex()` — grünes FR4 + Kupfer-Traces
- `pinsTex()` — goldenes LGA-Kontakt-Array

#### 09: CSS 3D Glassmorphismus (Spline-Stil ohne Abo)

Rotierende Glassmorphismus-Karten ohne externe Tools:
- 5 Karten: CPU, RAM, GPU, SSD, Linux
- `transform-style: preserve-3d` + Film Grain via SVG
- Auto-advance 7s, Tastatur-Navigation

#### 10: Studio/Produktfoto-Ästhetik

Helles Design mit weißem Glassmorphismus-Panel:
- Schwebende Spec-Labels um das Produkt
- Professioneller Presenter

#### 11: Canvas-Avatar — HeyGen/Synthesia Stil

Split-Screen 38/62 mit vollständigem prozeduralem Avatar:
- Blinzeln, Sprechen, Atmen — alles animiert
- Voice Activity Bars (7 Balken)
- Content-Canvas: CPU die, RAM data flow, GPU shader, SSD NAND

#### 12: Prozedurale 3D-Modelle — Three.js + GLTFLoader

Komplette Hardware in Three.js ohne externe .glb Dateien:
- CPU: Die + IHS + PCB + LGA-Pins
- RAM: Stick + Chips + Goldkontakte + Heatspreader
- GPU: PCB + Die + VRAM + VRM + PCIe + Heatsink-Fins
- OrbitControls mit autoRotate, Bloom, ACES

### Landing Page

Übersichtsseite mit direkten Links zu allen 12 Experimenten.

---

## 2026-04-20 — Phase 1: Frühe Exploration

### Experiments

#### 01–05: Frühe HTML/CSS Prototypen

Erste Versuche mit reinem HTML/CSS — zu simpel, kein filmischer Look.

#### 06: Three.js Cinematic 3D — erster Durchbruch

ACES Tone Mapping, PBR-Materialien, UnrealBloom, Spring-Physik.

#### 07: CPU-Architektur als SVG (abgebrochen)

SVG-Diagramm — zu flach für ein Video.
