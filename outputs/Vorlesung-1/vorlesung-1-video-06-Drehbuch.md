# Vorlesung 1, Video 6 von 6: Den Interpreter Schritt für Schritt ausführen

Termin: **09.11.2026** · Dauer: **7:57** · **16 Kapitel**

## Video-Inhalt

Vollständiger gesprochener Erklärungstext in der Reihenfolge des Videos.

### 1. Jetzt führen wir den Baum wirklich aus · 0:03

Bisher haben wir Eingabetext, Syntaxbaum und Ergebnis unterschieden. Jetzt beobachten wir eval beim Arbeiten. Sie bekommt einen Ausdrucksknoten und liefert einen Wert zurück. Unser Beispiel enthält außen eine Subtraktion und innen zwei Additionen. Wir gehen von Knoten zu Knoten und verfolgen jede Rückgabe.

**Merksatz:** eval verarbeitet einen vorhandenen Syntaxbaum.

### 2. Tree-Walking: dem Baum folgen · 0:30

Tree Walking bedeutet wörtlich, durch den Baum zu laufen. Der Interpreter besucht einen Knoten und schaut auf dessen Sorte. Eine Zahl behandelt er anders als eine Addition oder Subtraktion. Wenn er den Wert eines Kindes braucht, ruft er dieselbe Methode für dieses kleinere Teilstück auf. Diesen Selbstaufruf nennt man Rekursion.

**Merksatz:** Dieselbe Methode bearbeitet große und kleine Teilbäume.

### 3. Die einfachste Regel: ein Literal · 0:59

Bei einem Int Literal ist die Aufgabe sofort lösbar. Die Zahl steckt bereits im Knoten. Eval erzeugt daraus einen Int Val und gibt ihn zurück. Es gibt keine Kinder, die zuerst bearbeitet werden müssten. Dieser einfache Fall beendet einen rekursiven Abstieg. Ohne solche Endpunkte würde die Methode immer weiter andere Aufgaben aufrufen.

**Merksatz:** Blätter liefern ihre Werte direkt zurück.

### 4. Die Regel für eine Addition · 1:29

Bei einem Additionsknoten sind l und r die beiden Kind-Ausdrücke. Die erste Zeile wertet das linke Kind aus und entpackt dessen Wert nach a. Die zweite Zeile macht dasselbe rechts für b. Erst danach addiert Java a und b. Das Ergebnis wird wieder als Int Val zurückgegeben.

**Merksatz:** Die Addition wartet auf ihre beiden Kinderwerte.

### 5. switch wählt die passende Aktion · 1:53

Die Fallunterscheidung im Interpreter verwendet switch. Sie prüft die Sorte des aktuellen Ausdrucksknotens. Ein passender case beschreibt, was damit passieren soll. Das Wort yield liefert den Wert eines mehrzeiligen Zweiges zurück. Der äußere return gibt das Ergebnis der gesamten switch Expression als Ergebnis der Methode weiter. Wir wählen damit die passende Verarbeitung.

**Merksatz:** Die Knotensorte entscheidet über den ausgeführten Fall.

### 6. Start an der äußeren Subtraktion · 2:25

Wir starten an der Wurzel unseres Beispiels. Dort steht eine Subtraktion. Sie kann noch nichts abziehen, weil ihre beiden Operanden selbst Additionen sind. Der Interpreter beginnt deshalb mit dem linken Kind. Die äußere Aufgabe bleibt währenddessen offen. Sie wartet darauf, dass die linke Teilrechnung einen fertigen Wert zurückliefert.

**Merksatz:** Die äußere Rechnung wartet auf den linken Teilwert.

### 7. Links zuerst die Vier · 2:54

Im linken Additionsknoten brauchen wir zuerst dessen linkes Kind. Das ist das Literal vier. Die Literalregel liefert sofort Int Val vier zurück. Die Addition entpackt diesen Wert und speichert die Zahl vier in ihrer lokalen Variable a. Die äußere Subtraktion hat ihren linken Wert damit noch nicht: Die Addition ist noch nicht fertig.

**Merksatz:** Ein fertiges Blatt beendet noch nicht die ganze Teilrechnung.

### 8. Dann die Zwei und die erste Summe · 3:22

Nun besucht die linke Addition ihr rechtes Kind, das Literal zwei. Es liefert Int Val zwei. Nach dem Entpacken ist b gleich zwei. Jetzt kennt diese Addition beide Zahlen: vier und zwei. Sie addiert sie und gibt Int Val sechs zurück. Erst diese Sechs ist der vollständige linke Wert der äußeren Subtraktion.

**Merksatz:** Der vollständige linke Teilbaum liefert sechs.

### 9. Zurück zur äußeren Aufgabe · 3:50

Die äußere Subtraktion nimmt den zurückgegebenen Wert sechs entgegen und entpackt ihn. Für diese Subtraktion ist a jetzt sechs. Ihr rechter Operand fehlt weiterhin. Deshalb beginnt sie als Nächstes mit dem rechten Additionsknoten. Der linke Wert bleibt gespeichert, während die neue Teilrechnung bearbeitet wird. Es geht also nichts verloren.

**Merksatz:** Eine offene Aufgabe merkt sich bereits berechnete Teilwerte.

### 10. Die rechte Addition · 4:20

Rechts wiederholt sich dieselbe Regel. Das Literal eins liefert Int Val eins. Das Literal drei liefert Int Val drei. Die rechte Addition entpackt beide Werte, rechnet eins plus drei und verpackt vier als Int Val. Dieser Wert geht zurück an die äußere Subtraktion. Jetzt sind dort beide Operanden verfügbar.

**Merksatz:** Der vollständige rechte Teilbaum liefert vier.

### 11. Ganz am Ende: sechs minus vier · 4:48

Die äußere Subtraktion besitzt nun links sechs und rechts vier. Sie führt genau diese Reihenfolge aus: sechs minus vier. Das ergibt zwei. Die Methode verpackt die Zwei als Int Val und gibt sie zurück. Damit ist die ursprüngliche Aufgabe vollständig abgeschlossen. Die Werte sind von den Blättern nach oben gewandert.

**Merksatz:** Auswertungsbild: zurückgegebene Teilwerte, kein neuer AST.

### 12. Jeder Aufruf hat seine eigenen Variablen · 5:16

Vielleicht irritiert dich, dass in mehreren Rechnungen die Variablen a und b heißen. Jeder Methodenaufruf besitzt seine eigenen lokalen Variablen. Die linke Addition merkt sich vier und zwei. Die rechte merkt sich eins und drei. Die äußere Subtraktion merkt sich sechs und vier. Diese Speicherstellen überschreiben einander nicht einfach.

**Merksatz:** Lokale Variablen gehören zu ihrem jeweiligen Aufruf.

### 13. Den fehlenden Subtraktionsfall ergänzen · 5:46

Im Vorlesungsskript ist der Subtraktionsfall als Übung offengelassen. Wir ergänzen ihn nach demselben Muster wie die Addition. Links auswerten, rechts auswerten, beide Werte entpacken. Anschließend ziehen wir b von a ab. Genau diese Reihenfolge ist wichtig. Mit b minus a würden wir einen anderen Interpreter bauen.

**Merksatz:** Die Subtraktion nutzt dasselbe Muster mit dem Minusoperator.

### 14. Kleine Prüfungen decken Fehler auf · 6:14

Für die Kontrolle beginnen wir mit einfachen Fällen. Ein Literal muss seinen eigenen Zahlenwert liefern. Eine Addition prüft das Zusammenführen der Kinder. Zwei Subtraktionen mit vertauschten Operanden prüfen besonders gut die Reihenfolge. Ein verschachtelter Ausdruck prüft zusätzlich, ob die rekursiven Aufrufe richtig zusammenarbeiten. So wird jeder neue Schritt nachvollziehbar abgesichert.

**Merksatz:** Teste einfache Fälle und gezielt vertauschte Operanden.

### 15. Deine letzte kleine Auswertung · 6:46

Verfolge jetzt selbst den Ausdruck Minus, Klammer Plus, eins, zwei, dann drei. Die äußere Subtraktion wartet zunächst auf ihre linke Addition. Welchen Wert liefert diese Addition? Welchen Wert liefert das rechte Literal? Und welchen Int Val muss die äußere Subtraktion ganz am Ende zurückgeben? Gehe die drei Fragen nacheinander durch.

**Merksatz:** Erst beide Teilwerte, dann die äußere Operation.

### 16. Auflösung und Stand der ersten Vorlesung · 7:21

Links liefert eins plus zwei den Wert drei. Rechts liefert das Literal ebenfalls drei. Drei minus drei ergibt null, also Int Val null. Damit hast du den Kern der ersten Vorlesung durchgearbeitet. Das ist ein Fortschritt durch den Stoff, noch kein Beweis, dass alles sicher sitzt. Als Nächstes schließen wir die Strecke vom geschriebenen Text zum automatisch gebauten Baum.

**Merksatz:** Nächste Vorlesung: Lexer und Parser bauen den AST.

## Video-Aufbau

**Einstieg:** Jetzt führen wir den Baum wirklich aus. eval verarbeitet einen vorhandenen Syntaxbaum.

Danach wird jeder neue Begriff am sichtbaren Beispiel eingeführt. Kapitelmarken beziehen sich auf die tatsächlich gerenderte Videodatei.

### 0:03–0:30 · Einstieg: Jetzt führen wir den Baum wirklich aus

**Ziel dieses Schritts:** eval verarbeitet einen vorhandenen Syntaxbaum.

**Auf dem Bild:** Eingabe als AST liegt bereits vor · Gesucht: der Wert des gesamten Ausdrucks · Beispiel: (- (+ 4 2) (+ 1 3))

### 0:30–0:59 · Erklärungsschritt: Tree-Walking: dem Baum folgen

**Ziel dieses Schritts:** Dieselbe Methode bearbeitet große und kleine Teilbäume.

**Auf dem Bild:** Tree-Walking: Baumknoten besuchen · Knotensorte bestimmt die Aktion · Rekursion: eval ruft eval für ein Kind auf

### 0:59–1:29 · Erklärungsschritt: Die einfachste Regel: ein Literal

**Ziel dieses Schritts:** Blätter liefern ihre Werte direkt zurück.

**Auf dem Bild:** Literal hat keine Kind-Ausdrücke · Gespeicherte Zahl v übernehmen · Ergebnis: IntVal(v)

### 1:29–1:53 · Erklärungsschritt: Die Regel für eine Addition

**Ziel dieses Schritts:** Die Addition wartet auf ihre beiden Kinderwerte.

**Auf dem Bild:** l und r: Kind-Ausdrücke · a und b: bereits berechnete Java-Zahlen · Erst beide Kinder, danach Addition

### 1:53–2:25 · Erklärungsschritt: switch wählt die passende Aktion

**Ziel dieses Schritts:** Die Knotensorte entscheidet über den ausgeführten Fall.

**Auf dem Bild:** switch: aktuellen Knotentyp betrachten · case: passenden Fall ausführen · yield: Ergebnis dieses Zweiges · return: Ergebnis der Methode

### 2:25–2:54 · Erklärungsschritt: Start an der äußeren Subtraktion

**Ziel dieses Schritts:** Die äußere Rechnung wartet auf den linken Teilwert.

**Auf dem Bild:** Wurzel: SubExpr wartet · Nächster Auftrag: linken AddExpr auswerten · Links steht: (+ 4 2)

### 2:54–3:22 · Erklärungsschritt: Links zuerst die Vier

**Ziel dieses Schritts:** Ein fertiges Blatt beendet noch nicht die ganze Teilrechnung.

**Auf dem Bild:** eval(IntLiteral(4)) · Rückgabe: IntVal(4) · Linke Addition merkt sich: a = 4 · Die äußere Subtraktion wartet weiterhin

### 3:22–3:50 · Erklärungsschritt: Dann die Zwei und die erste Summe

**Ziel dieses Schritts:** Der vollständige linke Teilbaum liefert sechs.

**Auf dem Bild:** eval(IntLiteral(2)) → IntVal(2) · Linke Addition: 4 + 2 = 6 · Rückgabe nach oben: IntVal(6)

### 3:50–4:20 · Erklärungsschritt: Zurück zur äußeren Aufgabe

**Ziel dieses Schritts:** Eine offene Aufgabe merkt sich bereits berechnete Teilwerte.

**Auf dem Bild:** Äußere Subtraktion: a = 6 · Rechter Wert fehlt noch · Nächster Auftrag: (+ 1 3) auswerten

### 4:20–4:48 · Erklärungsschritt: Die rechte Addition

**Ziel dieses Schritts:** Der vollständige rechte Teilbaum liefert vier.

**Auf dem Bild:** Literal 1 → IntVal(1) · Literal 3 → IntVal(3) · 1 + 3 = 4 · Rückgabe: IntVal(4)

### 4:48–5:16 · Erklärungsschritt: Ganz am Ende: sechs minus vier

**Ziel dieses Schritts:** Auswertungsbild: zurückgegebene Teilwerte, kein neuer AST.

**Auf dem Bild:** Linker Teilwert: 6 · Rechter Teilwert: 4 · 6 − 4 = 2 · Gesamtrückgabe: IntVal(2)

### 5:16–5:46 · Erklärungsschritt: Jeder Aufruf hat seine eigenen Variablen

**Ziel dieses Schritts:** Lokale Variablen gehören zu ihrem jeweiligen Aufruf.

**Auf dem Bild:** Linke Addition: a = 4, b = 2 · Rechte Addition: a = 1, b = 3 · Äußere Subtraktion: a = 6, b = 4

### 5:46–6:14 · Erklärungsschritt: Den fehlenden Subtraktionsfall ergänzen

**Ziel dieses Schritts:** Die Subtraktion nutzt dasselbe Muster mit dem Minusoperator.

**Auf dem Bild:** Ergänzung zur TODO-Stelle im Skript · a = linker Wert, b = rechter Wert · Rechnung: a − b

### 6:14–6:46 · Erklärungsschritt: Kleine Prüfungen decken Fehler auf

**Ziel dieses Schritts:** Teste einfache Fälle und gezielt vertauschte Operanden.

**Auf dem Bild:** Literal 7 → IntVal(7) · (+ 2 5) → IntVal(7) · (- 7 2) → IntVal(5) · (- 2 7) → IntVal(-5) · (- (+ 4 2) (+ 1 3)) → IntVal(2)

### 6:46–7:21 · Denkpause: Deine letzte kleine Auswertung

**Ziel dieses Schritts:** Erst beide Teilwerte, dann die äußere Operation.

**Auf dem Bild:** (- (+ 1 2) 3) · Links: welchen Wert liefert (+ 1 2)? · Rechts: welchen Wert liefert das Literal 3? · Welcher Wert kommt ganz am Ende zurück?

**Denkzeit:** 5 Sekunden. Die anschließende Szene zeigt und erklärt die Lösung.

### 7:21–7:54 · Abschluss: Auflösung und Stand der ersten Vorlesung

**Ziel dieses Schritts:** Nächste Vorlesung: Lexer und Parser bauen den AST.

**Auf dem Bild:** Links: IntVal(3) · Rechts: IntVal(3) · Ergebnis: IntVal(0) · Vorlesung 1: Kernstoff vollständig durchgearbeitet

## Individuelle visuelle Umsetzung

**Thema dieses Videos:** Den Interpreter Schritt für Schritt ausführen

Digitale Lerntafel mit warmem Hintergrund `#F5F3EC` und dunkler Schrift `#192C32`. Petrol markiert den aktuellen Verarbeitungsschritt, Orange den aktiven Operanden und Violett Struktur oder Ergebnis. Kurzer Aufbau, danach ein ruhiges Bild zum Verstehen. Der dunkle Untertitelbereich bleibt vom eigentlichen Beispiel getrennt.

Die folgenden Darstellungen sind auf die tatsächlichen Beispiele jeder Szene abgestimmt.

### Szene 1: Jetzt führen wir den Baum wirklich aus

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- Eingabe als AST liegt bereits vor
- Gesucht: der Wert des gesamten Ausdrucks
- Beispiel: (- (+ 4 2) (+ 1 3))

**Baumstruktur:**

```text
SubExpr
├─ AddExpr
│  ├─ IntLiteral(4)
│  └─ IntLiteral(2)
└─ AddExpr
   ├─ IntLiteral(1)
   └─ IntLiteral(3)
```

**Ruhender Merksatz:** eval verarbeitet einen vorhandenen Syntaxbaum.

### Szene 2: Tree-Walking: dem Baum folgen

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- Tree-Walking: Baumknoten besuchen
- Knotensorte bestimmt die Aktion
- Rekursion: eval ruft eval für ein Kind auf

**Ruhender Merksatz:** Dieselbe Methode bearbeitet große und kleine Teilbäume.

### Szene 3: Die einfachste Regel: ein Literal

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Literal hat keine Kind-Ausdrücke
- Gespeicherte Zahl v übernehmen
- Ergebnis: IntVal(v)

**Code-Ausschnitt:**

```text
case IntLiteral(var v) -> new IntVal(v);
```

**Ruhender Merksatz:** Blätter liefern ihre Werte direkt zurück.

### Szene 4: Die Regel für eine Addition

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- l und r: Kind-Ausdrücke
- a und b: bereits berechnete Java-Zahlen
- Erst beide Kinder, danach Addition

**Code-Ausschnitt:**

```text
case AddExpr(var l, var r) -> {
    int a = asInt(eval(l));
    int b = asInt(eval(r));
    yield new IntVal(a + b);
}
```

**Ruhender Merksatz:** Die Addition wartet auf ihre beiden Kinderwerte.

### Szene 5: switch wählt die passende Aktion

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- switch: aktuellen Knotentyp betrachten
- case: passenden Fall ausführen
- yield: Ergebnis dieses Zweiges
- return: Ergebnis der Methode

**Code-Ausschnitt:**

```text
return switch (expr) {
    // passender case liefert einen Value
};
```

**Ruhender Merksatz:** Die Knotensorte entscheidet über den ausgeführten Fall.

### Szene 6: Start an der äußeren Subtraktion

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- Wurzel: SubExpr wartet
- Nächster Auftrag: linken AddExpr auswerten
- Links steht: (+ 4 2)

**Baumstruktur:**

```text
SubExpr
├─ AddExpr
│  ├─ IntLiteral(4)
│  └─ IntLiteral(2)
└─ AddExpr
   ├─ IntLiteral(1)
   └─ IntLiteral(3)
```

**Ruhender Merksatz:** Die äußere Rechnung wartet auf den linken Teilwert.

### Szene 7: Links zuerst die Vier

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- eval(IntLiteral(4))
- Rückgabe: IntVal(4)
- Linke Addition merkt sich: a = 4
- Die äußere Subtraktion wartet weiterhin

**Ruhender Merksatz:** Ein fertiges Blatt beendet noch nicht die ganze Teilrechnung.

### Szene 8: Dann die Zwei und die erste Summe

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- eval(IntLiteral(2)) → IntVal(2)
- Linke Addition: 4 + 2 = 6
- Rückgabe nach oben: IntVal(6)

**Ruhender Merksatz:** Der vollständige linke Teilbaum liefert sechs.

### Szene 9: Zurück zur äußeren Aufgabe

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Äußere Subtraktion: a = 6
- Rechter Wert fehlt noch
- Nächster Auftrag: (+ 1 3) auswerten

**Ruhender Merksatz:** Eine offene Aufgabe merkt sich bereits berechnete Teilwerte.

### Szene 10: Die rechte Addition

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Literal 1 → IntVal(1)
- Literal 3 → IntVal(3)
- 1 + 3 = 4
- Rückgabe: IntVal(4)

**Ruhender Merksatz:** Der vollständige rechte Teilbaum liefert vier.

### Szene 11: Ganz am Ende: sechs minus vier

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- Linker Teilwert: 6
- Rechter Teilwert: 4
- 6 − 4 = 2
- Gesamtrückgabe: IntVal(2)

**Baumstruktur:**

```text
SubExpr
├─ IntVal(6)
└─ IntVal(4)
```

**Ruhender Merksatz:** Auswertungsbild: zurückgegebene Teilwerte, kein neuer AST.

### Szene 12: Jeder Aufruf hat seine eigenen Variablen

Eine kleine, gut lesbare Übersicht mit ausgerichteten Einträgen. Werte Schritt für Schritt zeigen; Erläuterungen außerhalb der Daten lassen.

**Sichtbare Inhalte:**

- Linke Addition: a = 4, b = 2
- Rechte Addition: a = 1, b = 3
- Äußere Subtraktion: a = 6, b = 4

**Ruhender Merksatz:** Lokale Variablen gehören zu ihrem jeweiligen Aufruf.

### Szene 13: Den fehlenden Subtraktionsfall ergänzen

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Ergänzung zur TODO-Stelle im Skript
- a = linker Wert, b = rechter Wert
- Rechnung: a − b

**Code-Ausschnitt:**

```text
case SubExpr(var l, var r) -> {
    int a = asInt(eval(l));
    int b = asInt(eval(r));
    yield new IntVal(a - b);
}
```

**Ruhender Merksatz:** Die Subtraktion nutzt dasselbe Muster mit dem Minusoperator.

### Szene 14: Kleine Prüfungen decken Fehler auf

Eine kleine, gut lesbare Übersicht mit ausgerichteten Einträgen. Werte Schritt für Schritt zeigen; Erläuterungen außerhalb der Daten lassen.

**Sichtbare Inhalte:**

- Literal 7 → IntVal(7)
- (+ 2 5) → IntVal(7)
- (- 7 2) → IntVal(5)
- (- 2 7) → IntVal(-5)
- (- (+ 4 2) (+ 1 3)) → IntVal(2)

**Ruhender Merksatz:** Teste einfache Fälle und gezielt vertauschte Operanden.

### Szene 15: Deine letzte kleine Auswertung

Eine klar abgegrenzte Denkfrage mit ruhigem Bild und sichtbarer Pausenaufforderung. Die Lösung erst in der folgenden Szene zeigen.

**Sichtbare Inhalte:**

- (- (+ 1 2) 3)
- Links: welchen Wert liefert (+ 1 2)?
- Rechts: welchen Wert liefert das Literal 3?
- Welcher Wert kommt ganz am Ende zurück?

**Ruhender Merksatz:** Erst beide Teilwerte, dann die äußere Operation.

### Szene 16: Auflösung und Stand der ersten Vorlesung

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Links: IntVal(3)
- Rechts: IntVal(3)
- Ergebnis: IntVal(0)
- Vorlesung 1: Kernstoff vollständig durchgearbeitet

**Ruhender Merksatz:** Nächste Vorlesung: Lexer und Parser bauen den AST.
