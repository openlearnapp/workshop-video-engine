# Changelog

## 2026-04-23

### Features

#### Remotion: 5 Stil-Optionen zum Vergleich

5 separate Remotion-Compositions mit je 15 Sekunden Preview-Clip für jeden Stil:

- `Option1-Lifestyle` — Echte Pexels-Lifestyle-Fotos als Hintergründe, Ken Burns Effekt, prozeduraler Canvas-Avatar in der Ecke
- `Option2-Cinematic3D` — @remotion/three: CPU-Teile explodieren in 3D, ACES Tone Mapping, Spec-Panel rechts
- `Option3-SplitScreen` — Split-Layout: Avatar 45% links, Content 55% rechts, 3 Slides auto-advance
- `Option4-Dokumentar` — Vollbild-Foto + Ken Burns + roter Akzent (Netflix-Dokumentar-Ästhetik), 3 Kapitel
- `Option5-Terminal` — Matrix Code Rain, Typewriter-Terminal, Scanlines (Hacker/Tech-Ästhetik)

#### Remotion V2: Komplette Lektion mit Lifestyle-Fotos

`LinuxLektion01-V2` — alle 6 Szenen neu gebaut:
- Alle Szenen mit echten Pexels-Fotos als Hintergründe
- Wiederverwendbarer `PhotoBackground`-Komponenten mit Ken Burns
- `SpeakerAvatar` + `VoiceBars` — vollständig prozeduraler gezeichneter Avatar mit Blinzeln, Sprechen, Atmen
- Edge TTS MP3-Audio für alle Szenen

#### 6 Lifestyle-Fotos heruntergeladen

Pexels-Fotos (kostenlos, keine Lizenz nötig) für realistische Hintergründe:
`lifestyle_coding.jpg`, `lifestyle_server.jpg`, `lifestyle_team.jpg`, `lifestyle_chip.jpg`, `lifestyle_code_screen.jpg`, `lifestyle_devices.jpg`

### Experiments

#### 08-option1-threejs-v2

Three.js v2 auf Basis von Experiment 06 — Canvas-Texturen auf jedem 3D-Körper:
- `circuitTex()` — Schaltkreis-Traces + Via-Pads + IC-Outlines
- `brushedAlumTex()` — gebürstetes Aluminium für IHS
- `pcbTex()` — grünes FR4 + Kupfer-Traces
- `pinsTex()` — goldenes LGA-Kontakt-Array
- Spring-Physik + UnrealBloom aus Exp 06 übernommen
- Presenter-Avatar "Alex" mit Sprechblase

#### 09-option2-spline

CSS 3D Glassmorphismus — rotierende Karten ohne Spline-Abo:
- 5 Karten: CPU, RAM, GPU, SSD, Linux
- `transform-style: preserve-3d` + `perspective`
- Film Grain via SVG feTurbulence
- Auto-advance 7s, Tastatur-Navigation

#### 10-option3-blender

Studio/Produktfoto-Ästhetik (heller Hintergrund):
- Weißes Glassmorphismus-Panel rechts
- Schwebende Spec-Labels um das Produkt
- Professioneller Presenter mit 🧑‍🏫

#### 11-option4-avatar

HeyGen/Synthesia-Stil — Split-Screen 38/62:
- Vollständig prozeduraler Canvas-Avatar mit Brille, Iris-Detail, Cheek Blush
- Voice Activity Bars (7 animierte Balken)
- Content-Canvas mit CPU die top-view, RAM data flow, GPU shader, SSD NAND

#### 12-option5-gltf

Three.js mit prozeduralen 3D-Modellen:
- CPU: Die + IHS + PCB + LGA-Pins
- RAM: Stick + Chips + Goldkontakte + Heatspreader
- GPU: PCB + Die + VRAM + VRM + PCIe + Heatsink-Fins
- Motherboard: PCB + Socket + RAM-Slots + Kapazitoren
- OrbitControls mit autoRotate, Bloom, ACES

## 2026-04-22

### Features

#### Remotion: Hardware 3D Demo

`Hardware3DDemo` Composition mit `@remotion/three`:
- Alle 4 Bauteile (CPU, RAM, GPU, SSD) in @remotion/three
- Explosion-Physik: Teile springen auseinander, schweben, versammeln sich neu
- ACES Tone Mapping, 3-Punkt-Beleuchtung

#### Remotion: LinuxLektion01 (V1)

Komplette 5-Minuten-Lektion in Remotion:
- 6 Szenen: Intro, MotherboardScene3D, LinuxUeberall, LinuxProbieren, Varianten, Dateisystem
- Edge TTS Audio (11 MP3-Dateien)
- 24 SVG Hardware-Subkomponenten (keine externen Fotos)
- Chapter Dots Navigation

#### Experiment 07 — CPU-Architektur (abgebrochen)

SVG-basiertes CPU-Architektur-Diagramm mit 5 Blöcken (P-Cores, E-Cores, L3 Cache, IMC, PCIe).
**Ergebnis:** Zu flach — sieht aus wie eine Schul-Grafik, nicht wie ein Video. Nachfolger: 08-12.

## 2026-04-21

### Features

#### Experiment 06 — Three.js Cinematic 3D (Durchbruch)

Erster echter filmischer Look durch:
- **ACES Filmic Tone Mapping** — macht 3D wie Film aus
- **PMREMGenerator + RoomEnvironment** — Metalle reflektieren Umgebung
- **UnrealBloomPass** (threshold 0.45, strength 0.55, radius 0.72)
- **MeshPhysicalMaterial** — clearcoat, metalness, roughness physikalisch korrekt
- **Spring-Physik** — organische Bewegungen (damping, stiffness, mass)
- **CSS2DRenderer** — HTML-Labels folgen 3D-Positionen exakt
- **3-Punkt-Licht** — Key warm, Fill kühl, Rim blau

4 Komponenten × 6 Teile, Phase-Automat: appear → idle → exploding → floating → reassembling → next

## 2026-04-20

### Experiments

#### 01–05: Frühe HTML/CSS Experimente

Erste Versuche mit reinem HTML/CSS:
- `01-linux-was-ist-linux/` — Minimalistisch, erster Entwurf
- `02-linux-cinematic/` — Dark Theme, cinematic Ästhetik
- `03-linux-trailer/` — Trailer-Format, zu kurz
- `04-homepage-concept/` — Lernplattform-UI (falsche Richtung — kein Video)
- `05-lesson-teacher/` — Avatar-Konzept, statisch

**Erkenntnis:** Reine HTML/CSS-Animationen wirken nicht wie Videos. Three.js/WebGL oder echter Renderer nötig.
