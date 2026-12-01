# Film 5 zum Ausprobieren

`Mini.g4` beschreibt Ganzzahlen, Addition und Klammern. ANTLR erzeugt aus dieser Datei einen Lexer, einen Parser und eine Visitor-Basisklasse. In `MiniDemo.java` steht der selbst geschriebene Visitor aus Film 5. Seine Ausgabe ist ein Baum aus `IntLiteral` und `AddExpr`. Die Methode `eval` berechnet seinen Wert.

## Auf dem Mac starten

Entpacke die ZIP-Datei und öffne den Ordner `antlr-demo` im Terminal von VS Code. Für die Beispiele brauchst du ein JDK ab Version 17 und die vollständige ANTLR-JAR (Generator und Laufzeit zusammen). [Offizieller Download](https://www.antlr.org/download.html)

```sh
curl -fsSLo antlr-4.13.2-complete.jar https://www.antlr.org/download/antlr-4.13.2-complete.jar
mkdir -p build/generated build/classes
java -jar antlr-4.13.2-complete.jar -visitor -no-listener -o build/generated Mini.g4
javac --release 17 -encoding UTF-8 -cp antlr-4.13.2-complete.jar -d build/classes build/generated/*.java MiniDemo.java
java -cp "build/classes:antlr-4.13.2-complete.jar" MiniDemo
```

Drei Zeilen mit „OK“ zeigen die Ergebnisse. Beim dritten Test muss die Meldung das zusätzliche Token `4` und das erwartete Eingabeende nennen.

## Drei Aufgaben

1. Zeichne die Bäume von `2 + 3 + 4` und `2 + (3 + 4)`. Beide Ergebnisse sind 9. Wo liegt der innere Plusknoten?
2. Sage voraus, welcher Knoten beim Standardbesuch von `start` als Letztes besucht würde. Warum gibt `visitStart` ausdrücklich `visit(ctx.expr())` zurück?
3. Lies `2 + 3 4` als Folge von Tokens. An welchem Token scheitert die Regel `start : expr EOF`?

Die ersten beiden Tests vergleichen direkt die Baumformen. Die Schleife in `visitExpr` hängt den bisherigen Baum auf der linken Seite ein. Eine Klammer startet innen einen neuen Ausdruck, dessen Baum `visitGroup` weitergibt. Die Standardmethode würde am Ende der Klammer das Terminal `)` besuchen. In der Startregel wäre das letzte Kind `EOF`. Bei der Java-Standardimplementierung des Visitors liefert der Besuch dieser Terminale `null`. Der dritte Test deckt die zusätzliche `4` auf, weil die Startregel nach dem ersten vollständigen Ausdruck ausdrücklich `EOF` verlangt. Fehler von Lexer oder Parser brechen die Verarbeitung direkt ab.

Deinen eigenen Ausdruck kannst du als Argument übergeben. Er passt in Anführungszeichen in einen Befehl.

```sh
java -cp "build/classes:antlr-4.13.2-complete.jar" MiniDemo "(12 + 3) + 4"
```

Du erhältst den AST und den Wert 19. Änderungen an `Mini.g4` erfordern einen neuen Generatorlauf und anschließendes Kompilieren.
