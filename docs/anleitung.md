# Vibewright – Anleitung

*You vibe. It builds.* Diese Anleitung führt durch alles, was Vibewright kann – vom ersten Start bis zum fertigen Projekt.
🇬🇧 English version: [user-guide.md](user-guide.md) · Für Entwickler: [developer-guide.md](developer-guide.md)

---

## Inhalt

1. [Voraussetzungen](#1-voraussetzungen)
2. [Erster Start](#2-erster-start)
3. [Projekt anlegen](#3-projekt-anlegen)
4. [Interview](#4-interview)
5. [Bedarfsanalyse](#5-bedarfsanalyse)
6. [Plan](#6-plan)
7. [Werkzeug-Check](#7-werkzeug-check)
8. [Die Dateien](#8-die-dateien)
9. [Cockpit](#9-cockpit)
10. [Mit Claude umsetzen](#10-mit-claude-umsetzen)
11. [„Mir ist noch was eingefallen“](#11-mir-ist-noch-was-eingefallen)
12. [Einstellungen](#12-einstellungen)
13. [Sprache](#13-sprache)
14. [Limits, Fehler und Pausen](#14-limits-fehler-und-pausen)
15. [Probleme & häufige Fragen](#15-probleme--häufige-fragen)

---

## 1. Voraussetzungen

- **Windows 10 oder 11** (64 Bit) oder **macOS 13 Ventura oder neuer** (Apple Silicon oder Intel)
- **Claude Code**, installiert und angemeldet – siehe [offizielle Anleitung](https://docs.claude.com/en/docs/claude-code/setup). Nativer Installer und npm-Installation funktionieren beide.
- Ein **Claude-Abo** (Pro oder Max empfohlen). Mit API-Key geht es auch, dann wird aber jede Nutzung einzeln abgerechnet – Vibewright weist darauf hin.

Optional: **Obsidian** (mit den Community-Plugins *Dataview* und *Kanban*) und **Git**.

## 2. Erster Start

1. Ein Splash-Screen erscheint für etwa zwei Sekunden.
2. Vibewright prüft, ob Claude Code installiert und angemeldet ist. Fehlt die Anmeldung: **Anmelden** klicken, im Browser anmelden, dann **Erneut prüfen**.
3. **Ablage wählen:** einen gefundenen Obsidian-Vault oder **lokal als .md + .html** (in `Dokumente\Vibewright`, mit HTML-Dashboard für den Browser). Obsidian ist kein Muss; ist die automatische Installation nicht möglich, öffnet Vibewright die offizielle Download-Seite.

Alles lässt sich später in den [Einstellungen](#12-einstellungen) ändern.

## 3. Projekt anlegen

**Neues Projekt** → **Name** und **Idee in einem Satz** → **Los geht's** (oder Enter). Gibt es schon ein Vibewright-Projekt mit dem Namen, fragt Vibewright nach einem anderen – vorhandene Projekte werden nie überschrieben.
Liegt dort nur ein Ordner mit **früheren Notizen** (z. B. aus Obsidian), bietet Vibewright an, ihn zu übernehmen: Die Dateien wandern in den Unterordner `Frühere Notizen`, Claude liest sie und plant vom jetzigen Stand aus weiter. Sind es mehr als 20 Notizen, zeigt Vibewright die noch offenen als Liste an und Claude liest sie nach (bis 200 Notizen, je die ersten 4.000 Zeichen); alle stehen danach in der Notiz „Unterlagen“. Damit alte Dashboards und Punkte in Dataview-Tabellen nicht doppelt auftauchen, bekommt ihre Eigenschaft `typ:` den Zusatz `alt-`.

**Mit einem vorhandenen Projekt weitermachen** – die Knöpfe unter dem Formular:

- **Aus Claude Code übernehmen:** Ordner, in denen du schon mit Claude Code gearbeitet hast.
- **Aus GitHub / Gitea:** deine Repositories. Ein Klick lädt den Code in einen Ordner deiner Wahl. Das Konto trägst du einmal ein (siehe [Einstellungen](#12-einstellungen)).
- **Aus eigenem Ordner:** jeder Ordner auf dem Rechner, einer externen Festplatte, einem NAS oder Netzlaufwerk. Es wird nichts kopiert.

Vibewright liest vorhandene Unterlagen (README, Doku, Notizen, Changelog) und plant vom echten Stand aus weiter: Erledigtes ist schon abgehakt, und gefragt wird nur, was noch fehlt. Welche Dateien gelesen wurden, steht in der Notiz „Unterlagen“.

## 4. Interview

Claude stellt **bis zu zwei Runden mit je bis zu vier Fragen** zu Zielgruppe, Muss-Umfang, Plattform, Erfahrung, Zeit pro Woche und Abgrenzung.

- Eine Frage pro Bildschirm, Antwort per Klick oder Taste **1–4**.
- Einzelauswahl springt automatisch weiter, bei Mehrfachauswahl **Weiter** (oder Enter).
- Passt nichts? **Eigene Antwort** eintippen. **Zurück** geht eine Frage zurück.

## 5. Bedarfsanalyse

🚦 *Erste Freigabe.* Links **Ziel**, **Machbarkeit** (Ampel) und **Rahmen**, rechts die Reiter **Muss**, **Kann später**, **Nicht-Ziele**, **Risiken** (Tasten 1–4).
**Passt so** → weiter. Sonst Wunsch eintippen und **Ändern lassen**. **Später** → Projekt verlassen und später weitermachen.

## 6. Plan

🚦 *Zweite Freigabe.* **3–6 Phasen** nebeneinander, Phase 1 ist immer der kleinste lauffähige Stand. Ein Klick auf eine Phase zeigt alle Schritte und „Fertig, wenn“. Die Schritte sind in Laiensprache geschrieben, Programme kommen von den offiziellen Download-Seiten.

## 7. Werkzeug-Check

🚦 *Dritte Freigabe.* Vibewright prüft **deinen Rechner** und **dein Claude-Setup** (Plugins, Skills, MCP).
Balken: 🟥 fehlt · 🟩 vorhanden · ⬜ nicht nötig. Fehlendes ist vorausgewählt. **Installiert wird nichts** – Angehaktes wird zur Aufgabe in der passenden Phase (Installationen oben, eigene Projekt-Skills unten). Widersprüche zum Plan korrigiert Claude und zeigt sie oben an. **Übernehmen** schreibt alle Dateien.

**Woher die Vorschläge kommen**
- **Dein Rechner:** installierte Programme (prüft Vibewright selbst), deine Claude-Plugins samt ihrer Skills, eigene Skills (auch im Code-Ordner des Projekts) und MCP-Server.
- **Plugin-Kataloge:** alle Marktplätze, die du in Claude Code eingebunden hast (der offizielle zuerst), dazu der Katalog [claude-skills](https://github.com/alirezarezvani/claude-skills) – auch wenn du ihn noch nicht eingebunden hast.
- **[SkillsMP](https://skillsmp.com):** Passt nichts aus den Katalogen, sucht Vibewright dort nach einem fertigen Skill. In Frage kommen nur Skills aus GitHub-Repos mit **mindestens 50.000 Sternen**, die **Claude-kompatibel** sind (gültige `SKILL.md` in einem Repo, das ein Claude-Plugin ist oder den Skill unter `.claude/skills` hat). Claude übernimmt einen nur, wenn er wirklich passt.
- **Download-Links** werden geprüft: Ist einer tot, ersetzt Claude ihn durch die aktuelle Herstellerseite; klappt auch das nicht, steht ⚠ davor.

## 8. Die Dateien

```
Vogelhaus/
├── Vogelhaus – Dashboard.md       Fortschritt, nächster Schritt, Wiedereinstieg, Tabellen
├── Vogelhaus – Dashboard.html     nur bei lokaler Ablage
├── Vogelhaus – Interview.md
├── Vogelhaus – Bedarfsanalyse.md
├── Vogelhaus – Plan.md
├── Vogelhaus – Werkzeug-Check.md
├── Vogelhaus – Ideen.md           sobald du eine Idee einarbeitest
├── Vogelhaus – Unterlagen.md      nur bei übernommenen Projekten: was gelesen wurde
├── Punkte/                        eine Notiz pro Phase mit Checkliste
└── projekthelper-state.json       interner Zustand – bitte nicht bearbeiten
```

Mit **Dataview** gibt es Live-Tabellen, sonst feste Tabellen, die Vibewright bei jeder Änderung neu schreibt. Hat dein Vault eine `Projekte-Kanban.md` mit Spalte `## Backlog`, landen neue Projekte dort. Du kannst auch direkt in Obsidian abhaken – Vibewright liest es ein.

## 9. Cockpit

Oben der **nächste Schritt**, in der Mitte die aktuelle **Phase** mit Checkliste, rechts alle **Phasen**. Abhaken → Häkchen ploppt, Balken gleitet, Dashboard wird aktualisiert; ganze Phase fertig → 🎉 Konfetti. **Dashboard öffnen** und **Ordner** öffnen das Projekt.

- **Phasen umsortieren:** Noch nicht begonnene Phasen lassen sich mit ▲ / ▼ verschieben.
- **Schritt verschieben:** Mit der Maus über einen offenen Schritt fahren und → klicken – er wandert an den Anfang der nächsten Phase.
- **Regeln:** Was Claude beachten soll, für **Alle Projekte** oder **Nur dieses Projekt**. Häufige Regeln fügst du als Baustein per Klick ein.
- **Agenten** (zweiter Reiter bei den Regeln): spezialisierte Helfer für Claude Code per Formular anlegen, ändern und löschen. Vorlagen: Tester, Code-Reviewer, Doku-Schreiber, Sicherheitsprüfer.
- **Archivieren** (oben) packt das Projekt als ZIP in den Ordner `Archiv` deiner Ablage und nimmt es aus der Liste. **Löschen** entfernt es nach einer Rückfrage endgültig. Dein Code-Ordner bleibt in beiden Fällen unberührt.

**Pflege:** Sind bei einem Code-Projekt alle Phasen fertig, erscheint die Kachel **Pflege**. Dort meldest du **🐞 Fehler** und **✨ Wünsche**, Claude plant sie ein. Gehört der Code-Ordner zu einem GitHub- oder Gitea-Repository, zeigt Vibewright auch neue Issues an (beim Öffnen und alle 30 Minuten). In den Plan kommt ein Issue erst, wenn du es übernimmst.

## 10. Mit Claude umsetzen

1. **Nur bei Code-Projekten, beim ersten Mal:** Ordner für den Code wählen.
2. Ist es in den Einstellungen aktiviert und Git installiert, wird der Ordner ein **Git-Projekt** mit erstem Commit.
3. Vibewright schreibt eine **`CLAUDE.md`** mit Projekt, Unterlagen, aktueller Phase, nächstem Schritt und Regeln. Eigene Inhalte einer vorhandenen `CLAUDE.md` bleiben erhalten.
4. **Claude Code startet im Terminal in der App.** Beim ersten Mal fragt Claude, ob du dem Ordner vertraust (Pfeiltasten + Enter).

Während Claude arbeitet: Rückfragen und Freigaben beantwortest du **im Terminal per Tastatur**. Neben **Umsetzung** kreist ein Orb, solange Claude arbeitet, und zeigt **„wartet auf dich“**, wenn du dran bist. Erledigte Schritte hakt Claude ab, die Checkliste rechts zieht live mit. **Zum Cockpit** lässt Claude weiterlaufen, **Sitzung beenden** stoppt ihn. Mehrere Projekte können gleichzeitig eine Sitzung haben, jede in ihrem eigenen Terminal. Die Projektliste links zeigt, wo Claude auf dich wartet; ein Klick auf das Projekt öffnet gleich sein Terminal.

- **Prompt-Tipps:** fertige Sätze wie „Erst den Plan zeigen“. Ein Klick setzt den Satz ins Terminal, du ergänzt ihn und drückst Enter.
- **Bilder und Dateien** einfach ins Terminal ziehen, z. B. einen Screenshot von einem Fehler.
- **Mehr Platz:** Die Phasen-Leiste über dem Terminal klappt per Klick auf die aktuelle Phase ein, die rechte Spalte über den Griff am Rand.

**Update, während Claude arbeitet (Mac)**

1. Unten links auf **Neue Version verfügbar** klicken, dann **Sichern und neu starten**. Vibewright lädt das Update und prüft Prüfsumme und Apple-Signatur.
2. Jede laufende Sitzung schreibt eine **Übergabe**: was erledigt ist, was halb fertig ist, die nächsten Schritte und offene Fragen. Wartet eine Sitzung gerade auf dich, bekommt sie den Auftrag erst, wenn du **Stand sichern** klickst.
3. Sind alle gesichert, startet Vibewright von selbst neu.
4. Danach fragt Vibewright **„Weitermachen, wo du aufgehört hast?“** und zeigt die Projekte, in denen Claude lief. Erst dein Klick startet sie, Claude liest dann zuerst die Übergabe. Mit **Nicht jetzt** startest du sie später selbst; die Übergabe wird auch dann gelesen.

Die Übergabe mit festen Abschnitten und die Frage nach dem Neustart gibt es seit 0.9.0. Du siehst beides also zum ersten Mal, wenn du von 0.9.0 auf eine neuere Version aktualisierst.

Unter Windows öffnet der Hinweis die Download-Seite. Beende laufende Sitzungen, bevor du die neue Version installierst.

## 11. „Mir ist noch was eingefallen“

Gedanken in die Kachel tippen und **Einarbeiten** (oder Strg+Enter). Claude ordnet sie der passenden Phase zu (1–3 Schritte) oder legt eine neue Phase an und weist auf Widersprüche zu früheren Entscheidungen hin. Arbeitet Claude gerade im Terminal, wartet die Idee bis zum Ende des aktuellen Schritts. Protokoll: `… – Ideen.md`.

**Ideen (n)** in der Kachel öffnet die Liste aller Ideen: wartende und schon eingearbeitete (mit Datum und Phase). Dort lässt sich der Text mit **Bearbeiten** korrigieren und ein Eintrag mit **Löschen** entfernen – erst nach einer Rückfrage. Der Plan bleibt dabei unberührt: Bei eingearbeiteten Ideen ändert sich nur die Liste und `… – Ideen.md`, die Schritte in den Phasen bleiben stehen. Eine wartende Idee, die du löschst, wird nicht mehr eingearbeitet.

## 12. Einstellungen

**⚙ Einstellungen** unten in der Seitenleiste. Links wählst du den Bereich – grüner Punkt: alles eingerichtet, roter Punkt: da fehlt noch etwas –, rechts erscheinen seine Einstellungen.

- **Claude:** Status, Anmelden, **Modell** (Haiku = sparsam, Sonnet = Standard, Opus = gründlich, Fable = nur mit Usage Credits, in keinem Abo enthalten). Es gilt für die Planung und neue Terminal-Sitzungen und lässt sich auch im Seitenmenü umstellen. Dort zeigt **Verbrauch** eine Statistik wie `/stats` in Claude Code (Aktivität pro Tag, Kennzahlen, Tokens je Modell im Verlauf) und dazu die Tokens für Planung und Projektordner.
- **Ablage:** Vault oder Ordner, Dataview- und Kanban-Erkennung, Ablage wechseln, Obsidian installieren.
- **Globale Regeln** (bei Claude): die zentrale `CLAUDE.md`, an die sich Claude in jedem Projekt hält, dazu die Agenten für alle Projekte.
- **Git:** Name und E-Mail für Commits, automatische Git-Projekte an/aus.
- **GitHub / Gitea** (bei Git): Konto für Import und Pflege. Ein Zugriffs-Token brauchst du nur für private Repositories und um Issues anzulegen; es wird verschlüsselt auf deinem Rechner gespeichert. Es gilt nur für den Server, zu dem es gehört: Wechselst du den Dienst oder die Adresse, sagt Vibewright vor dem Speichern, dass das alte Token entfernt wird.
- **Fehler melden** (unten): öffnet das Meldeformular auf GitHub, Version und System sind schon eingetragen.
- **Sprache** (oben rechts): 🇩🇪 / 🇬🇧.

> **Datenschutz-Tipp:** Commits enthalten Name und E-Mail. Wer Projekte auf GitHub veröffentlicht, kann hier die `noreply`-Adresse von GitHub eintragen.

## 13. Sprache

Die Flaggen ändern **Oberfläche**, **Claudes Sprache** und **Datei-Namen und Überschriften** neuer Projekte. Die Sprache wird **pro Projekt beim Anlegen** festgelegt – bestehende Projekte bleiben unverändert.

## 14. Limits, Fehler und Pausen

Der Stand wird **nach jedem Schritt gespeichert**. Ist dein Claude-Limit erreicht oder klappt ein Aufruf nicht, bleibt alles erhalten – später **Erneut versuchen**. Eine komplette Laufkarte dauert meist etwa eine Minute und braucht nur wenig Limit.

Unten links zeigen zwei kleine Ringe, wie viel von deinem **5-Stunden-** und **Wochen-Limit** verbraucht ist. Fährst du mit der Maus darüber, siehst du, wann es wieder frei wird. Mit API-Key oder ohne Internet bleiben sie leer.

## 15. Probleme & häufige Fragen

- **SmartScreen-Warnung beim Installieren:** Der Installer für Windows ist noch nicht signiert → *Weitere Informationen → Trotzdem ausführen*.
- **Ist der Installer echt?** Die SHA-256-Prüfsumme mit dem Wert in den Release-Notes (oder `SHA256SUMS.txt`) vergleichen. In PowerShell im Download-Ordner: `(Get-FileHash .\Vibewright.Setup.0.9.0.exe -Algorithm SHA256).Hash` – das Ergebnis muss übereinstimmen.
- **„Claude Code wurde nicht gefunden“:** Claude Code installieren und Vibewright neu starten.
- **Ablage nicht gefunden:** Der Ordner wurde verschoben, gelöscht oder sein Laufwerk ist nicht verbunden. Laufwerk anschließen und erneut prüfen oder eine andere Ablage wählen.
- **Keine Animationen:** In Windows sind die Animationseffekte ausgeschaltet (*Einstellungen → Barrierefreiheit → Visuelle Effekte*).
- **Kleiner Bildschirm:** Unter ca. 720 px Höhe schaltet Vibewright in eine kompakte Ansicht.
- **Werden Daten verschickt?** Vibewright selbst sendet keine Projektdaten. Einmal pro Start fragt es bei GitHub nach, ob es eine neue Version gibt (dann erscheint unten links ein grüner Hinweis; auf dem Mac installiert ein Klick darauf das Update direkt, nachdem jede laufende Claude-Sitzung ihren Stand gesichert hat). Beim Werkzeug-Check lädt es den Katalog *claude-skills* von GitHub, schickt je fehlendem Skill 1–3 englische Stichwörter an die Suche von SkillsMP (nie deine Idee oder deinen Plan) und ruft vorgeschlagene Download-Seiten einmal auf, um sie zu prüfen. Was du mit Claude planst, geht über Claude Code an Anthropic – wie bei jeder Claude-Code-Nutzung.
- **Wo liegen die Einstellungen?** `%APPDATA%\Vibewright\einstellungen.json` (ältere Installationen: `%APPDATA%\ki-projekthelper`). Auf dem Mac: `~/Library/Application Support/Vibewright`.
- **Deinstallieren:** *Windows-Einstellungen → Apps → Vibewright*. Auf dem Mac: Vibewright aus dem Ordner *Programme* in den Papierkorb ziehen. Deine Projekte bleiben erhalten.
