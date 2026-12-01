# Vorlesung 3, Video 4 von 9: Vorrang mit einer gestuften Grammatik bauen

Termin: **23.11.2026** · Dauer: **7:10** · **14 Kapitel**

## Video-Inhalt

Vollständiger gesprochener Erklärungstext in der Reihenfolge des Videos.

### 1. Eine Grammatik als Bauanleitung · 0:03

Eine Grammatik beschreibt, aus welchen Teilen gültige Eingaben zusammengesetzt sein dürfen. Heute bauen wir eine Grammatik für die gewohnte Schreibweise mit Operatoren zwischen den Zahlen. Unser Ziel ist ganz konkret: Eins plus zwei mal drei soll einen Baum ergeben, in dem zwei mal drei zusammengehört. Dafür verteilen wir Aufgaben auf drei Stufen.

**Merksatz:** Jede Stufe übernimmt eine klar begrenzte Aufgabe.

### 2. Die drei Namen verstehen · 0:32

Expr ist kurz für Ausdruck. Term nennen wir hier eine Teilrechnung, die Multiplikation und Division zusammenhält. Atom ist der kleinste Baustein dieser Einteilung: zum Beispiel eine Zahl. Die Namen allein erzeugen noch keine Bedeutung. Entscheidend ist, welche Regel welche andere Regel aufruft. Expr verwendet term, und term verwendet atom.

**Merksatz:** Die Struktur der Regeln erzeugt den Vorrang.

### 3. Die vollständige Bauanleitung · 1:03

Hier steht die gesamte Grammatik. Lies sie zunächst von oben nach unten. Ein Programm enthält einen Ausdruck und danach das Eingabeende. Ein Ausdruck enthält mindestens einen term. Ein term enthält mindestens ein atom. Ein atom kann eine Zahl, ein Minus vor einem atom oder eine geklammerte vollständige Rechnung sein.

**Merksatz:** Diese vier Regeln beschreiben unsere Ausdruckssprache.

### 4. Wiederholung langsam lesen · 1:33

Betrachten wir nur die expr-Regel. Zuerst brauchen wir einen term. Danach darf eine Gruppe beliebig oft wiederholt werden. Jede solche Gruppe besteht aus Plus oder Minus und einem weiteren term. Das Sternchen außerhalb der Anführungszeichen bedeutet hier Wiederholung. Es ist kein Multiplikationszeichen aus unserem Eingabetext, sondern ein Zeichen unserer Grammatikbeschreibung.

**Merksatz:** Ein einzelner term ist bereits ein vollständiger expr.

### 5. Welche Teile gehören zusammen? · 2:05

Jetzt zerlegen wir eins plus zwei mal drei minus vier. Die expr-Stufe sieht drei ganze terms: zuerst eins, danach zwei mal drei und schließlich vier. Sie zerlegt die mittlere Multiplikation nicht selbst. Diese Aufgabe gehört zur term-Stufe. So bleibt die Multiplikation als ein gemeinsamer Operand der Addition zusammen.

**Merksatz:** Die obere Stufe arbeitet mit fertigen Teilrechnungen.

### 6. Der Parser geht nach unten · 2:33

Ein rekursiv absteigender Parser kann diese Stufen als Methoden umsetzen. ParseExpr fragt zunächst parseTerm. ParseTerm fragt parseAtom. Für die erste Eins liefert parseAtom einen Zahlenknoten. Weil als Nächstes Plus kommt, ist dieser term fertig. Die Kontrolle geht zurück zur expr-Stufe, die das Plus behandeln darf.

**Merksatz:** Jede Methode verbraucht nur die Zeichen ihrer Zuständigkeit.

### 7. Die Multiplikation bleibt im term · 3:03

Nach dem Plus fordert parseExpr einen weiteren vollständigen term an. Dieser beginnt mit der Zwei. Nun folgt ein Sternchen, also bleibt parseTerm zuständig. Es liest die Drei und baut einen MulExpr-Knoten. Erst beim folgenden Minus endet dieser term. ParseExpr erhält die gesamte Multiplikation als einen einzigen rechten Operanden.

**Merksatz:** Der stärkere Operator wird auf der tieferen Stufe verarbeitet.

### 8. Die Kette als Baum aufbauen · 3:34

Die Wiederholung liefert zunächst eine Folge von Operanden und Operatoren. Für einen binären AST müssen wir daraus ausdrücklich einen Baum bauen. Wir speichern den ersten term als bisheriges Ergebnis. Beim Plus bauen wir AddExpr aus diesem Ergebnis und dem nächsten term. Beim Minus wird dieser bisherige Baum das linke Kind eines neuen SubExpr.

**Merksatz:** Links-Faltung macht aus der Folge einen links gruppierten Baum.

### 9. Das Ergebnis nachvollziehen · 4:04

Den fertigen Baum führt anschließend der Interpreter aus. Zuerst liefert zwei mal drei den Wert sechs. Die Addition von eins und sechs ergibt sieben. Danach folgt die äußere Subtraktion von vier und ergibt drei. Die Links-Faltung und die Grammatikstufen erfüllen unterschiedliche Aufgaben: Die Stufen regeln den Vorrang, die Faltung die Gruppierung innerhalb einer Stufe.

**Merksatz:** Beide Regeln müssen im fertigen AST zusammenpassen.

### 10. Was macht eine öffnende Klammer? · 4:35

Wenn parseAtom eine öffnende Klammer sieht, darf innen wieder eine ganze Rechnung stehen. Deshalb ruft es parseExpr auf. Danach erwartet es die schließende Klammer. Als Ergebnis reicht es den inneren AST weiter. Ein eigener Klammerknoten ist dafür nicht nötig: Die gewünschte Gruppierung steckt schon in der Form des inneren Baums.

**Merksatz:** Klammern starten innen wieder bei der vollständigen Ausdrucksregel.

### 11. Unäres Minus bindet eng · 5:03

Beim unären Minus ruft parseAtom wieder parseAtom auf. Dadurch umfasst das Vorzeichen genau den folgenden eng gebundenen Baustein. Bei minus eins plus zwei entsteht zunächst null minus eins. Das Plus bleibt für die äußere expr-Stufe übrig. Würden wir stattdessen nach dem Minus parseExpr aufrufen, könnte versehentlich die ganze Summe negiert werden.

**Merksatz:** Nach unärem Minus wird ein atom gelesen, kein ganzer expr.

### 12. Jetzt du: eine Divisionskette · 5:34

Wende dieselbe Idee auf acht geteilt durch vier geteilt durch zwei an. Alle drei Zahlen gehören zu einem term, weil nur Divisionen dazwischenstehen. Der Baum wird von links aufgebaut. Welche beiden Werte verbindet der erste Divisionsknoten? Und was wird danach zum linken Kind des zweiten Divisionsknotens?

**Merksatz:** Verfolge die Links-Faltung innerhalb der term-Stufe.

### 13. So wächst der Baum nach links · 6:06

Der erste Divisionsknoten verbindet acht und vier. Dieser ganze Knoten wird anschließend das linke Kind des zweiten Divisionsknotens. Rechts kommt die Zwei dazu. Beim Auswerten rechnen wir deshalb acht durch vier gleich zwei und danach zwei durch zwei gleich eins. Eine flache Folge wurde so in einen eindeutig gruppierten Baum umgewandelt.

**Merksatz:** Der bisherige Baum bleibt als linkes Kind erhalten.

### 14. Das Eingabeende mitprüfen · 6:34

Eine letzte Kleinigkeit verhindert versteckte Reste: Unsere Startregel endet mit EOF. Nach einem vollständigen Ausdruck dürfen also keine weiteren normalen Tokens übrig bleiben. Die Eingabe eins plus zwei, gefolgt von einer zusätzlichen Drei, muss beanstandet werden. Damit haben wir eine klare Struktur für einen handgeschriebenen Parser. Dieselben Regeln können wir anschließend ANTLR geben.

**Merksatz:** Eine vollständige Startregel verlangt auch das Eingabeende.

## Video-Aufbau

**Einstieg:** Eine Grammatik als Bauanleitung. Jede Stufe übernimmt eine klar begrenzte Aufgabe.

Danach wird jeder neue Begriff am sichtbaren Beispiel eingeführt. Kapitelmarken beziehen sich auf die tatsächlich gerenderte Videodatei.

### 0:03–0:32 · Einstieg: Eine Grammatik als Bauanleitung

**Ziel dieses Schritts:** Jede Stufe übernimmt eine klar begrenzte Aufgabe.

**Auf dem Bild:** expr: Addition und Subtraktion · term: Multiplikation und Division · atom: Zahl, Vorzeichen oder Klammer

### 0:32–1:03 · Erklärungsschritt: Die drei Namen verstehen

**Ziel dieses Schritts:** Die Struktur der Regeln erzeugt den Vorrang.

**Auf dem Bild:** expr → verwendet ganze terms · term → verwendet ganze atoms · atom → erkennt die Grundbausteine

### 1:03–1:33 · Erklärungsschritt: Die vollständige Bauanleitung

**Ziel dieses Schritts:** Diese vier Regeln beschreiben unsere Ausdruckssprache.

**Auf dem Bild:** EOF bedeutet Eingabeende · | bedeutet eine Alternative · * bedeutet beliebig oft, auch keinmal

### 1:33–2:05 · Erklärungsschritt: Wiederholung langsam lesen

**Ziel dieses Schritts:** Ein einzelner term ist bereits ein vollständiger expr.

**Auf dem Bild:** Ein term ist Pflicht · Danach: Operator und nächster term · Die Wiederholung darf auch leer bleiben

### 2:05–2:33 · Erklärungsschritt: Welche Teile gehören zusammen?

**Ziel dieses Schritts:** Die obere Stufe arbeitet mit fertigen Teilrechnungen.

**Auf dem Bild:** 1 + 2 * 3 - 4 · expr sieht: [1] + [2 * 3] - [4] · term bearbeitet innen: 2 * 3

### 2:33–3:03 · Erklärungsschritt: Der Parser geht nach unten

**Ziel dieses Schritts:** Jede Methode verbraucht nur die Zeichen ihrer Zuständigkeit.

**Auf dem Bild:** parseExpr → parseTerm → parseAtom · atom erkennt 1 · term endet vor + · expr übernimmt +

### 3:03–3:34 · Erklärungsschritt: Die Multiplikation bleibt im term

**Ziel dieses Schritts:** Der stärkere Operator wird auf der tieferen Stufe verarbeitet.

**Auf dem Bild:** parseTerm liest 2 · Dann * und 3 · Ergebnis: MulExpr(2, 3) · Beim folgenden − zurück zu parseExpr

### 3:34–4:04 · Erklärungsschritt: Die Kette als Baum aufbauen

**Ziel dieses Schritts:** Links-Faltung macht aus der Folge einen links gruppierten Baum.

**Auf dem Bild:** Start: 1 · Nach +: Add(1, Mul(2, 3)) · Nach −: Sub(Add(1, Mul(2, 3)), 4)

### 4:04–4:35 · Erklärungsschritt: Das Ergebnis nachvollziehen

**Ziel dieses Schritts:** Beide Regeln müssen im fertigen AST zusammenpassen.

**Auf dem Bild:** 2 * 3 = 6 · 1 + 6 = 7 · 7 - 4 = 3 · Stufen: Vorrang · Faltung: Gruppierung

### 4:35–5:03 · Erklärungsschritt: Was macht eine öffnende Klammer?

**Ziel dieses Schritts:** Klammern starten innen wieder bei der vollständigen Ausdrucksregel.

**Auf dem Bild:** ( 1 + 2 ) * 3 · atom ruft innen parseExpr auf · atom erwartet anschließend ) · Der innere AST wird weitergegeben

### 5:03–5:34 · Erklärungsschritt: Unäres Minus bindet eng

**Ziel dieses Schritts:** Nach unärem Minus wird ein atom gelesen, kein ganzer expr.

**Auf dem Bild:** Richtig: atom ::= '-' atom · −1 + 2 → (0 − 1) + 2 = 1 · Zu weit: '-' expr → −(1 + 2) = −3

### 5:34–6:06 · Denkpause: Jetzt du: eine Divisionskette

**Ziel dieses Schritts:** Verfolge die Links-Faltung innerhalb der term-Stufe.

**Auf dem Bild:** 8 / 4 / 2 · Erster Knoten: Div(?, ?) · Zweiter Knoten: Div(bisheriger Baum, ?)

**Denkzeit:** 5 Sekunden. Die anschließende Szene zeigt und erklärt die Lösung.

### 6:06–6:34 · Auflösung: So wächst der Baum nach links

**Ziel dieses Schritts:** Der bisherige Baum bleibt als linkes Kind erhalten.

**Auf dem Bild:** Zuerst: Div(8, 4) · Dann: Div(Div(8, 4), 2) · Ergebnis: 1

### 6:34–7:07 · Abschluss: Das Eingabeende mitprüfen

**Ziel dieses Schritts:** Eine vollständige Startregel verlangt auch das Eingabeende.

**Auf dem Bild:** program ::= expr EOF · 1 + 2 → vollständig gültig · 1 + 2 3 → unerlaubter Rest · Nächster Schritt: Parser aus Grammatik erzeugen

## Individuelle visuelle Umsetzung

**Thema dieses Videos:** Vorrang mit einer gestuften Grammatik bauen

Digitale Lerntafel mit warmem Hintergrund `#F5F3EC` und dunkler Schrift `#192C32`. Petrol markiert den aktuellen Verarbeitungsschritt, Orange den aktiven Operanden und Violett Struktur oder Ergebnis. Kurzer Aufbau, danach ein ruhiges Bild zum Verstehen. Der dunkle Untertitelbereich bleibt vom eigentlichen Beispiel getrennt.

Die folgenden Darstellungen sind auf die tatsächlichen Beispiele jeder Szene abgestimmt.

### Szene 1: Eine Grammatik als Bauanleitung

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- expr: Addition und Subtraktion
- term: Multiplikation und Division
- atom: Zahl, Vorzeichen oder Klammer

**Ruhender Merksatz:** Jede Stufe übernimmt eine klar begrenzte Aufgabe.

### Szene 2: Die drei Namen verstehen

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- expr → verwendet ganze terms
- term → verwendet ganze atoms
- atom → erkennt die Grundbausteine

**Ruhender Merksatz:** Die Struktur der Regeln erzeugt den Vorrang.

### Szene 3: Die vollständige Bauanleitung

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- EOF bedeutet Eingabeende
- | bedeutet eine Alternative
- * bedeutet beliebig oft, auch keinmal

**Code-Ausschnitt:**

```text
program ::= expr EOF
expr ::= term (('+'|'-') term)*
term ::= atom (('*'|'/') atom)*
atom ::= '-' atom
       | INT
       | '(' expr ')'
```

**Ruhender Merksatz:** Diese vier Regeln beschreiben unsere Ausdruckssprache.

### Szene 4: Wiederholung langsam lesen

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Ein term ist Pflicht
- Danach: Operator und nächster term
- Die Wiederholung darf auch leer bleiben

**Code-Ausschnitt:**

```text
expr ::= term (('+'|'-') term)*
// Beispiel: term + term - term
// Auch erlaubt: nur term
```

**Ruhender Merksatz:** Ein einzelner term ist bereits ein vollständiger expr.

### Szene 5: Welche Teile gehören zusammen?

Große Rechenzeichen und, wo passend, getrennte Token-Kästchen. Das im Skript ausgewählte Zeichen orange markieren und die Leserichtung eindeutig beibehalten.

**Sichtbare Inhalte:**

- 1 + 2 * 3 - 4
- expr sieht: [1] + [2 * 3] - [4]
- term bearbeitet innen: 2 * 3

**Token-Reihe:** `1` · `+` · `[2 * 3]` · `-` · `4`

**Aktive Markierung:** `[2 * 3]` an Position 3.

**Ruhender Merksatz:** Die obere Stufe arbeitet mit fertigen Teilrechnungen.

### Szene 6: Der Parser geht nach unten

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- parseExpr → parseTerm → parseAtom
- atom erkennt 1
- term endet vor +
- expr übernimmt +

**Ruhender Merksatz:** Jede Methode verbraucht nur die Zeichen ihrer Zuständigkeit.

### Szene 7: Die Multiplikation bleibt im term

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- parseTerm liest 2
- Dann * und 3
- Ergebnis: MulExpr(2, 3)
- Beim folgenden − zurück zu parseExpr

**Ruhender Merksatz:** Der stärkere Operator wird auf der tieferen Stufe verarbeitet.

### Szene 8: Die Kette als Baum aufbauen

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Start: 1
- Nach +: Add(1, Mul(2, 3))
- Nach −: Sub(Add(1, Mul(2, 3)), 4)

**Code-Ausschnitt:**

```text
result = parseTerm();
while (next is + or -) {
  op = consume();
  right = parseTerm();
  result = binary(op, result, right);
}
return result;
```

**Ruhender Merksatz:** Links-Faltung macht aus der Folge einen links gruppierten Baum.

### Szene 9: Das Ergebnis nachvollziehen

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- 2 * 3 = 6
- 1 + 6 = 7
- 7 - 4 = 3
- Stufen: Vorrang · Faltung: Gruppierung

**Ruhender Merksatz:** Beide Regeln müssen im fertigen AST zusammenpassen.

### Szene 10: Was macht eine öffnende Klammer?

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- ( 1 + 2 ) * 3
- atom ruft innen parseExpr auf
- atom erwartet anschließend )
- Der innere AST wird weitergegeben

**Ruhender Merksatz:** Klammern starten innen wieder bei der vollständigen Ausdrucksregel.

### Szene 11: Unäres Minus bindet eng

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Richtig: atom ::= '-' atom
- −1 + 2 → (0 − 1) + 2 = 1
- Zu weit: '-' expr → −(1 + 2) = −3

**Ruhender Merksatz:** Nach unärem Minus wird ein atom gelesen, kein ganzer expr.

### Szene 12: Jetzt du: eine Divisionskette

Eine klar abgegrenzte Denkfrage mit ruhigem Bild und sichtbarer Pausenaufforderung. Die Lösung erst in der folgenden Szene zeigen.

**Sichtbare Inhalte:**

- 8 / 4 / 2
- Erster Knoten: Div(?, ?)
- Zweiter Knoten: Div(bisheriger Baum, ?)

**Ruhender Merksatz:** Verfolge die Links-Faltung innerhalb der term-Stufe.

### Szene 13: So wächst der Baum nach links

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- Zuerst: Div(8, 4)
- Dann: Div(Div(8, 4), 2)
- Ergebnis: 1

**Baumstruktur:**

```text
DivExpr
├─ DivExpr
│  ├─ 8
│  └─ 4
└─ 2
```

**Ruhender Merksatz:** Der bisherige Baum bleibt als linkes Kind erhalten.

### Szene 14: Das Eingabeende mitprüfen

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- program ::= expr EOF
- 1 + 2 → vollständig gültig
- 1 + 2 3 → unerlaubter Rest
- Nächster Schritt: Parser aus Grammatik erzeugen

**Ruhender Merksatz:** Eine vollständige Startregel verlangt auch das Eingabeende.
