#!/usr/bin/env bash
# Generate voiceover with Edge TTS Neural voices + natural pacing
# Edge TTS uses Microsoft Azure Neural voices — the best free German TTS available
# Voices used:
#   de-DE-FlorianMultilingualNeural  — männlich, sehr natürlich, modern  (Alex)
#   de-DE-SeraphinaMultilingualNeural — weiblich, sehr natürlich          (Mia, Lin)
#   de-DE-KillianNeural              — männlich, klar, professionell      (Sam)

set -e
PUB="$(dirname "$0")/../public/audio"
mkdir -p "$PUB"

say() {
  local voice="$1" text="$2" name="$3"
  echo "  🎙️  $name  [$voice]"
  uvx edge-tts --voice "$voice" --rate="-8%" --text "$text" --write-media "$PUB/$name.mp3" 2>/dev/null
}

ALEX="de-DE-FlorianMultilingualNeural"
MIA="de-DE-SeraphinaMultilingualNeural"
SAM="de-DE-KillianNeural"
LIN="de-DE-SeraphinaMultilingualNeural"

echo "🎵 Edge TTS Neural — generiere Audio..."
echo ""

echo "📚 Intro"
say "$LIN" \
"Was ist Linux? Heute lernst du alles — von Grund auf. Einfach erklärt, so dass du danach wirklich verstehst, was dahinter steckt." \
"00-intro-title"

echo ""
echo "📚 Betriebssystem"

say "$ALEX" \
"Hey, schau mal — das ist eine echte Hauptplatine. Das Herz jedes Computers. Auf den ersten Blick sieht das kompliziert aus... aber keine Sorge. Wir schauen uns jeden Teil einzeln an." \
"01-alex-platine"

say "$ALEX" \
"Okay, ich nehme jetzt alle Teile raus. So können wir jeden einzeln anschauen. Los geht's!" \
"01-alex-explode"

say "$ALEX" \
"Die CPU — das ist das Gehirn. Alles was du am Computer machst, berechnet die CPU. Jeden Klick, jede Zeile Code, jede Webseite die geladen wird. Sie macht das in Millisekunden — Milliarden Berechnungen pro Sekunde. Ohne die CPU? Passiert gar nichts." \
"01-cpu-erklaerung"

say "$ALEX" \
"Der RAM — das ist das Kurzzeitgedächtnis. Alles was gerade offen ist, liegt hier drin. Deine Browser-Tabs, dein Musikplayer, deine Dokumente. Wichtig zu wissen: Wenn du den PC ausschaltest, vergisst der RAM alles — wie ein Whiteboard, das gelöscht wird." \
"01-ram-erklaerung"

say "$ALEX" \
"Die Grafikkarte — also die GPU. Die berechnet alles was du siehst. Jedes Pixel, jede Animation, jedes 3D-Spiel. Sie ist extrem spezialisiert auf visuelle Berechnungen und dabei viel schneller als die CPU." \
"01-gpu-erklaerung"

say "$ALEX" \
"Die SSD — das Langzeitgedächtnis. Hier ist alles dauerhaft gespeichert. Fotos, Videos, Programme, dein ganzes Betriebssystem. Auch wenn der Strom weg ist — die SSD vergisst nichts." \
"01-ssd-erklaerung"

say "$ALEX" \
"Okay, jetzt haben wir alle Teile gesehen. CPU, RAM, GPU, SSD. Tolle Komponenten. Aber... wer koordiniert das alles? Wer sagt der CPU was sie rechnen soll? Wer teilt dem RAM mit, welches Programm wie viel bekommt? Genau das macht das Betriebssystem." \
"01-alex-betriebssystem"

say "$ALEX" \
"Das Betriebssystem sitzt genau in der Mitte — zwischen deinen Programmen und der Hardware. Es ist der Manager. Und Linux ist genau so ein Betriebssystem. Das Besondere daran: Linux ist Open Source. Das heißt, der komplette Code ist öffentlich — jeder kann ihn lesen, verändern, und benutzen. Kostenlos. Für immer." \
"01-betriebssystem-definition"

echo ""
echo "📚 Linux überall"

say "$MIA" \
"Weißt du was? Du benutzt Linux wahrscheinlich jeden Tag — ohne es zu wissen. Wenn du eine Website öffnest, antwortet fast immer ein Linux-Server. Sechsundneunzig Prozent aller Server weltweit laufen auf Linux. Das ist quasi überall." \
"02-mia-linux-ueberall"

say "$MIA" \
"Und das Stichwort ist Open Source. Was bedeutet das eigentlich? Stell dir vor, Coca-Cola würde das geheime Rezept einfach veröffentlichen. Für alle, kostenlos. Das macht Linux. Jede Zeile Code ist öffentlich sichtbar. Jeder kann sie lesen, verbessern, weitergeben. Das ist der Grund warum Linux so verbreitet ist." \
"02-mia-opensource"

say "$MIA" \
"Warum ist das wichtig für dich? Ganz einfach. Wer Linux kann, der versteht wie das Internet wirklich funktioniert. Der kann eigene Server betreiben. Der kann mit einem Raspberry Pi für 35 Euro Projekte bauen, die sonst tausende Euro kosten würden. Linux-Kenntnisse sind heute Gold wert." \
"02-mia-warum-wichtig"

echo ""
echo "📚 Linux ausprobieren"

say "$MIA" \
"Das Beste an Linux? Du kannst es sofort ausprobieren — ohne irgendwas zu installieren. Ich zeige dir wie. Und der einfachste Weg dauert buchstäblich zehn Sekunden." \
"03-mia-intro"

say "$MIA" \
"Einfach die Website webminal.org im Browser öffnen. Fertig. Du hast sofort ein echtes Linux-Terminal, direkt im Browser. Kein Download, kein Risiko, nichts zu konfigurieren. Einfach die Seite öffnen und loslegen." \
"03-mia-webminal"

echo ""
echo "📚 Varianten"

say "$SAM" \
"Linux gibt es nicht nur in einer Version. Es gibt viele verschiedene Varianten — die nennt man Distributionen, oder kurz Distros. Stell dir das so vor: Der Linux-Kern ist wie ein Motor. Und verschiedene Teams bauen dann ihr eigenes Auto darum herum." \
"04-sam-varianten-intro"

say "$SAM" \
"Das Großartige daran: Die Befehle die du in diesem Kurs lernst, die funktionieren überall. Egal ob Ubuntu, Debian, Kali oder Raspberry Pi OS — du lernst einmal, und kannst es auf allen Systemen anwenden. Das ist der Vorteil von Linux." \
"04-sam-alle-varianten"

echo ""
echo "📚 Dateisystem"

say "$LIN" \
"Jetzt schauen wir uns an, wie Linux Dateien organisiert. In Linux ist alles wie ein Baum aufgebaut. Ganz oben steht der Stamm — man schreibt ihn als einfachen Schrägstrich, und nennt ihn Root. Das bedeutet auf Deutsch Wurzel. Von dort aus verzweigt sich alles." \
"05-lin-dateisystem-intro"

say "$LIN" \
"Ein praktischer Tipp: Das Tilde-Zeichen ist eine Abkürzung für deinen persönlichen Ordner. Wenn du also tilde schreibst, meint Linux automatisch dein Home-Verzeichnis. Das spart viel Tipparbeit." \
"05-lin-tilde"

say "$LIN" \
"Tippe jetzt ls slash im Terminal. Du siehst alle Ordner ganz oben im Baum. Herzlichen Glückwunsch — das ist dein erster echter Linux-Befehl!" \
"05-lin-erster-befehl"

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ Fertig! Alle MP3s in: $PUB"
