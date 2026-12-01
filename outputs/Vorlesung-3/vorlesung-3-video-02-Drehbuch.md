# Vorlesung 3, Video 2 von 9: Den Interpreter erweitern und richtig dividieren

Termin: **23.11.2026** · Dauer: **7:04** · **14 Kapitel**

## Video-Inhalt

Vollständiger gesprochener Erklärungstext in der Reihenfolge des Videos.

### 1. Aus einem Baum wird eine Zahl · 0:03

Ein Interpreter führt unsere kleinen Programme aus. Dazu bekommt er einen AST, also den bereits gebauten Rechenbaum. Seine Methode eval fragt: Welchen Wert hat dieser Ausdruck? Heute ergänzen wir Multiplikation und Division. Außerdem schauen wir genau auf negative Ergebnisse, damit eine Java-Division später keine Überraschung ist.

**Merksatz:** Der Interpreter berechnet den Wert eines fertigen Baums.

### 2. Bauplan und Ergebnis unterscheiden · 0:32

IntLiteral und IntVal klingen ähnlich, haben aber unterschiedliche Aufgaben. IntLiteral ist ein Baumknoten und sagt: Im Programm steht diese Zahl. IntVal ist ein Ergebnis der Ausführung. Beim Auswerten einer geschriebenen Zwei entsteht also ein Ergebnisobjekt mit dem Wert zwei. Der Interpreter übersetzt Baumstruktur in berechnete Werte.

**Merksatz:** Ein Ausdruck beschreibt eine Rechnung, ein Wert ist ihr Ergebnis.

### 3. Zwei Kinder zuerst auswerten · 1:01

Für eine Multiplikation reicht es nicht, die beiden Kinder als Zahlen anzusehen. Ein Kind kann selbst eine Rechnung sein. Deshalb rufen wir für links und rechts wieder eval auf. Bei zwei mal Klammer drei plus vier erhalten wir so links zwei und rechts sieben. Erst danach multiplizieren wir diese beiden Werte.

**Merksatz:** Jedes Kind wird vollständig ausgewertet.

### 4. Vorhandene Fähigkeiten übernehmen · 1:27

Wir schreiben nicht den ganzen Interpreter noch einmal. In Java kann eine Klasse von einer vorhandenen Klasse erben. Das bedeutet: Sie übernimmt deren verfügbare Fähigkeiten. Unser InterpreterLexpr erweitert InterpreterLint. Die Methode eval ergänzen wir um neue Fälle. Dieses Ersetzen einer geerbten Methodenfassung nennt man Überschreiben.

**Merksatz:** Vererbung erlaubt die schrittweise Erweiterung.

### 5. Neue Fälle, bekannte Rückfallebene · 1:57

Die erweiterte Methode unterscheidet den Knotentyp. Ist es eine Multiplikation, rechnet sie den neuen Fall aus. Ist es eine Division, ebenfalls. Für bekannte Knoten wie Addition ruft sie super Punkt eval auf. Super meint hier die geerbte Methodenfassung. Der default-Zweig bedeutet also: Für alles Übrige verwende die bisherige Behandlung.

**Merksatz:** Super ruft für diesen Aufruf die geerbte Methodenfassung auf.

### 6. Die Division selbst ergänzen · 2:28

Hier siehst du die ausgearbeitete Lösungsidee für den Divisionsfall. Wir werten zuerst das linke Kind aus und holen dessen ganze Zahl. Dasselbe tun wir rechts. Danach teilen wir links durch rechts und verpacken das Ergebnis in IntVal. Die konkreten Hilfsmethodennamen folgen dem Kurs; entscheidend ist diese Reihenfolge.

**Merksatz:** Die Division arbeitet mit den Werten beider Kinder.

### 7. Was passiert bei eins plus zwei mal drei? · 2:55

Der äußere Baumknoten ist Addition. Deshalb landet dieser erste Aufruf bei der geerbten Methode. Jetzt muss diese Methode ihr rechtes Kind auswerten: eine Multiplikation. Dafür ruft sie erneut eval auf. Dieser erneute Aufruf verwendet wieder die erweiterte Fassung unseres tatsächlichen Objekts. Die neue Multiplikation bleibt also erreichbar.

**Merksatz:** Auch eine alte Operation darf neue Operationen als Kinder haben.

### 8. Super verändert nicht das Objekt · 3:26

Das ist die Idee hinter dynamischer Methodenauswahl. Welches eval bei einem gewöhnlichen Aufruf ausgeführt wird, hängt vom tatsächlichen Interpreterobjekt ab. Super wählt nur für den unmittelbaren Aufruf die geerbte Methodenfassung. Es macht aus unserem L-Expr-Interpreter keinen L-Int-Interpreter. Deshalb ergeben eins plus zwei mal drei am Ende sieben.

**Merksatz:** Super wechselt die Methodenfassung, nicht die Identität des Objekts.

### 9. Ganzzahlige Division · 3:55

Unsere Sprache verwendet ganze Zahlen. Sieben geteilt durch drei liefert deshalb zwei. Der Nachkommateil wird entfernt. Bei Java geschieht das in Richtung null. Das ist besonders bei negativen Zahlen wichtig: Minus sieben geteilt durch drei liefert minus zwei. Es wird nicht zur nächstkleineren ganzen Zahl minus drei abgerundet.

**Merksatz:** Java entfernt den Nachkommateil in Richtung null.

### 10. Negative Operanden in Lispy · 4:25

In Lispy müssen wir den negativen Operanden als eigene Minus-Anweisung schreiben. Der Ausdruck auf dem Bildschirm teilt minus sieben durch drei. Zuerst liefert die innere Minus-Anweisung den Wert minus sieben. Danach rechnet die Division mit den beiden erhaltenen Zahlen und liefert minus zwei. Die Klammern zeigen, welcher Ausdruck ein Operand ist.

**Merksatz:** Die negative Zahl entsteht durch einen inneren Ausdruck.

### 11. Darf man durch null teilen? · 4:54

Eine Division durch null kann grammatisch korrekt geschrieben sein. Der Parser kann deshalb einen Baum dafür bauen. Das macht sie aber nicht ausführbar. Wenn Java versucht, ganze Zahlen durch null zu teilen, entsteht eine ArithmeticException. Das ist ein Laufzeitfehler: Die Form des Programms passt, seine Ausführung scheitert an dieser Operation.

**Merksatz:** Grammatisch gültig bedeutet nicht fehlerfrei ausführbar.

### 12. Kurze Übung zur Division · 5:23

Jetzt kannst du die Regel selbst anwenden. Stelle dir vor, beide Kinder wurden bereits ausgewertet. Links steht minus neun, rechts zwei. Welches ganzzahlige Ergebnis liefert Java? Denke an die Richtung null. Vergleiche anschließend mit neun geteilt durch minus zwei. Halte das Video gern an, bevor die Auflösung erscheint.

**Merksatz:** Zuerst das Vorzeichen bestimmen, dann den Nachkommateil entfernen.

### 13. Die beiden Ergebnisse · 5:59

Beide Rechnungen liefern minus vier. Das mathematische Ergebnis wäre jeweils minus viereinhalb. Wir entfernen den Nachkommateil und gehen damit Richtung null. Minus fünf wäre eine Abrundung nach unten; genau das macht diese Java-Division nicht. Die Regel bleibt dieselbe, unabhängig davon, auf welcher Seite das negative Vorzeichen steht.

**Merksatz:** Das Vorzeichen ändert die Rundungsregel nicht.

### 14. Was wir kontrollieren · 6:29

Beim Prüfen des Interpreters brauchen wir alte und neue Fälle. Addition muss weiter funktionieren, Multiplikation auch innerhalb einer Addition. Für Division prüfen wir positive Zahlen, negative Zahlen und null als Teiler. Vorrang und Klammerung entscheidet dieser Interpreter nicht neu: Sie stecken schon im AST. Genau diese Baumform untersuchen wir im nächsten Video.

**Merksatz:** Der Interpreter folgt dem Baum, den der Parser vorbereitet hat.

## Video-Aufbau

**Einstieg:** Aus einem Baum wird eine Zahl. Der Interpreter berechnet den Wert eines fertigen Baums.

Danach wird jeder neue Begriff am sichtbaren Beispiel eingeführt. Kapitelmarken beziehen sich auf die tatsächlich gerenderte Videodatei.

### 0:03–0:32 · Einstieg: Aus einem Baum wird eine Zahl

**Ziel dieses Schritts:** Der Interpreter berechnet den Wert eines fertigen Baums.

**Auf dem Bild:** AST: MulExpr(2, 3) · eval: Ausdruck auswerten · Wert: IntVal(6)

### 0:32–1:01 · Erklärungsschritt: Bauplan und Ergebnis unterscheiden

**Ziel dieses Schritts:** Ein Ausdruck beschreibt eine Rechnung, ein Wert ist ihr Ergebnis.

**Auf dem Bild:** IntLiteral(2): Teil des Programms · eval(IntLiteral(2)) · IntVal(2): Ergebnis der Ausführung

### 1:01–1:27 · Erklärungsschritt: Zwei Kinder zuerst auswerten

**Ziel dieses Schritts:** Jedes Kind wird vollständig ausgewertet.

**Auf dem Bild:** links: eval(2) → 2 · rechts: eval(3 + 4) → 7 · Ergebnis: 2 × 7 → 14

### 1:27–1:57 · Erklärungsschritt: Vorhandene Fähigkeiten übernehmen

**Ziel dieses Schritts:** Vererbung erlaubt die schrittweise Erweiterung.

**Auf dem Bild:** extends: vorhandene Klasse erweitern · eval: neue Fälle ergänzen · Alte Fälle weiterverwenden

### 1:57–2:28 · Erklärungsschritt: Neue Fälle, bekannte Rückfallebene

**Ziel dieses Schritts:** Super ruft für diesen Aufruf die geerbte Methodenfassung auf.

**Auf dem Bild:** MulExpr → neue Multiplikation · DivExpr → neue Division · Andere Knoten → bisherige Methode

### 2:28–2:55 · Erklärungsschritt: Die Division selbst ergänzen

**Ziel dieses Schritts:** Die Division arbeitet mit den Werten beider Kinder.

**Auf dem Bild:** 1. Linkes Kind auswerten · 2. Rechtes Kind auswerten · 3. Ganze Zahlen teilen und Ergebnis einpacken

### 2:55–3:26 · Erklärungsschritt: Was passiert bei eins plus zwei mal drei?

**Ziel dieses Schritts:** Auch eine alte Operation darf neue Operationen als Kinder haben.

**Auf dem Bild:** AddExpr → super.eval für diesen Knoten · Rechtes Kind: neuer Aufruf von eval · MulExpr → erweiterter Interpreter

### 3:26–3:55 · Erklärungsschritt: Super verändert nicht das Objekt

**Ziel dieses Schritts:** Super wechselt die Methodenfassung, nicht die Identität des Objekts.

**Auf dem Bild:** Ein Objekt: InterpreterLexpr · super.eval: geerbte Fassung dieses Aufrufs · Rekursive eval-Aufrufe: dynamische Methodenauswahl · 1 + (2 × 3) = 7

### 3:55–4:25 · Erklärungsschritt: Ganzzahlige Division

**Ziel dieses Schritts:** Java entfernt den Nachkommateil in Richtung null.

**Auf dem Bild:** 7 / 3 = 2 · −7 / 3 = −2 · 7 / −3 = −2 · −7 / −3 = 2

### 4:25–4:54 · Erklärungsschritt: Negative Operanden in Lispy

**Ziel dieses Schritts:** Die negative Zahl entsteht durch einen inneren Ausdruck.

**Auf dem Bild:** (/ (- 7) 3) · (- 7) → 0 − 7 → −7 · −7 / 3 → −2

### 4:54–5:23 · Erklärungsschritt: Darf man durch null teilen?

**Ziel dieses Schritts:** Grammatisch gültig bedeutet nicht fehlerfrei ausführbar.

**Auf dem Bild:** (/ 1 0) · Syntax: gültige Divisionsform · Ausführung: Division durch 0 → Fehler

### 5:23–5:59 · Denkpause: Kurze Übung zur Division

**Ziel dieses Schritts:** Zuerst das Vorzeichen bestimmen, dann den Nachkommateil entfernen.

**Auf dem Bild:** −9 / 2 = ? · 9 / −2 = ? · Nachkommateil in Richtung 0 entfernen

**Denkzeit:** 5 Sekunden. Die anschließende Szene zeigt und erklärt die Lösung.

### 5:59–6:29 · Auflösung: Die beiden Ergebnisse

**Ziel dieses Schritts:** Das Vorzeichen ändert die Rundungsregel nicht.

**Auf dem Bild:** −9 / 2 → −4,5 → −4 · 9 / −2 → −4,5 → −4 · Nicht −5: Java teilt in Richtung 0

### 6:29–7:01 · Abschluss: Was wir kontrollieren

**Ziel dieses Schritts:** Der Interpreter folgt dem Baum, den der Parser vorbereitet hat.

**Auf dem Bild:** Alte Rechnungen funktionieren weiter · Neue Knoten auch verschachtelt prüfen · Division: positiv, negativ, durch 0 · Vorrang ist bereits im AST festgelegt

## Individuelle visuelle Umsetzung

**Thema dieses Videos:** Den Interpreter erweitern und richtig dividieren

Digitale Lerntafel mit warmem Hintergrund `#F5F3EC` und dunkler Schrift `#192C32`. Petrol markiert den aktuellen Verarbeitungsschritt, Orange den aktiven Operanden und Violett Struktur oder Ergebnis. Kurzer Aufbau, danach ein ruhiges Bild zum Verstehen. Der dunkle Untertitelbereich bleibt vom eigentlichen Beispiel getrennt.

Die folgenden Darstellungen sind auf die tatsächlichen Beispiele jeder Szene abgestimmt.

### Szene 1: Aus einem Baum wird eine Zahl

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- AST: MulExpr(2, 3)
- eval: Ausdruck auswerten
- Wert: IntVal(6)

**Ruhender Merksatz:** Der Interpreter berechnet den Wert eines fertigen Baums.

### Szene 2: Bauplan und Ergebnis unterscheiden

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- IntLiteral(2): Teil des Programms
- eval(IntLiteral(2))
- IntVal(2): Ergebnis der Ausführung

**Ruhender Merksatz:** Ein Ausdruck beschreibt eine Rechnung, ein Wert ist ihr Ergebnis.

### Szene 3: Zwei Kinder zuerst auswerten

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- links: eval(2) → 2
- rechts: eval(3 + 4) → 7
- Ergebnis: 2 × 7 → 14

**Baumstruktur:**

```text
MulExpr
├─ 2
└─ AddExpr
   ├─ 3
   └─ 4
```

**Ruhender Merksatz:** Jedes Kind wird vollständig ausgewertet.

### Szene 4: Vorhandene Fähigkeiten übernehmen

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- extends: vorhandene Klasse erweitern
- eval: neue Fälle ergänzen
- Alte Fälle weiterverwenden

**Code-Ausschnitt:**

```text
class InterpreterLexpr
    extends InterpreterLint {
  // eval wird hier erweitert
}
```

**Ruhender Merksatz:** Vererbung erlaubt die schrittweise Erweiterung.

### Szene 5: Neue Fälle, bekannte Rückfallebene

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- MulExpr → neue Multiplikation
- DivExpr → neue Division
- Andere Knoten → bisherige Methode

**Code-Ausschnitt:**

```text
switch (expr) {
  case MulExpr m -> /* malnehmen */
  case DivExpr d -> /* teilen */
  default -> super.eval(expr);
}
```

**Ruhender Merksatz:** Super ruft für diesen Aufruf die geerbte Methodenfassung auf.

### Szene 6: Die Division selbst ergänzen

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- 1. Linkes Kind auswerten
- 2. Rechtes Kind auswerten
- 3. Ganze Zahlen teilen und Ergebnis einpacken

**Code-Ausschnitt:**

```text
case DivExpr d -> {
  int a = asInt(eval(d.left()));
  int b = asInt(eval(d.right()));
  yield new IntVal(a / b);
}
```

**Ruhender Merksatz:** Die Division arbeitet mit den Werten beider Kinder.

### Szene 7: Was passiert bei eins plus zwei mal drei?

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- AddExpr → super.eval für diesen Knoten
- Rechtes Kind: neuer Aufruf von eval
- MulExpr → erweiterter Interpreter

**Baumstruktur:**

```text
AddExpr
├─ 1
└─ MulExpr
   ├─ 2
   └─ 3
```

**Ruhender Merksatz:** Auch eine alte Operation darf neue Operationen als Kinder haben.

### Szene 8: Super verändert nicht das Objekt

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Ein Objekt: InterpreterLexpr
- super.eval: geerbte Fassung dieses Aufrufs
- Rekursive eval-Aufrufe: dynamische Methodenauswahl
- 1 + (2 × 3) = 7

**Ruhender Merksatz:** Super wechselt die Methodenfassung, nicht die Identität des Objekts.

### Szene 9: Ganzzahlige Division

Eine kleine, gut lesbare Übersicht mit ausgerichteten Einträgen. Werte Schritt für Schritt zeigen; Erläuterungen außerhalb der Daten lassen.

**Sichtbare Inhalte:**

- 7 / 3 = 2
- −7 / 3 = −2
- 7 / −3 = −2
- −7 / −3 = 2

**Ruhender Merksatz:** Java entfernt den Nachkommateil in Richtung null.

### Szene 10: Negative Operanden in Lispy

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- (/ (- 7) 3)
- (- 7) → 0 − 7 → −7
- −7 / 3 → −2

**Ruhender Merksatz:** Die negative Zahl entsteht durch einen inneren Ausdruck.

### Szene 11: Darf man durch null teilen?

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- (/ 1 0)
- Syntax: gültige Divisionsform
- Ausführung: Division durch 0 → Fehler

**Ruhender Merksatz:** Grammatisch gültig bedeutet nicht fehlerfrei ausführbar.

### Szene 12: Kurze Übung zur Division

Eine klar abgegrenzte Denkfrage mit ruhigem Bild und sichtbarer Pausenaufforderung. Die Lösung erst in der folgenden Szene zeigen.

**Sichtbare Inhalte:**

- −9 / 2 = ?
- 9 / −2 = ?
- Nachkommateil in Richtung 0 entfernen

**Ruhender Merksatz:** Zuerst das Vorzeichen bestimmen, dann den Nachkommateil entfernen.

### Szene 13: Die beiden Ergebnisse

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- −9 / 2 → −4,5 → −4
- 9 / −2 → −4,5 → −4
- Nicht −5: Java teilt in Richtung 0

**Ruhender Merksatz:** Das Vorzeichen ändert die Rundungsregel nicht.

### Szene 14: Was wir kontrollieren

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- Alte Rechnungen funktionieren weiter
- Neue Knoten auch verschachtelt prüfen
- Division: positiv, negativ, durch 0
- Vorrang ist bereits im AST festgelegt

**Ruhender Merksatz:** Der Interpreter folgt dem Baum, den der Parser vorbereitet hat.
