# Experiment 13 — Cinematic Opa "Was ist Geschichte?"

**Probe für Geschichts-Workshop** (Lektion 1, Block 1: Antike + Mittelalter).

## Was hier zu sehen ist

- 80 Sekunden Intro: Opa erklärt seiner Enkelin Tilda was Geschichte ist
- 6 Szenen wechseln synchron zur Erzählung (Wohnzimmer → Wort GESCHICHTE → 4 Aspekte → 3 Wege → Spiegel → Germanen-Wald)
- Charaktere bewegen sich zwischen Szenen
- Konzepte fliegen rein (GSAP-Animation)
- Cinema-Look (Letterbox + Vignette + Filmkorn + Lens-Flare)

## Tech-Stack (alles kostenlos)

| Element | Tool | Kosten |
|---|---|---|
| Stimme Opa + Tilda | Edge TTS (kostenlos) | 0 € |
| Atem + Lachen | ElevenLabs Sound Effects | ~250 Credits = 0,02 € |
| Musik | FFmpeg-Synth Pad | 0 € |
| Animation | GSAP 3.12 (Webflow lizenziert, gratis) | 0 € |
| Charaktere | SVG selbst gezeichnet (provisorisch) | 0 € |
| Hintergründe | CSS-Gradients + SVG | 0 € |

## Was Felix bewerten soll

1. **Voice-Mix:** Edge TTS Opa-Stimme + ElevenLabs Atem/Lachen — natürlich genug?
2. **Animation:** Tempo der Szenen-Wechsel, Camera-Push-Ins, Stagger-Animationen
3. **Storytelling:** Begriff "Geschichte" → 4 Aspekte → 3 Wege → "Wer du bist" → Übergang Germanen
4. **Charakter-Stil:** SVGs sind provisorisch — werden durch Pinokio-Flux-Bilder ersetzt
5. **Cinema-Look:** Letterbox, Vignette, Filmkorn — passt der Stil?

## Lokal öffnen

```bash
cd workshop-video-engine
python3 -m http.server 8090
```

Browser: `http://localhost:8090/13-cinematic-opa-history/`

## Live (nach Merge)

`https://open-learn.app/workshop-video-engine/13-cinematic-opa-history/`
