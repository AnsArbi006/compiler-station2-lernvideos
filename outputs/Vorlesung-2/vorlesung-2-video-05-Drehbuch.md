# Vorlesung 2, Video 5 von 8: Geschachtelte Ausdrücke parsen

Termin: **16.11.2026** · Dauer: **7:09** · **15 Kapitel**

## Video-Inhalt

Vollständiger gesprochener Erklärungstext in der Reihenfolge des Videos.

### 1. Eine Rechnung steckt in einer Rechnung · 0:03

Unser Beispiel lautet: acht minus die Summe aus zwei und eins, danach noch minus eins. In L-Int steht der Operator jeweils vorn. Wir zeichnen jetzt langsam nach, wie der Parser daraus einen Baum baut. Die eigentliche Rechnung kommt erst danach. Zuerst müssen wir verstehen, was zusammengehört.

**Merksatz:** Klammern bestimmen, welche Teile zusammengehören.

### 2. Die äußere Subtraktion beginnt · 0:30

Der Parser sieht die öffnende Klammer und direkt danach Minus. Er wählt deshalb die Methode für eine Subtraktion. Diese Methode verbraucht zuerst die Klammer und dann das Minus-Token. Danach steht der Cursor auf der acht. Der Operator ist erkannt, seine beteiligten Ausdrücke fehlen aber noch.

**Merksatz:** Jede Methode verbraucht ihren eigenen Anfang.

### 3. Zwei Operanden sind Pflicht · 0:55

Ein Operand ist ein Ausdruck, auf den ein Operator angewendet wird. Für unsere Addition und Subtraktion verlangt die Grammatik mindestens zwei Operanden. Deshalb rufen wir parseEform zweimal verpflichtend auf. Eine Schleife nur für beliebig viele zusätzliche Operanden reicht dafür nicht. Sonst könnte versehentlich auch eine Operation mit nur einem Ausdruck durchrutschen.

**Merksatz:** Mindestens zwei Operanden müssen wirklich gelesen werden.

### 4. Der erste Operand ist einfach · 1:25

Der erste Aufruf von parseEform steht auf der acht. Er erkennt das Zahlentoken und baut einen IntLiteral-Knoten mit dem Wert acht. Dieser Aufruf ist damit fertig. Er gibt den Knoten zurück und hinterlässt den gemeinsamen Token-Cursor direkt vor der nächsten öffnenden Klammer. Die äußere Subtraktionsmethode arbeitet nun weiter.

**Merksatz:** Ein fertiger Unteraufruf liefert einen Baum zurück.

### 5. Der zweite Operand ist selbst eine Rechnung · 1:53

Beim zweiten Pflichtaufruf sieht parseEform eine öffnende Klammer und Plus. Deshalb startet eine innere Additionsmethode. Die äußere Subtraktion wartet jetzt auf deren Ergebnis. Warten heißt hier nur: Der Methodenaufruf ist noch nicht fertig. Wir rechnen nichts parallel, sondern bearbeiten erst den inneren Ausdruck vollständig.

**Merksatz:** Ein Unterausdruck wird vollständig als eigener Auftrag gelesen.

### 6. Die innere Addition baut ihren Baum · 2:21

Die innere Methode verbraucht ihre öffnende Klammer und Plus. Danach liest sie die zwei und die eins als ihre beiden Pflichtoperanden. Sie baut einen Add-Knoten mit diesen zwei Zahlenkindern. Vor der nächsten schließenden Klammer sind keine weiteren Operanden übrig. Diese Klammer gehört genau zu dieser inneren Addition.

**Merksatz:** Die innere Addition liefert einen eigenen Teilbaum.

### 7. Die innere Klammer wird geschlossen · 2:48

Die Additionsmethode verlangt und verbraucht jetzt ihre schließende Klammer. Dann gibt sie den fertigen Add-Baum zurück. Der gemeinsame Token-Cursor steht danach auf der letzten eins. Die äußere Subtraktion erhält diesen Baum als zweiten Operanden. Sie muss die inneren Token nicht noch einmal lesen und auch nicht selbst die innere Klammer schließen.

**Merksatz:** Jeder Aufruf schließt nur seine eigenen Klammern.

### 8. Der erste Subtraktionsbaum steht · 3:15

Jetzt kennt die äußere Methode ihre ersten beiden Operanden: links die acht, rechts den ganzen Add-Baum. Daraus entsteht ein Sub-Knoten. Seine rechte Seite ist also keine einzelne Zahl im Quelltext, sondern eine vollständige Rechnung. Der Parser speichert diese Struktur. Erst der Interpreter wird aus der Addition später den Wert drei machen.

**Merksatz:** Ein Operand kann ein ganzer Teilbaum sein.

### 9. Ein weiterer Operand kommt hinzu · 3:44

Vor der äußeren Schlussklammer steht noch eine eins. Wir lesen sie als weiteren Operanden. Jetzt bauen wir einen neuen Sub-Knoten: Links liegt der gesamte bisherige Subtraktionsbaum, rechts die neue eins. Den bisherigen Baum zeichnen wir hier kurz als acht minus Summe. Diese Zusammenfassung steht für den gerade ausführlich gebauten Teilbaum.

**Merksatz:** Jeder Zusatzoperand hängt rechts an einem neuen Knoten.

### 10. Das ist eine Linksfaltung · 4:13

Dieses schrittweise Zusammenbauen heißt Linksfaltung. Wir starten mit den ersten beiden Operanden. Danach wird das bisherige Ergebnis zum linken Kind einer neuen Operation. So entsteht bei zwanzig, fünf, drei, zwei und fünf die Rechnung zwanzig minus fünf, dann minus drei, dann minus zwei, dann minus fünf. Wir bilden keine unabhängigen Zweierpaare.

**Merksatz:** Immer den bisherigen Stand mit dem nächsten Operand verbinden.

### 11. Die äußere Klammer und das Ende · 4:45

Wenn der Cursor die äußere schließende Klammer erreicht, ist die Wiederholung zusätzlicher Operanden fertig. Die Subtraktionsmethode verbraucht diese Klammer und gibt den ganzen Baum zurück. Erst die übergeordnete Parse-Methode verlangt danach E O F. Damit wissen wir: Der Ausdruck ist abgeschlossen und hinter ihm liegt kein unerlaubter Rest.

**Merksatz:** Klammerprüfung und Endprüfung ergänzen sich.

### 12. Fehlende Teile sichtbar machen · 5:13

Fehlt eine Schlussklammer, kann unser Parser stattdessen auf E O F stoßen. Dann muss er einen Syntaxfehler melden, also einen Fehler im Aufbau. Er darf dort nicht endlos nach weiteren Operanden suchen. Bei Plus mit nur einer eins scheitert bereits der zweite Pflichtaufruf, weil an dieser Stelle kein zweiter Ausdruck beginnt.

**Merksatz:** Fehlermeldungen brauchen klare erwartete Grenzen.

### 13. Jetzt wird der Baum ausgewertet · 5:39

Unser fertiger Baum beschreibt acht minus die Summe aus zwei und eins, danach minus eins. Der Interpreter wertet zuerst den benötigten inneren Add-Baum aus: zwei plus eins ergibt drei. Dann ergibt acht minus drei den Wert fünf. Schließlich wird von dieser fünf noch eins abgezogen. Das Gesamtergebnis ist vier.

**Merksatz:** Der Parser baut; der Interpreter berechnet.

### 14. Eine Pause zur Reihenfolge · 6:07

Nimm als kleinere Probe die Subtraktion mit acht, drei und eins. Welcher Baum ist nach unserer Regel gemeint: erst acht minus drei und davon eins abziehen, oder zuerst drei minus eins und diese Zahl von acht abziehen? Beide wären rechenbar, aber nur einer folgt unserer ausdrücklich gewählten Linksfaltung.

**Merksatz:** Welche Klammerung erzeugt die Linksfaltung?

### 15. Die Antwort ist links aufgebaut · 6:39

Richtig ist die erste Variante. Acht minus drei ergibt fünf. Von der fünf ziehen wir eins ab und erhalten vier. Die andere Klammerung ergäbe sechs und wäre hier falsch. Genau deshalb prüfen wir Subtraktion besonders sorgfältig: Eine andere Baumstruktur kann die Bedeutung und damit das Ergebnis verändern.

**Merksatz:** Bei Minus ist die Baumrichtung am Ergebnis sichtbar.

## Video-Aufbau

**Einstieg:** Eine Rechnung steckt in einer Rechnung. Klammern bestimmen, welche Teile zusammengehören.

Danach wird jeder neue Begriff am sichtbaren Beispiel eingeführt. Kapitelmarken beziehen sich auf die tatsächlich gerenderte Videodatei.

### 0:03–0:30 · Einstieg: Eine Rechnung steckt in einer Rechnung

**Ziel dieses Schritts:** Klammern bestimmen, welche Teile zusammengehören.

**Auf dem Bild:** (- 8 (+ 2 1) 1) · gemeint: (8 - (2 + 1)) - 1

### 0:30–0:55 · Erklärungsschritt: Die äußere Subtraktion beginnt

**Ziel dieses Schritts:** Jede Methode verbraucht ihren eigenen Anfang.

**Auf dem Bild:** match(LPAREN) → match(MINUS) · nächster Ausdruck beginnt bei 8

### 0:55–1:25 · Erklärungsschritt: Zwei Operanden sind Pflicht

**Ziel dieses Schritts:** Mindestens zwei Operanden müssen wirklich gelesen werden.

**Auf dem Bild:** Operand = beteiligter Ausdruck · zwei Pflichtaufrufe, danach optionale weitere

### 1:25–1:53 · Erklärungsschritt: Der erste Operand ist einfach

**Ziel dieses Schritts:** Ein fertiger Unteraufruf liefert einen Baum zurück.

**Auf dem Bild:** erster Operand: IntLiteral(8) · Cursor danach: vor „(+ 2 1)“

### 1:53–2:21 · Erklärungsschritt: Der zweite Operand ist selbst eine Rechnung

**Ziel dieses Schritts:** Ein Unterausdruck wird vollständig als eigener Auftrag gelesen.

**Auf dem Bild:** äußere Subtraktion wartet · innerer Aufruf: parseAddExpr() · innerer Text: (+ 2 1)

### 2:21–2:48 · Erklärungsschritt: Die innere Addition baut ihren Baum

**Ziel dieses Schritts:** Die innere Addition liefert einen eigenen Teilbaum.

**Auf dem Bild:** innere Rechnung: (+ 2 1) · Add bekommt links 2 und rechts 1

### 2:48–3:15 · Erklärungsschritt: Die innere Klammer wird geschlossen

**Ziel dieses Schritts:** Jeder Aufruf schließt nur seine eigenen Klammern.

**Auf dem Bild:** inneres „)“ verbrauchen · Add-Baum zurückgeben · äußerer Aufruf setzt bei der letzten 1 fort

### 3:15–3:44 · Erklärungsschritt: Der erste Subtraktionsbaum steht

**Ziel dieses Schritts:** Ein Operand kann ein ganzer Teilbaum sein.

**Auf dem Bild:** bisher: 8 - (2 + 1) · der Add-Baum bleibt als rechtes Kind erhalten

### 3:44–4:13 · Erklärungsschritt: Ein weiterer Operand kommt hinzu

**Ziel dieses Schritts:** Jeder Zusatzoperand hängt rechts an einem neuen Knoten.

**Auf dem Bild:** neuer Baum: bisheriger Baum minus 1 · linker Teilbaum = 8 - (2 + 1)

### 4:13–4:45 · Erklärungsschritt: Das ist eine Linksfaltung

**Ziel dieses Schritts:** Immer den bisherigen Stand mit dem nächsten Operand verbinden.

**Auf dem Bild:** (- 20 5 3 2 5) · 20 - 5 = 15 → 12 → 10 → 5 · Baumstruktur: ((((20 - 5) - 3) - 2) - 5)

### 4:45–5:13 · Erklärungsschritt: Die äußere Klammer und das Ende

**Ziel dieses Schritts:** Klammerprüfung und Endprüfung ergänzen sich.

**Auf dem Bild:** äußeres RPAREN verbrauchen · fertigen Baum zurückgeben · ganz außen: EOF verlangen

### 5:13–5:39 · Erklärungsschritt: Fehlende Teile sichtbar machen

**Ziel dieses Schritts:** Fehlermeldungen brauchen klare erwartete Grenzen.

**Auf dem Bild:** (+ 1 2 → Schlussklammer fehlt · (+ 1) → zweiter Operand fehlt

### 5:39–6:07 · Erklärungsschritt: Jetzt wird der Baum ausgewertet

**Ziel dieses Schritts:** Der Parser baut; der Interpreter berechnet.

**Auf dem Bild:** 2 + 1 = 3 · 8 - 3 = 5 · 5 - 1 = 4

### 6:07–6:39 · Denkpause: Eine Pause zur Reihenfolge

**Ziel dieses Schritts:** Welche Klammerung erzeugt die Linksfaltung?

**Auf dem Bild:** (- 8 3 1) · A: (8 - 3) - 1 · B: 8 - (3 - 1)

**Denkzeit:** 5 Sekunden. Die anschließende Szene zeigt und erklärt die Lösung.

### 6:39–7:06 · Abschluss: Die Antwort ist links aufgebaut

**Ziel dieses Schritts:** Bei Minus ist die Baumrichtung am Ergebnis sichtbar.

**Auf dem Bild:** richtig: (8 - 3) - 1 = 4 · andere Struktur: 8 - (3 - 1) = 6

## Individuelle visuelle Umsetzung

**Thema dieses Videos:** Geschachtelte Ausdrücke parsen

Digitale Lerntafel mit warmem Hintergrund `#F5F3EC` und dunkler Schrift `#192C32`. Petrol markiert den aktuellen Verarbeitungsschritt, Orange den aktiven Operanden und Violett Struktur oder Ergebnis. Kurzer Aufbau, danach ein ruhiges Bild zum Verstehen. Der dunkle Untertitelbereich bleibt vom eigentlichen Beispiel getrennt.

Die folgenden Darstellungen sind auf die tatsächlichen Beispiele jeder Szene abgestimmt.

### Szene 1: Eine Rechnung steckt in einer Rechnung

Große Rechenzeichen und, wo passend, getrennte Token-Kästchen. Das im Skript ausgewählte Zeichen orange markieren und die Leserichtung eindeutig beibehalten.

**Sichtbare Inhalte:**

- (- 8 (+ 2 1) 1)
- gemeint: (8 - (2 + 1)) - 1

**Ruhender Merksatz:** Klammern bestimmen, welche Teile zusammengehören.

### Szene 2: Die äußere Subtraktion beginnt

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- match(LPAREN) → match(MINUS)
- nächster Ausdruck beginnt bei 8

**Token-Reihe:** `(` · `-` · `8` · `(` · `+` · `2` · `1` · `)` · `1` · `)` · `EOF`

**Aktive Markierung:** `8` an Position 3.

**Ruhender Merksatz:** Jede Methode verbraucht ihren eigenen Anfang.

### Szene 3: Zwei Operanden sind Pflicht

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Operand = beteiligter Ausdruck
- zwei Pflichtaufrufe, danach optionale weitere

**Code-Ausschnitt:**

```text
Expr first = parseEform();
Expr second = parseEform();
Expr result = new SubExpr(first, second);
```

**Ruhender Merksatz:** Mindestens zwei Operanden müssen wirklich gelesen werden.

### Szene 4: Der erste Operand ist einfach

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- erster Operand: IntLiteral(8)
- Cursor danach: vor „(+ 2 1)“

**Baumstruktur:**

```text
Int 8
```

**Ruhender Merksatz:** Ein fertiger Unteraufruf liefert einen Baum zurück.

### Szene 5: Der zweite Operand ist selbst eine Rechnung

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- äußere Subtraktion wartet
- innerer Aufruf: parseAddExpr()
- innerer Text: (+ 2 1)

**Token-Reihe:** `(` · `-` · `8` · `(` · `+` · `2` · `1` · `)` · `1` · `)` · `EOF`

**Aktive Markierung:** `(` an Position 4.

**Ruhender Merksatz:** Ein Unterausdruck wird vollständig als eigener Auftrag gelesen.

### Szene 6: Die innere Addition baut ihren Baum

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- innere Rechnung: (+ 2 1)
- Add bekommt links 2 und rechts 1

**Baumstruktur:**

```text
Add
├─ Int 2
└─ Int 1
```

**Ruhender Merksatz:** Die innere Addition liefert einen eigenen Teilbaum.

### Szene 7: Die innere Klammer wird geschlossen

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- inneres „)“ verbrauchen
- Add-Baum zurückgeben
- äußerer Aufruf setzt bei der letzten 1 fort

**Token-Reihe:** `(` · `-` · `8` · `(` · `+` · `2` · `1` · `)` · `1` · `)` · `EOF`

**Aktive Markierung:** `1` an Position 9.

**Ruhender Merksatz:** Jeder Aufruf schließt nur seine eigenen Klammern.

### Szene 8: Der erste Subtraktionsbaum steht

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- bisher: 8 - (2 + 1)
- der Add-Baum bleibt als rechtes Kind erhalten

**Baumstruktur:**

```text
Sub
├─ Int 8
└─ Add
   ├─ Int 2
   └─ Int 1
```

**Ruhender Merksatz:** Ein Operand kann ein ganzer Teilbaum sein.

### Szene 9: Ein weiterer Operand kommt hinzu

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- neuer Baum: bisheriger Baum minus 1
- linker Teilbaum = 8 - (2 + 1)

**Baumstruktur:**

```text
Sub
├─ 8 - Summe
└─ Int 1
```

**Ruhender Merksatz:** Jeder Zusatzoperand hängt rechts an einem neuen Knoten.

### Szene 10: Das ist eine Linksfaltung

Große Rechenzeichen und, wo passend, getrennte Token-Kästchen. Das im Skript ausgewählte Zeichen orange markieren und die Leserichtung eindeutig beibehalten.

**Sichtbare Inhalte:**

- (- 20 5 3 2 5)
- 20 - 5 = 15 → 12 → 10 → 5
- Baumstruktur: ((((20 - 5) - 3) - 2) - 5)

**Ruhender Merksatz:** Immer den bisherigen Stand mit dem nächsten Operand verbinden.

### Szene 11: Die äußere Klammer und das Ende

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- äußeres RPAREN verbrauchen
- fertigen Baum zurückgeben
- ganz außen: EOF verlangen

**Ruhender Merksatz:** Klammerprüfung und Endprüfung ergänzen sich.

### Szene 12: Fehlende Teile sichtbar machen

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- (+ 1 2 → Schlussklammer fehlt
- (+ 1) → zweiter Operand fehlt

**Ruhender Merksatz:** Fehlermeldungen brauchen klare erwartete Grenzen.

### Szene 13: Jetzt wird der Baum ausgewertet

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- 2 + 1 = 3
- 8 - 3 = 5
- 5 - 1 = 4

**Ruhender Merksatz:** Der Parser baut; der Interpreter berechnet.

### Szene 14: Eine Pause zur Reihenfolge

Eine klar abgegrenzte Denkfrage mit ruhigem Bild und sichtbarer Pausenaufforderung. Die Lösung erst in der folgenden Szene zeigen.

**Sichtbare Inhalte:**

- (- 8 3 1)
- A: (8 - 3) - 1
- B: 8 - (3 - 1)

**Ruhender Merksatz:** Welche Klammerung erzeugt die Linksfaltung?

### Szene 15: Die Antwort ist links aufgebaut

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- richtig: (8 - 3) - 1 = 4
- andere Struktur: 8 - (3 - 1) = 6

**Ruhender Merksatz:** Bei Minus ist die Baumrichtung am Ergebnis sichtbar.
