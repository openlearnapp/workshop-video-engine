# ADR 001: Remotion als Video-Render-Engine

## Status
Accepted

## Context
Wir brauchen eine Möglichkeit, aus Lektions-Inhalten echte MP4-Dateien zu erzeugen — automatisiert, ohne manuellen Schnitt.

## Decision
Remotion als primäre Video-Render-Engine. Videos werden als JSX beschrieben, `npm run render` erzeugt MP4.

## Consequences
+ Vollständig in Code — versionierbar, automatisierbar
+ React-Ökosystem: Animationen, 3D, Audio
+ Kostenlos, Open Source
- Kein echter menschlicher Sprecher ohne externen Dienst
- Render-Zeit: ~2–5 Min pro Video
