# Vorlesung 2, Video 2 von 8: Lexer mit Cursor und Lookahead

Termin: **16.11.2026** · Dauer: **7:06** · **15 Kapitel**

## Video-Inhalt

Vollständiger gesprochener Erklärungstext in der Reihenfolge des Videos.

### 1. Ein Finger unter dem Text · 0:03

Stell dir einen Finger vor, der unter dem nächsten ungelesenen Zeichen steht. So arbeitet unser Lexer. Der Text selbst bleibt unverändert. Nur die Position unseres Fingers wandert weiter. Diese Position nennen wir Cursor. Im Java-Code speichert die Variable current den Index dieses nächsten Zeichens.

**Merksatz:** Der Cursor bewegt sich, der Quelltext bleibt gleich.

### 2. Positionen beginnen bei null · 0:31

Java zählt die Stellen eines Texts ab null. In unserem Text eins, zwei, Plus, drei steht die eins deshalb an Position null, die zwei an Position eins, das Plus an Position zwei und die drei an Position drei. Das Beispiel dient nur zum Lexer-Lernen; als vollständiges L-Int-Programm ist diese Schreibweise nicht erlaubt.

**Merksatz:** Ein Zeichenindex ist eine Position, keine Zahl im Programm.

### 3. peek schaut nur nach · 0:57

Die Hilfsmethode peek bedeutet ungefähr: kurz nachschauen. Sie liest, welches Zeichen gerade unter dem Cursor liegt. Sie verschiebt den Cursor nicht. Wenn wir peek dreimal nacheinander aufrufen, sehen wir immer noch dieselbe eins. Das ist praktisch, wenn wir erst entscheiden wollen, welche Art von Token beginnt.

**Merksatz:** Nachschauen verbraucht kein Zeichen.

### 4. advance geht einen Schritt weiter · 1:25

Advance bedeutet weitergehen. Diese Methode liefert das aktuelle Zeichen und verschiebt danach den Cursor um eine Stelle. Beim ersten Aufruf erhalten wir die eins. Anschließend zeigt der Cursor auf die zwei. Anders als peek verändert advance also tatsächlich, wo wir als Nächstes lesen.

**Merksatz:** Lesen und Vorrücken sind eine bewusste Aktion.

### 5. Eine ganze Zahl sammeln · 1:51

Wir wollen nicht einzelne Token für jede Ziffer einer langen Zahl erzeugen. Sobald eine Ziffer beginnt, lesen wir deshalb weitere Ziffern dazu. Dieser Vorgang heißt hier readWhile: Lies weiter, solange die Bedingung gilt. Unsere Bedingung lautet: Das nächste Zeichen ist eine Ziffer zwischen null und neun.

**Merksatz:** Eine Schleife sammelt alle zusammengehörigen Ziffern.

### 6. Die Zahl zwölf entsteht · 2:16

Wir beginnen an Position null und merken uns diese Startposition. Die eins ist eine Ziffer, also gehen wir weiter. Die zwei ist ebenfalls eine Ziffer, also gehen wir erneut weiter. Jetzt zeigt der Cursor auf das Pluszeichen. Das ist keine Ziffer. Wir stoppen und nehmen den Text zwischen Start und Cursor: zwölf.

**Merksatz:** Der Bereich vor dem Cursor bildet das Zahlenlexem.

### 7. Das Plus bleibt liegen · 2:46

Ganz wichtig: Die Zahlenschleife hat das Plus nur angesehen. Sie hat es nicht mit advance verbraucht. Der Cursor steht deshalb weiterhin auf dem Plus. Beim nächsten Aufruf von nextToken kann der Lexer es als eigenes Token erkennen. Würden wir es versehentlich mitlesen, fehlte der Rechenoperator später komplett.

**Merksatz:** Das erste fremde Zeichen gehört zum nächsten Arbeitsschritt.

### 8. Ein einzelner Operator · 3:12

Beim Pluszeichen ist die Sache kürzer. Wir kennen seine Kategorie sofort. Einmal advance verbraucht genau dieses Zeichen, danach liefern wir ein Plus-Token. Anschließend steht der Cursor auf der drei. Die nächste Zahlenschleife erzeugt daraus ein weiteres Zahlentoken. Noch wurde nichts addiert; wir sammeln nur Bausteine.

**Merksatz:** Token bilden ist noch keine Berechnung.

### 9. Das Ende sicher erkennen · 3:41

Unser Beispiel hat vier Zeichen. Wenn current den Wert vier erreicht, gibt es an dieser Stelle kein weiteres Zeichen. Die Methode isAtEnd prüft deshalb: Ist der Cursor mindestens so groß wie die Textlänge? Erst danach dürfen wir entscheiden, ob Lesen noch erlaubt ist oder ob das Endsignal erzeugt werden muss.

**Merksatz:** Vor dem Lesen prüfen wir die Textgrenze.

### 10. Ein Schutzzeichen ist kein Quelltext · 4:06

Manche Hilfsmethoden liefern am Ende ein besonderes Schutzzeichen, beispielsweise das Nullzeichen. Das ist nicht die Ziffer null und auch kein Zeichen, das der Benutzer eingetippt hat. Es signalisiert nur intern: Hier gibt es nichts mehr zu lesen. Das öffentliche Endsignal in der Tokenliste bleibt das separate E-O-F-Token.

**Merksatz:** Schutzzeichen und EOF-Token haben verschiedene Aufgaben.

### 11. Lookahead schaut nach vorn · 4:34

Lookahead heißt Vorausschau. Manchmal reicht das aktuelle Zeichen nicht. Soll ein Lexer zum Beispiel einfaches Gleich und doppeltes Gleich unterscheiden, schaut er ein Zeichen weiter. Peek mit Abstand eins betrachtet diese nächste Stelle, ohne den Cursor zu bewegen. Dieses Zusatzbeispiel erweitert unseren Blick; Gleichzeichen gehören noch nicht zu L-Int.

**Merksatz:** Beim Lexer zählt Lookahead einzelne Zeichen.

### 12. Der komplette Ablauf · 5:04

Die Methode scan startet mit dem Eingabetext und setzt current auf null. Danach fragt sie nextToken wiederholt nach dem nächsten Baustein. NextToken überspringt zuerst unwichtige Zeichen, prüft das Ende und erkennt dann Zahl, Operator oder Klammer. Sobald ein E-O-F-Token zurückkommt, ist die vollständige Tokenliste fertig.

**Merksatz:** Jeder Aufruf liefert genau das nächste Token.

### 13. Kurze Cursor-Probe · 5:31

Unser Cursor steht im Text zwölf Plus drei auf dem Pluszeichen, also an Position zwei. Wir rufen zuerst peek auf und danach einmal advance. Wo steht der Cursor anschließend? Und welches Zeichen hat advance zurückgegeben? Überlege mit dem Fingerbild. Erst schauen, dann genau einen Schritt gehen.

**Merksatz:** Verfolge nur die Cursorbewegung.

### 14. So bewegt sich der Cursor · 6:04

Peek liefert das Pluszeichen, lässt die Position aber unverändert. Advance liefert ebenfalls das Pluszeichen und schiebt current von zwei auf drei. Jetzt ist die Ziffer drei als Nächstes dran. Wir haben den Operator genau einmal verbraucht. Diese Unterscheidung verhindert, dass Zeichen verloren gehen oder versehentlich doppelt verarbeitet werden.

**Merksatz:** Nur advance verschiebt hier den Cursor.

### 15. Dein Bild vom Lexer · 6:33

Merke dir drei kleine Werkzeuge. Peek schaut, advance geht weiter, isAtEnd erkennt die Grenze. Eine Schleife bündelt mehrere Ziffern zu einer Zahl. Der Lexer arbeitet auf Zeichenpositionen. Später bekommt der Parser einen eigenen Cursor, der über ganze Token läuft. Diese zwei Zeiger dürfen wir nicht miteinander verwechseln.

**Merksatz:** Zeichen lesen und Token lesen sind zwei unterschiedliche Ebenen.

## Video-Aufbau

**Einstieg:** Ein Finger unter dem Text. Der Cursor bewegt sich, der Quelltext bleibt gleich.

Danach wird jeder neue Begriff am sichtbaren Beispiel eingeführt. Kapitelmarken beziehen sich auf die tatsächlich gerenderte Videodatei.

### 0:03–0:31 · Einstieg: Ein Finger unter dem Text

**Ziel dieses Schritts:** Der Cursor bewegt sich, der Quelltext bleibt gleich.

**Auf dem Bild:** Text bleibt: 12+3 · Cursor zeigt auf das nächste ungelesene Zeichen

### 0:31–0:57 · Erklärungsschritt: Positionen beginnen bei null

**Ziel dieses Schritts:** Ein Zeichenindex ist eine Position, keine Zahl im Programm.

**Auf dem Bild:** Index:  0 | 1 | 2 | 3 · Zeichen: 1 | 2 | + | 3 · 12+3: hier nur ein Lexer-Beispiel

### 0:57–1:25 · Erklärungsschritt: peek schaut nur nach

**Ziel dieses Schritts:** Nachschauen verbraucht kein Zeichen.

**Auf dem Bild:** vorher: current = 0 · peek() liefert „1“ · nachher: current = 0

### 1:25–1:51 · Erklärungsschritt: advance geht einen Schritt weiter

**Ziel dieses Schritts:** Lesen und Vorrücken sind eine bewusste Aktion.

**Auf dem Bild:** advance() liefert „1“ · current: 0 → 1

### 1:51–2:16 · Erklärungsschritt: Eine ganze Zahl sammeln

**Ziel dieses Schritts:** Eine Schleife sammelt alle zusammengehörigen Ziffern.

**Auf dem Bild:** Start: current = 0 · solange nächste Stelle Ziffer ist: weitergehen

### 2:16–2:46 · Erklärungsschritt: Die Zahl zwölf entsteht

**Ziel dieses Schritts:** Der Bereich vor dem Cursor bildet das Zahlenlexem.

**Auf dem Bild:** Start = 0 · Ziffern gelesen: 1, dann 2 · current = 2 → Lexem „12“

### 2:46–3:12 · Erklärungsschritt: Das Plus bleibt liegen

**Ziel dieses Schritts:** Das erste fremde Zeichen gehört zum nächsten Arbeitsschritt.

**Auf dem Bild:** richtig: Zahl endet vor „+“ · nächstes Token beginnt bei „+“

### 3:12–3:41 · Erklärungsschritt: Ein einzelner Operator

**Ziel dieses Schritts:** Token bilden ist noch keine Berechnung.

**Auf dem Bild:** INT „12“ → PLUS „+“ → INT „3“ · Cursor nach der 3: current = 4

### 3:41–4:06 · Erklärungsschritt: Das Ende sicher erkennen

**Ziel dieses Schritts:** Vor dem Lesen prüfen wir die Textgrenze.

**Auf dem Bild:** Textlänge: 4 · current = 4 → Ende erreicht

### 4:06–4:34 · Erklärungsschritt: Ein Schutzzeichen ist kein Quelltext

**Ziel dieses Schritts:** Schutzzeichen und EOF-Token haben verschiedene Aufgaben.

**Auf dem Bild:** intern bei peek: Schutzzeichen „\0“ · in der Tokenliste: EOF

### 4:34–5:04 · Erklärungsschritt: Lookahead schaut nach vorn

**Ziel dieses Schritts:** Beim Lexer zählt Lookahead einzelne Zeichen.

**Auf dem Bild:** =  → ein Gleichzeichen · == → zwei zusammengehörige Zeichen · peek(1): ein Zeichen weiter nachschauen

### 5:04–5:31 · Erklärungsschritt: Der komplette Ablauf

**Ziel dieses Schritts:** Jeder Aufruf liefert genau das nächste Token.

**Auf dem Bild:** scan → current = 0 · nextToken wiederholt aufrufen · bei EOF die fertige Liste zurückgeben

### 5:31–6:04 · Denkpause: Kurze Cursor-Probe

**Ziel dieses Schritts:** Verfolge nur die Cursorbewegung.

**Auf dem Bild:** 12+3, current = 2 · peek(); danach advance(); · Neuer Index? Zurückgegebenes Zeichen?

**Denkzeit:** 5 Sekunden. Die anschließende Szene zeigt und erklärt die Lösung.

### 6:04–6:33 · Auflösung: So bewegt sich der Cursor

**Ziel dieses Schritts:** Nur advance verschiebt hier den Cursor.

**Auf dem Bild:** peek: „+“, current bleibt 2 · advance: „+“, current wird 3

### 6:33–7:03 · Abschluss: Dein Bild vom Lexer

**Ziel dieses Schritts:** Zeichen lesen und Token lesen sind zwei unterschiedliche Ebenen.

**Auf dem Bild:** Lexer-Cursor → einzelne Zeichen · Parser-Cursor → vollständige Token

## Individuelle visuelle Umsetzung

**Thema dieses Videos:** Lexer mit Cursor und Lookahead

Digitale Lerntafel mit warmem Hintergrund `#F5F3EC` und dunkler Schrift `#192C32`. Petrol markiert den aktuellen Verarbeitungsschritt, Orange den aktiven Operanden und Violett Struktur oder Ergebnis. Kurzer Aufbau, danach ein ruhiges Bild zum Verstehen. Der dunkle Untertitelbereich bleibt vom eigentlichen Beispiel getrennt.

Die folgenden Darstellungen sind auf die tatsächlichen Beispiele jeder Szene abgestimmt.

### Szene 1: Ein Finger unter dem Text

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- Text bleibt: 12+3
- Cursor zeigt auf das nächste ungelesene Zeichen

**Token-Reihe:** `1` · `2` · `+` · `3`

**Aktive Markierung:** `1` an Position 1.

**Ruhender Merksatz:** Der Cursor bewegt sich, der Quelltext bleibt gleich.

### Szene 2: Positionen beginnen bei null

Eine kleine, gut lesbare Übersicht mit ausgerichteten Einträgen. Werte Schritt für Schritt zeigen; Erläuterungen außerhalb der Daten lassen.

**Sichtbare Inhalte:**

- Index:  0 | 1 | 2 | 3
- Zeichen: 1 | 2 | + | 3
- 12+3: hier nur ein Lexer-Beispiel

**Ruhender Merksatz:** Ein Zeichenindex ist eine Position, keine Zahl im Programm.

### Szene 3: peek schaut nur nach

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- vorher: current = 0
- peek() liefert „1“
- nachher: current = 0

**Token-Reihe:** `1` · `2` · `+` · `3`

**Aktive Markierung:** `1` an Position 1.

**Ruhender Merksatz:** Nachschauen verbraucht kein Zeichen.

### Szene 4: advance geht einen Schritt weiter

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- advance() liefert „1“
- current: 0 → 1

**Token-Reihe:** `1` · `2` · `+` · `3`

**Aktive Markierung:** `2` an Position 2.

**Ruhender Merksatz:** Lesen und Vorrücken sind eine bewusste Aktion.

### Szene 5: Eine ganze Zahl sammeln

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Start: current = 0
- solange nächste Stelle Ziffer ist: weitergehen

**Code-Ausschnitt:**

```text
int start = current;
while (!isAtEnd() && isDigit(peek())) {
    advance();
}
String lexeme = source.substring(start, current);
```

**Ruhender Merksatz:** Eine Schleife sammelt alle zusammengehörigen Ziffern.

### Szene 6: Die Zahl zwölf entsteht

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Start = 0
- Ziffern gelesen: 1, dann 2
- current = 2 → Lexem „12“

**Token-Reihe:** `1` · `2` · `+` · `3`

**Aktive Markierung:** `+` an Position 3.

**Ruhender Merksatz:** Der Bereich vor dem Cursor bildet das Zahlenlexem.

### Szene 7: Das Plus bleibt liegen

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- richtig: Zahl endet vor „+“
- nächstes Token beginnt bei „+“

**Token-Reihe:** `1` · `2` · `+` · `3`

**Aktive Markierung:** `+` an Position 3.

**Ruhender Merksatz:** Das erste fremde Zeichen gehört zum nächsten Arbeitsschritt.

### Szene 8: Ein einzelner Operator

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- INT „12“ → PLUS „+“ → INT „3“
- Cursor nach der 3: current = 4

**Ruhender Merksatz:** Token bilden ist noch keine Berechnung.

### Szene 9: Das Ende sicher erkennen

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Textlänge: 4
- current = 4 → Ende erreicht

**Code-Ausschnitt:**

```text
boolean isAtEnd() {
    return current >= source.length();
}
```

**Ruhender Merksatz:** Vor dem Lesen prüfen wir die Textgrenze.

### Szene 10: Ein Schutzzeichen ist kein Quelltext

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- intern bei peek: Schutzzeichen „\0“
- in der Tokenliste: EOF

**Ruhender Merksatz:** Schutzzeichen und EOF-Token haben verschiedene Aufgaben.

### Szene 11: Lookahead schaut nach vorn

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- =  → ein Gleichzeichen
- == → zwei zusammengehörige Zeichen
- peek(1): ein Zeichen weiter nachschauen

**Ruhender Merksatz:** Beim Lexer zählt Lookahead einzelne Zeichen.

### Szene 12: Der komplette Ablauf

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- scan → current = 0
- nextToken wiederholt aufrufen
- bei EOF die fertige Liste zurückgeben

**Ruhender Merksatz:** Jeder Aufruf liefert genau das nächste Token.

### Szene 13: Kurze Cursor-Probe

Eine klar abgegrenzte Denkfrage mit ruhigem Bild und sichtbarer Pausenaufforderung. Die Lösung erst in der folgenden Szene zeigen.

**Sichtbare Inhalte:**

- 12+3, current = 2
- peek(); danach advance();
- Neuer Index? Zurückgegebenes Zeichen?

**Ruhender Merksatz:** Verfolge nur die Cursorbewegung.

### Szene 14: So bewegt sich der Cursor

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- peek: „+“, current bleibt 2
- advance: „+“, current wird 3

**Token-Reihe:** `1` · `2` · `+` · `3`

**Aktive Markierung:** `3` an Position 4.

**Ruhender Merksatz:** Nur advance verschiebt hier den Cursor.

### Szene 15: Dein Bild vom Lexer

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Lexer-Cursor → einzelne Zeichen
- Parser-Cursor → vollständige Token

**Ruhender Merksatz:** Zeichen lesen und Token lesen sind zwei unterschiedliche Ebenen.
