# Vorlesung 1, Video 5 von 6: Ausdruck und Laufzeitwert unterscheiden

Termin: **09.11.2026** · Dauer: **7:45** · **16 Kapitel**

## Video-Inhalt

Vollständiger gesprochener Erklärungstext in der Reihenfolge des Videos.

### 1. Sieben ist nicht immer dieselbe Art von Objekt · 0:03

Auf dem Bildschirm stehen zwei Dinge, in denen jeweils eine Sieben vorkommt. Das eine heißt Int Literal und gehört zum Syntaxbaum. Das andere heißt Int Val und ist ein Ergebniswert. Die Zahl ist gleich, aber die Aufgabe dieser Objekte ist verschieden. Diese Unterscheidung macht den Interpreter viel verständlicher.

**Merksatz:** Gleiche Zahl, aber unterschiedliche Rolle.

### 2. Der Ausdruck beschreibt eine Aufgabe · 0:30

Ein Ausdruck ist die Beschreibung dessen, was ausgewertet werden soll. Bei einer Addition enthält diese Beschreibung einen Additionsknoten und seine beiden Kinder. Bei einem Literal ist die Beschreibung sehr kurz: Verwende diese Zahl. Beide Varianten gehören zum Typ Expr. Dieser Typ sagt noch nicht, dass die Auswertung bereits stattgefunden hat.

**Merksatz:** Expr gehört zur Syntax des Programms.

### 3. Der Wert ist das Resultat · 0:59

Ein Wert ist das Ergebnis, das bei der Auswertung herauskommt. In Ell Int arbeiten wir mit ganzen Zahlen. Unser Java Modell verpackt einen solchen Ergebniswert in ein Objekt namens Int Val. Der gemeinsame Obertyp aller Ergebniswerte heißt Value, auf Deutsch Wert. Er gehört zur Laufzeit, also zum tatsächlichen Ausführen.

**Merksatz:** Value gehört zum Ergebnis der Programmausführung.

### 4. Verschiedene Ausdrücke können denselben Wert liefern · 1:28

Die direkt angegebene Sieben und die Addition zwei plus fünf sind unterschiedlich aufgebaute Ausdrücke. Der erste besteht aus nur einem Zahlenknoten, der zweite aus einem Additionsknoten mit zwei Kindern. Trotzdem liefern beide bei der Auswertung den Wert sieben. Am Ergebnis allein kannst du den ursprünglichen Programmaufbau deshalb nicht erkennen.

**Merksatz:** Ein Wert bewahrt nicht die gesamte Ausdrucksstruktur.

### 5. Was bedeutet eval? · 1:55

Wir brauchen nun eine Methode, die aus einem Ausdruck einen Wert berechnet. Sie heißt eval, kurz für evaluieren oder auswerten. Der Methodenname ist also keine neue Rechenart. Er bedeutet einfach: Bestimme den Wert dieses Ausdrucks nach den Regeln unserer Sprache. Die Eingabe ist ein Syntaxknoten, die Ausgabe ein Ergebniswert.

**Merksatz:** eval führt von der Beschreibung zum Ergebnis.

### 6. Die Methodensignatur lesen · 2:25

Die gezeigte Zeile beschreibt die Schnittstelle der Methode. Ganz vorne steht Value: Diesen Typ gibt sie zurück. In den Klammern steht Expr expr. Das bedeutet: Sie nimmt einen Ausdruck entgegen, den wir innerhalb der Methode expr nennen. Den Methodenkörper betrachten wir später. Heute reicht es, diese Grenze zu verstehen.

**Merksatz:** Ein Expr geht hinein, ein Value kommt heraus.

### 7. Einen Ergebniswert in Java modellieren · 2:54

Wie bei den Ausdrucksknoten verwenden wir ein Interface und einen Record. Value beschreibt die gemeinsame Gruppe. Der Record Int Val speichert eine ganze Zahl im Feld v. Das Schlüsselwort implements ordnet ihn der Gruppe Value zu. Damit ist er ein gültiger Ergebniswert unseres Interpreters. Ein Ausdrucksknoten wird dadurch nicht automatisch zu einem Wert.

**Merksatz:** Ergebnisse erhalten eigene Datentypen.

### 8. Ein Literal auswerten · 3:24

Bei einem Zahlenliteral brauchen wir noch keine Teilrechnung. Der Interpreter liest die darin gespeicherte Zahl und erzeugt daraus einen Int Val mit derselben Zahl. Aus dem Syntaxknoten für sieben wird der Ergebniswert sieben. Die Zahl bleibt gleich. Die Rolle wechselt von Programmbeschreibung zu Ergebnis der Auswertung.

**Merksatz:** Beim Literal wird die gespeicherte Zahl zum Laufzeitwert.

### 9. Eine Addition braucht erst die Kinderwerte · 3:51

Eine Addition enthält zwei Ausdrücke, keine bereits fertigen Ergebnisse. Deshalb müssen wir zunächst beide Kinder auswerten. Links liefert das Literal zwei einen Ergebniswert zwei. Rechts liefert das Literal fünf einen Ergebniswert fünf. Erst dann liegen die beiden Zahlenwerte vor, mit denen wir die eigentliche Addition durchführen können.

**Merksatz:** Zuerst die Kinder auswerten, dann ihre Werte kombinieren.

### 10. Warum müssen wir einen Wert entpacken? · 4:19

Java kann mit zwei int Zahlen addieren. Unsere Ergebnisse sind aber Objekte vom Typ Value. Wir müssen die darin gespeicherten Zahlen also herausholen. Dafür verwenden wir die Hilfsmethode as Int. Sie nimmt einen Wert entgegen, prüft dessen Art und liefert bei einem Int Val die enthaltene Java Zahl zurück.

**Merksatz:** asInt holt die Zahl aus einem passenden Ergebniswert.

### 11. Die Typprüfung Schritt für Schritt · 4:46

Die Methode fragt mit instanceof, ob der übergebene Wert wirklich ein Int Val ist. Passt er, wird die enthaltene Zahl an den Namen n gebunden. Return gibt diese Zahl zurück. Dieses Prüfen und gleichzeitige Zerlegen heißt Pattern Matching. Für jetzt merke dir: Erst die richtige Sorte erkennen, dann ihre gespeicherte Zahl verwenden.

**Merksatz:** Der passende Werttyp wird geprüft und geöffnet.

### 12. Was passiert bei einem unpassenden Wert? · 5:15

Wenn der Wert nicht zur erwarteten Sorte passt, wirft die Methode eine Exception, also eine Fehlermeldung im Programmablauf. In unserer vollständigen kleinen Ell Int Sprache liefern gültige Ausdrücke bisher nur Int Val. Die allgemeinere Prüfung ist trotzdem sinnvoll, weil spätere Sprachstufen weitere Arten von Werten hinzufügen können. Diese gehören heute noch nicht zur Sprache.

**Merksatz:** Die allgemeine Wertstruktur bereitet spätere Erweiterungen vor.

### 13. Nach dem Rechnen wieder verpacken · 5:45

Nach dem Entpacken addiert Java die beiden Zahlen. Zwei plus fünf ergibt sieben. Weil unsere Methode einen Value zurückgeben soll, verpacken wir die Sieben anschließend wieder als Int Val. Der gesamte Ablauf lautet also: Kinder auswerten, Zahlen entpacken, rechnen und das Ergebnis wieder als Wertobjekt zurückgeben.

**Merksatz:** Auswerten, entpacken, rechnen, verpacken.

### 14. Der Baum bleibt als Beschreibung erhalten · 6:12

Wir ersetzen den ursprünglichen Syntaxbaum dabei nicht automatisch durch eine Sieben. Der Baum kann weiterhin zeigen, dass das Programm zwei plus fünf verlangt hat. Der Ergebniswert wird separat zurückgegeben. So können wir dieselbe Struktur beispielsweise untersuchen oder später erneut auswerten. Beschreibung und Resultat haben weiterhin getrennte Aufgaben.

**Merksatz:** Die Auswertung liefert einen Wert separat zum AST.

### 15. Ordne die drei Stationen zu · 6:43

Stell dir vor, jemand schreibt die Zahl drei als Programm. Zuerst bauen wir eine passende Beschreibung in unserem Syntaxbaum. Danach wertet der Interpreter diese Beschreibung aus. Welche der beiden Bezeichnungen gehört zum Baum: Int Literal oder Int Val? Und welche Bezeichnung gehört zum zurückgegebenen Ergebnis?

**Merksatz:** Trenne Eingabetext, Beschreibung und Ergebnis.

### 16. Auflösung und Übergang · 7:15

Der Baum enthält Int Literal mit der Zahl drei. Die Auswertung gibt Int Val mit der Zahl drei zurück. Das Literal beschreibt die Zahl im Programm. Der Wert ist das Resultat. Mit dieser Unterscheidung können wir im nächsten Video dem Interpreter durch einen ganzen Baum folgen, ohne seine Knoten mit seinen Rückgaben zu verwechseln.

**Merksatz:** IntLiteral gehört zum AST, IntVal zum Ergebnis.

## Video-Aufbau

**Einstieg:** Sieben ist nicht immer dieselbe Art von Objekt. Gleiche Zahl, aber unterschiedliche Rolle.

Danach wird jeder neue Begriff am sichtbaren Beispiel eingeführt. Kapitelmarken beziehen sich auf die tatsächlich gerenderte Videodatei.

### 0:03–0:30 · Einstieg: Sieben ist nicht immer dieselbe Art von Objekt

**Ziel dieses Schritts:** Gleiche Zahl, aber unterschiedliche Rolle.

**Auf dem Bild:** IntLiteral(7) → Teil der Programmbeschreibung · IntVal(7) → Ergebnis einer Auswertung

### 0:30–0:59 · Erklärungsschritt: Der Ausdruck beschreibt eine Aufgabe

**Ziel dieses Schritts:** Expr gehört zur Syntax des Programms.

**Auf dem Bild:** Expr = Ausdrucksbeschreibung · AddExpr beschreibt die Operation · IntLiteral beschreibt eine Zahl

### 0:59–1:28 · Erklärungsschritt: Der Wert ist das Resultat

**Ziel dieses Schritts:** Value gehört zum Ergebnis der Programmausführung.

**Auf dem Bild:** Value = gemeinsamer Typ der Ergebnisse · IntVal = ganzzahliger Ergebniswert · Laufzeit = während der Ausführung

### 1:28–1:55 · Erklärungsschritt: Verschiedene Ausdrücke können denselben Wert liefern

**Ziel dieses Schritts:** Ein Wert bewahrt nicht die gesamte Ausdrucksstruktur.

**Auf dem Bild:** IntLiteral(7) → IntVal(7) · AddExpr(2, 5) → IntVal(7) · Unterschiedliche Struktur, gleicher Ergebniswert

### 1:55–2:25 · Erklärungsschritt: Was bedeutet eval?

**Ziel dieses Schritts:** eval führt von der Beschreibung zum Ergebnis.

**Auf dem Bild:** Eingabe: Expr · eval = auswerten · Ausgabe: Value

### 2:25–2:54 · Erklärungsschritt: Die Methodensignatur lesen

**Ziel dieses Schritts:** Ein Expr geht hinein, ein Value kommt heraus.

**Auf dem Bild:** Value: Typ des Rückgabewerts · eval: Name der Methode · Expr expr: übergebener Ausdruck

### 2:54–3:24 · Erklärungsschritt: Einen Ergebniswert in Java modellieren

**Ziel dieses Schritts:** Ergebnisse erhalten eigene Datentypen.

**Auf dem Bild:** Value: gemeinsamer Ergebnistyp · IntVal speichert eine Java-int-Zahl · IntVal ist getrennt von IntLiteral

### 3:24–3:51 · Erklärungsschritt: Ein Literal auswerten

**Ziel dieses Schritts:** Beim Literal wird die gespeicherte Zahl zum Laufzeitwert.

**Auf dem Bild:** IntLiteral(7) · Gespeicherte Zahl: 7 · new IntVal(7)

### 3:51–4:19 · Erklärungsschritt: Eine Addition braucht erst die Kinderwerte

**Ziel dieses Schritts:** Zuerst die Kinder auswerten, dann ihre Werte kombinieren.

**Auf dem Bild:** eval(linkes Kind) → IntVal(2) · eval(rechtes Kind) → IntVal(5) · Jetzt sind beide Ergebnisse verfügbar

### 4:19–4:46 · Erklärungsschritt: Warum müssen wir einen Wert entpacken?

**Ziel dieses Schritts:** asInt holt die Zahl aus einem passenden Ergebniswert.

**Auf dem Bild:** IntVal(2) → asInt → Java-int 2 · IntVal(5) → asInt → Java-int 5 · Java rechnet: 2 + 5

### 4:46–5:15 · Erklärungsschritt: Die Typprüfung Schritt für Schritt

**Ziel dieses Schritts:** Der passende Werttyp wird geprüft und geöffnet.

**Auf dem Bild:** instanceof: passt der tatsächliche Typ? · IntVal(int n): gespeicherte Zahl als n verfügbar · return n: diese Zahl zurückgeben · Hilfsmethode im InterpreterLint

### 5:15–5:45 · Erklärungsschritt: Was passiert bei einem unpassenden Wert?

**Ziel dieses Schritts:** Die allgemeine Wertstruktur bereitet spätere Erweiterungen vor.

**Auf dem Bild:** Aktuell: gültige L-Int-Ausdrücke liefern IntVal · Später: weitere Wertarten möglich · Unpassender Typ → verständlicher Fehler

### 5:45–6:12 · Erklärungsschritt: Nach dem Rechnen wieder verpacken

**Ziel dieses Schritts:** Auswerten, entpacken, rechnen, verpacken.

**Auf dem Bild:** Kinder auswerten → IntVal(2), IntVal(5) · Entpacken → 2 und 5 · Rechnen → 7 · Verpacken → IntVal(7)

### 6:12–6:43 · Erklärungsschritt: Der Baum bleibt als Beschreibung erhalten

**Ziel dieses Schritts:** Die Auswertung liefert einen Wert separat zum AST.

**Auf dem Bild:** AST bleibt: AddExpr mit zwei Kindern · Rückgabe ist: IntVal(7) · Aufbau des Programms bleibt untersuchbar

### 6:43–7:15 · Denkpause: Ordne die drei Stationen zu

**Ziel dieses Schritts:** Trenne Eingabetext, Beschreibung und Ergebnis.

**Auf dem Bild:** Eingabetext: 3 · Baum: IntLiteral(3) oder IntVal(3)? · Ergebnis: IntLiteral(3) oder IntVal(3)?

**Denkzeit:** 5 Sekunden. Die anschließende Szene zeigt und erklärt die Lösung.

### 7:15–7:42 · Abschluss: Auflösung und Übergang

**Ziel dieses Schritts:** IntLiteral gehört zum AST, IntVal zum Ergebnis.

**Auf dem Bild:** Text "3" · AST: IntLiteral(3) · eval · Ergebnis: IntVal(3)

## Individuelle visuelle Umsetzung

**Thema dieses Videos:** Ausdruck und Laufzeitwert unterscheiden

Digitale Lerntafel mit warmem Hintergrund `#F5F3EC` und dunkler Schrift `#192C32`. Petrol markiert den aktuellen Verarbeitungsschritt, Orange den aktiven Operanden und Violett Struktur oder Ergebnis. Kurzer Aufbau, danach ein ruhiges Bild zum Verstehen. Der dunkle Untertitelbereich bleibt vom eigentlichen Beispiel getrennt.

Die folgenden Darstellungen sind auf die tatsächlichen Beispiele jeder Szene abgestimmt.

### Szene 1: Sieben ist nicht immer dieselbe Art von Objekt

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- IntLiteral(7) → Teil der Programmbeschreibung
- IntVal(7) → Ergebnis einer Auswertung

**Ruhender Merksatz:** Gleiche Zahl, aber unterschiedliche Rolle.

### Szene 2: Der Ausdruck beschreibt eine Aufgabe

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- Expr = Ausdrucksbeschreibung
- AddExpr beschreibt die Operation
- IntLiteral beschreibt eine Zahl

**Baumstruktur:**

```text
AddExpr
├─ IntLiteral(2)
└─ IntLiteral(5)
```

**Ruhender Merksatz:** Expr gehört zur Syntax des Programms.

### Szene 3: Der Wert ist das Resultat

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- Value = gemeinsamer Typ der Ergebnisse
- IntVal = ganzzahliger Ergebniswert
- Laufzeit = während der Ausführung

**Ruhender Merksatz:** Value gehört zum Ergebnis der Programmausführung.

### Szene 4: Verschiedene Ausdrücke können denselben Wert liefern

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- IntLiteral(7) → IntVal(7)
- AddExpr(2, 5) → IntVal(7)
- Unterschiedliche Struktur, gleicher Ergebniswert

**Ruhender Merksatz:** Ein Wert bewahrt nicht die gesamte Ausdrucksstruktur.

### Szene 5: Was bedeutet eval?

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Eingabe: Expr
- eval = auswerten
- Ausgabe: Value

**Ruhender Merksatz:** eval führt von der Beschreibung zum Ergebnis.

### Szene 6: Die Methodensignatur lesen

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Value: Typ des Rückgabewerts
- eval: Name der Methode
- Expr expr: übergebener Ausdruck

**Code-Ausschnitt:**

```text
Value eval(Expr expr)
```

**Ruhender Merksatz:** Ein Expr geht hinein, ein Value kommt heraus.

### Szene 7: Einen Ergebniswert in Java modellieren

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Value: gemeinsamer Ergebnistyp
- IntVal speichert eine Java-int-Zahl
- IntVal ist getrennt von IntLiteral

**Code-Ausschnitt:**

```text
interface Value {}
record IntVal(int v) implements Value {}
```

**Ruhender Merksatz:** Ergebnisse erhalten eigene Datentypen.

### Szene 8: Ein Literal auswerten

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- IntLiteral(7)
- Gespeicherte Zahl: 7
- new IntVal(7)

**Ruhender Merksatz:** Beim Literal wird die gespeicherte Zahl zum Laufzeitwert.

### Szene 9: Eine Addition braucht erst die Kinderwerte

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- eval(linkes Kind) → IntVal(2)
- eval(rechtes Kind) → IntVal(5)
- Jetzt sind beide Ergebnisse verfügbar

**Ruhender Merksatz:** Zuerst die Kinder auswerten, dann ihre Werte kombinieren.

### Szene 10: Warum müssen wir einen Wert entpacken?

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- IntVal(2) → asInt → Java-int 2
- IntVal(5) → asInt → Java-int 5
- Java rechnet: 2 + 5

**Ruhender Merksatz:** asInt holt die Zahl aus einem passenden Ergebniswert.

### Szene 11: Die Typprüfung Schritt für Schritt

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- instanceof: passt der tatsächliche Typ?
- IntVal(int n): gespeicherte Zahl als n verfügbar
- return n: diese Zahl zurückgeben
- Hilfsmethode im InterpreterLint

**Code-Ausschnitt:**

```text
protected int asInt(Value v) {
    if (v instanceof IntVal(int n))
        return n;
    throw new RuntimeException("number expected");
}
```

**Ruhender Merksatz:** Der passende Werttyp wird geprüft und geöffnet.

### Szene 12: Was passiert bei einem unpassenden Wert?

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- Aktuell: gültige L-Int-Ausdrücke liefern IntVal
- Später: weitere Wertarten möglich
- Unpassender Typ → verständlicher Fehler

**Ruhender Merksatz:** Die allgemeine Wertstruktur bereitet spätere Erweiterungen vor.

### Szene 13: Nach dem Rechnen wieder verpacken

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Kinder auswerten → IntVal(2), IntVal(5)
- Entpacken → 2 und 5
- Rechnen → 7
- Verpacken → IntVal(7)

**Ruhender Merksatz:** Auswerten, entpacken, rechnen, verpacken.

### Szene 14: Der Baum bleibt als Beschreibung erhalten

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- AST bleibt: AddExpr mit zwei Kindern
- Rückgabe ist: IntVal(7)
- Aufbau des Programms bleibt untersuchbar

**Ruhender Merksatz:** Die Auswertung liefert einen Wert separat zum AST.

### Szene 15: Ordne die drei Stationen zu

Eine klar abgegrenzte Denkfrage mit ruhigem Bild und sichtbarer Pausenaufforderung. Die Lösung erst in der folgenden Szene zeigen.

**Sichtbare Inhalte:**

- Eingabetext: 3
- Baum: IntLiteral(3) oder IntVal(3)?
- Ergebnis: IntLiteral(3) oder IntVal(3)?

**Ruhender Merksatz:** Trenne Eingabetext, Beschreibung und Ergebnis.

### Szene 16: Auflösung und Übergang

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Text "3"
- AST: IntLiteral(3)
- eval
- Ergebnis: IntVal(3)

**Ruhender Merksatz:** IntLiteral gehört zum AST, IntVal zum Ergebnis.
