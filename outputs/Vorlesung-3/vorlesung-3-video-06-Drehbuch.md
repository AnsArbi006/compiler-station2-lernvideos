# Vorlesung 3, Video 6 von 9: ANTLR-Lexer: längster Treffer vor Priorität

Termin: **23.11.2026** · Dauer: **7:15** · **14 Kapitel**

## Video-Inhalt

Vollständiger gesprochener Erklärungstext in der Reihenfolge des Videos.

### 1. Wenn mehrere Regeln passen · 0:03

Ein Lexer liest die Eingabe von links nach rechts und erkennt Tokens. Manchmal passen an derselben Stelle mehrere Regeln. Zum Beispiel kann das Wort for sowohl ein Schlüsselwort als auch ein gewöhnlicher Name sein. Wir brauchen deshalb eine klare Entscheidung. Die wichtigste Reihenfolge lautet: Zuerst zählt die Länge, erst bei gleicher Länge die Priorität.

**Merksatz:** Längster Treffer kommt vor Regelpriorität.

### 2. Was bedeuten Token und Lexem? · 0:33

Das tatsächlich gelesene Stück Text heißt Lexem. Die dazugehörige Kategorie heißt Token-Typ. Bei einem Namen wie foo zweiundvierzig ist das ganze Wort das Lexem, und ID kann sein Token-Typ sein. Der Parser bekommt später diese kategorisierten Einheiten. Er muss nicht erneut jedes einzelne Zeichen als möglichen Buchstaben oder mögliche Ziffer untersuchen.

**Merksatz:** Textstück und Kategorie gehören zusammen.

### 3. Unsere beiden Beispielregeln · 1:03

Die erste Lexer-Regel erkennt genau das Wort for und nennt es FOR. Die zweite erkennt Namen: zuerst einen kleinen Buchstaben, danach beliebig viele Buchstaben oder Ziffern. Diese zweite Regel heißt ID, kurz für Bezeichner. Beide Regeln beginnen mit großen Buchstaben. Deshalb sind sie Lexer-Regeln und beschreiben Tokens.

**Merksatz:** Jetzt haben wir zwei konkurrierende Erkennungsregeln.

### 4. Der Fall forest · 1:32

Die Eingabe lautet forest. FOR könnte am Anfang die drei Zeichen for erkennen. ID kann aber alle sechs Zeichen als zusammenhängenden Namen erkennen. Der längere Treffer gewinnt. Deshalb entsteht ein einziges ID-Token mit dem Text forest. Der Lexer zerlegt es nicht in ein Schlüsselwort for und einen restlichen Namen est.

**Merksatz:** Ein längerer Namens-Treffer schlägt das kürzere Schlüsselwort.

### 5. Auch Ziffern können zum Namen gehören · 2:00

Bei foo zweiundvierzig erkennt unsere ID-Regel die Buchstaben und die anschließenden Ziffern gemeinsam. Sie dürfen nach dem ersten Buchstaben stehen. Der Lexer hält nicht nach foo an, nur weil die folgenden Zeichen auch zu einer Zahlenregel passen könnten. Er wählt an der aktuellen Startposition den längsten vollständigen Treffer einer passenden Regel.

**Merksatz:** Der Lexer sucht den längsten Treffer an der aktuellen Position.

### 6. Jetzt der genaue Gleichstand · 2:28

Bei der Eingabe for passen beide Regeln auf genau drei Zeichen. Nun kann die Länge nicht mehr entscheiden. Bei solchen gleich langen Treffern gewinnt die zuerst definierte explizite Lexer-Regel. In unserem Beispiel steht FOR vor ID. Deshalb entsteht ein Schlüsselwort-Token. Erst an dieser Stelle ist die Reihenfolge der Regeln ausschlaggebend.

**Merksatz:** Regelreihenfolge entscheidet nur den Gleichstand.

### 7. Was wäre bei vertauschter Reihenfolge? · 2:58

Wenn ID vor FOR steht, gewinnt bei der Eingabe for die ID-Regel. Das Wort wird dann als gewöhnlicher Name erkannt. Bei forest würde sich dagegen nichts ändern: Dort ist ID ohnehin der längere Treffer. Diese beiden Fälle nebeneinander sind hilfreich, weil sie zeigen, wann Priorität wirkt und wann die Länge bereits entschieden hat.

**Merksatz:** Eine andere Reihenfolge ändert Gleichstände, nicht den längsten Treffer.

### 8. Nicht jedes Token braucht einen eigenen Namen · 3:25

In einer kombinierten ANTLR-Grammatik können wir ein Zeichen direkt in einer Parser-Regel schreiben, etwa die Null in einfachen Anführungszeichen. ANTLR erzeugt dafür ein implizites Token. Implizit bedeutet hier: Wir haben keine eigene benannte Lexer-Regel dafür ausgeschrieben. Solche impliziten Literale werden bei gleicher Trefferlänge vor den expliziten Lexer-Regeln berücksichtigt.

**Merksatz:** Auch ein direkt geschriebenes Literal beeinflusst die Tokenisierung.

### 9. Die einzelne Null · 3:55

Bei der einzelnen Null passen das implizite Null-Token und die NUM-Regel jeweils auf ein Zeichen. Es besteht also Gleichstand. Das implizite Token gewinnt. Die Null kommt deshalb nicht als NUM beim Parser an, obwohl sie eine Ziffer ist. Token-Kategorien entstehen durch die Lexer-Regeln und deren Entscheidung, nicht allein durch unsere Alltagssprache.

**Merksatz:** Auch eine Ziffer muss nicht als NUM tokenisiert werden.

### 10. Zwei Ziffern ändern die Entscheidung · 4:25

Jetzt lautet die Eingabe null eins. Das implizite Null-Token könnte nur das erste Zeichen erkennen. NUM erkennt dagegen beide Ziffern gemeinsam. Daher gewinnt NUM. Dass implizite Tokens bei Gleichstand bevorzugt werden, macht sie nicht stärker als einen längeren Treffer. Auch zehn wird vollständig als NUM erkannt. Die Längenregel steht immer zuerst.

**Merksatz:** Implizite Tokens überstimmen keine längeren Treffer.

### 11. Warum der Parser das später nicht repariert · 4:58

Stell dir eine weitere Startmethode vor, die ausschließlich NUM und EOF erwartet. Wenn dieselbe Grammatik ein implizites Null-Token enthält, bekommt sie bei einer einzelnen Null dieses andere Token. Sie kann die Null deshalb beanstanden. Der Parser benennt es nicht nachträglich in NUM um. Bei einem unerwarteten Fehler lohnt sich daher zuerst der Blick auf die Token-Typen.

**Merksatz:** Ein unerwarteter Token-Typ kann einen Parserfehler erklären.

### 12. Zwei kurze Entscheidungen · 5:30

Prüfe die beiden Fälle mit unseren zuerst definierten Regeln FOR und danach ID. Erstens lautet die Eingabe for zwei, also die Buchstaben for mit einer angehängten Ziffer. Zweitens lautet sie nur for. Welche Regel gewinnt jeweils? Beginne jedes Mal mit der Länge. Verwende die Regelreihenfolge nur, wenn beide Treffer gleich lang sind.

**Merksatz:** Zuerst die möglichen Trefferlängen vergleichen.

### 13. Länge und Gleichstand anwenden · 6:04

For zwei wird ein ID-Token. Die Namensregel erkennt vier Zeichen, die Schlüsselwortregel nur drei. Beim alleinstehenden for erkennen beide Regeln drei Zeichen. Dort gewinnt FOR, weil diese explizite Regel zuerst steht. Du kannst also beide Entscheidungen aus denselben zwei Schritten erklären. Du brauchst keine Sonderregel für das angehängte Zeichen.

**Merksatz:** Ein Verfahren erklärt beide Fälle.

### 14. Zwei verschiedene Arten von Vorrang · 6:35

Verwechsle Lexer-Priorität nicht mit Operatorvorrang. Lexer-Priorität entscheidet, welchen Token-Typ ein Textstück bekommt. Operatorvorrang entscheidet später, wie der Parser eine Rechnung gruppiert. Leerzeichen und Kommentare können ebenfalls vom Lexer erkannt und mit skip übersprungen werden. Danach kann der Parser mit einer übersichtlichen Folge relevanter Tokens weiterarbeiten. Im nächsten Video betrachten wir wieder diese Parserstruktur.

**Merksatz:** Tokenauswahl und Rechenklammerung lösen unterschiedliche Aufgaben.

## Video-Aufbau

**Einstieg:** Wenn mehrere Regeln passen. Längster Treffer kommt vor Regelpriorität.

Danach wird jeder neue Begriff am sichtbaren Beispiel eingeführt. Kapitelmarken beziehen sich auf die tatsächlich gerenderte Videodatei.

### 0:03–0:33 · Einstieg: Wenn mehrere Regeln passen

**Ziel dieses Schritts:** Längster Treffer kommt vor Regelpriorität.

**Auf dem Bild:** 1. Welcher Treffer ist am längsten? · 2. Bei Gleichstand: Welche Regel hat Priorität? · Dann wird das gewählte Token ausgegeben

### 0:33–1:03 · Erklärungsschritt: Was bedeuten Token und Lexem?

**Ziel dieses Schritts:** Textstück und Kategorie gehören zusammen.

**Auf dem Bild:** Lexem: foo42 · Token-Typ: ID · Token: Kategorie plus zugehöriger Text

### 1:03–1:32 · Erklärungsschritt: Unsere beiden Beispielregeln

**Ziel dieses Schritts:** Jetzt haben wir zwei konkurrierende Erkennungsregeln.

**Auf dem Bild:** FOR erkennt genau for · ID erkennt Namen wie foo42 · Die folgenden Beispiele verwenden diese Reihenfolge

### 1:32–2:00 · Erklärungsschritt: Der Fall forest

**Ziel dieses Schritts:** Ein längerer Namens-Treffer schlägt das kürzere Schlüsselwort.

**Auf dem Bild:** Eingabe: forest · FOR passt auf for → 3 Zeichen · ID passt auf forest → 6 Zeichen · Gewinner: ID(forest)

### 2:00–2:28 · Erklärungsschritt: Auch Ziffern können zum Namen gehören

**Ziel dieses Schritts:** Der Lexer sucht den längsten Treffer an der aktuellen Position.

**Auf dem Bild:** Eingabe: foo42 · ID passt auf alle 5 Zeichen · Ergebnis: ein Token ID(foo42)

### 2:28–2:58 · Erklärungsschritt: Jetzt der genaue Gleichstand

**Ziel dieses Schritts:** Regelreihenfolge entscheidet nur den Gleichstand.

**Auf dem Bild:** Eingabe: for · FOR: 3 Zeichen · ID: 3 Zeichen · FOR steht zuerst → FOR gewinnt

### 2:58–3:25 · Erklärungsschritt: Was wäre bei vertauschter Reihenfolge?

**Ziel dieses Schritts:** Eine andere Reihenfolge ändert Gleichstände, nicht den längsten Treffer.

**Auf dem Bild:** FOR vor ID: for → FOR · ID vor FOR: for → ID · forest bleibt in beiden Fällen ID

### 3:25–3:55 · Erklärungsschritt: Nicht jedes Token braucht einen eigenen Namen

**Ziel dieses Schritts:** Auch ein direkt geschriebenes Literal beeinflusst die Tokenisierung.

**Auf dem Bild:** Direktes Literal in einer Parser-Regel · ANTLR erzeugt dafür ein implizites Token · Bei gleicher Länge vor expliziten Lexer-Regeln

### 3:55–4:25 · Erklärungsschritt: Die einzelne Null

**Ziel dieses Schritts:** Auch eine Ziffer muss nicht als NUM tokenisiert werden.

**Auf dem Bild:** Eingabe: 0 · Implizites '0': 1 Zeichen · NUM: 1 Zeichen · Gewinner: Token-Typ '0'

### 4:25–4:58 · Erklärungsschritt: Zwei Ziffern ändern die Entscheidung

**Ziel dieses Schritts:** Implizite Tokens überstimmen keine längeren Treffer.

**Auf dem Bild:** 0 → implizites '0' bei Gleichstand · 01 → NUM, weil 2 Zeichen länger sind · 10 → NUM · Länge zuerst, Priorität erst danach

### 4:58–5:30 · Erklärungsschritt: Warum der Parser das später nicht repariert

**Ziel dieses Schritts:** Ein unerwarteter Token-Typ kann einen Parserfehler erklären.

**Auf dem Bild:** Lexer entscheidet den Token-Typ · Parser prüft die Folge dieser Typen · Die Methode onlyNumber erwartet wirklich NUM

### 5:30–6:04 · Denkpause: Zwei kurze Entscheidungen

**Ziel dieses Schritts:** Zuerst die möglichen Trefferlängen vergleichen.

**Auf dem Bild:** Regeln: zuerst FOR, danach ID · Eingabe for2 → ? · Eingabe for → ?

**Denkzeit:** 5 Sekunden. Die anschließende Szene zeigt und erklärt die Lösung.

### 6:04–6:35 · Auflösung: Länge und Gleichstand anwenden

**Ziel dieses Schritts:** Ein Verfahren erklärt beide Fälle.

**Auf dem Bild:** for2: ID mit 4 Zeichen gewinnt · for: Gleichstand mit 3 Zeichen · Bei for entscheidet die Reihenfolge für FOR

### 6:35–7:12 · Abschluss: Zwei verschiedene Arten von Vorrang

**Ziel dieses Schritts:** Tokenauswahl und Rechenklammerung lösen unterschiedliche Aufgaben.

**Auf dem Bild:** Lexer: Welcher Token-Typ ist dieses Textstück? · Parser: Wie gehören die Tokens zusammen? · skip: erkannte Abstände oder Kommentare überspringen

## Individuelle visuelle Umsetzung

**Thema dieses Videos:** ANTLR-Lexer: längster Treffer vor Priorität

Digitale Lerntafel mit warmem Hintergrund `#F5F3EC` und dunkler Schrift `#192C32`. Petrol markiert den aktuellen Verarbeitungsschritt, Orange den aktiven Operanden und Violett Struktur oder Ergebnis. Kurzer Aufbau, danach ein ruhiges Bild zum Verstehen. Der dunkle Untertitelbereich bleibt vom eigentlichen Beispiel getrennt.

Die folgenden Darstellungen sind auf die tatsächlichen Beispiele jeder Szene abgestimmt.

### Szene 1: Wenn mehrere Regeln passen

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- 1. Welcher Treffer ist am längsten?
- 2. Bei Gleichstand: Welche Regel hat Priorität?
- Dann wird das gewählte Token ausgegeben

**Ruhender Merksatz:** Längster Treffer kommt vor Regelpriorität.

### Szene 2: Was bedeuten Token und Lexem?

Eine kleine, gut lesbare Übersicht mit ausgerichteten Einträgen. Werte Schritt für Schritt zeigen; Erläuterungen außerhalb der Daten lassen.

**Sichtbare Inhalte:**

- Lexem: foo42
- Token-Typ: ID
- Token: Kategorie plus zugehöriger Text

**Ruhender Merksatz:** Textstück und Kategorie gehören zusammen.

### Szene 3: Unsere beiden Beispielregeln

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- FOR erkennt genau for
- ID erkennt Namen wie foo42
- Die folgenden Beispiele verwenden diese Reihenfolge

**Code-Ausschnitt:**

```text
FOR : 'for';
ID : [a-z][a-zA-Z0-9]*;
WS : [ \t\r\n]+ -> skip;
```

**Ruhender Merksatz:** Jetzt haben wir zwei konkurrierende Erkennungsregeln.

### Szene 4: Der Fall forest

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Eingabe: forest
- FOR passt auf for → 3 Zeichen
- ID passt auf forest → 6 Zeichen
- Gewinner: ID(forest)

**Ruhender Merksatz:** Ein längerer Namens-Treffer schlägt das kürzere Schlüsselwort.

### Szene 5: Auch Ziffern können zum Namen gehören

Große Rechenzeichen und, wo passend, getrennte Token-Kästchen. Das im Skript ausgewählte Zeichen orange markieren und die Leserichtung eindeutig beibehalten.

**Sichtbare Inhalte:**

- Eingabe: foo42
- ID passt auf alle 5 Zeichen
- Ergebnis: ein Token ID(foo42)

**Token-Reihe:** `foo42`

**Aktive Markierung:** `foo42` an Position 1.

**Ruhender Merksatz:** Der Lexer sucht den längsten Treffer an der aktuellen Position.

### Szene 6: Jetzt der genaue Gleichstand

Eine kleine, gut lesbare Übersicht mit ausgerichteten Einträgen. Werte Schritt für Schritt zeigen; Erläuterungen außerhalb der Daten lassen.

**Sichtbare Inhalte:**

- Eingabe: for
- FOR: 3 Zeichen
- ID: 3 Zeichen
- FOR steht zuerst → FOR gewinnt

**Ruhender Merksatz:** Regelreihenfolge entscheidet nur den Gleichstand.

### Szene 7: Was wäre bei vertauschter Reihenfolge?

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- FOR vor ID: for → FOR
- ID vor FOR: for → ID
- forest bleibt in beiden Fällen ID

**Ruhender Merksatz:** Eine andere Reihenfolge ändert Gleichstände, nicht den längsten Treffer.

### Szene 8: Nicht jedes Token braucht einen eigenen Namen

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Direktes Literal in einer Parser-Regel
- ANTLR erzeugt dafür ein implizites Token
- Bei gleicher Länge vor expliziten Lexer-Regeln

**Code-Ausschnitt:**

```text
start : ('0' | NUM) EOF;
NUM : [0-9]+;
WS : [ \t\r\n]+ -> skip;
```

**Ruhender Merksatz:** Auch ein direkt geschriebenes Literal beeinflusst die Tokenisierung.

### Szene 9: Die einzelne Null

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Eingabe: 0
- Implizites '0': 1 Zeichen
- NUM: 1 Zeichen
- Gewinner: Token-Typ '0'

**Ruhender Merksatz:** Auch eine Ziffer muss nicht als NUM tokenisiert werden.

### Szene 10: Zwei Ziffern ändern die Entscheidung

Eine kleine, gut lesbare Übersicht mit ausgerichteten Einträgen. Werte Schritt für Schritt zeigen; Erläuterungen außerhalb der Daten lassen.

**Sichtbare Inhalte:**

- 0 → implizites '0' bei Gleichstand
- 01 → NUM, weil 2 Zeichen länger sind
- 10 → NUM
- Länge zuerst, Priorität erst danach

**Ruhender Merksatz:** Implizite Tokens überstimmen keine längeren Treffer.

### Szene 11: Warum der Parser das später nicht repariert

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Lexer entscheidet den Token-Typ
- Parser prüft die Folge dieser Typen
- Die Methode onlyNumber erwartet wirklich NUM

**Code-Ausschnitt:**

```text
start : ('0' | NUM) EOF;
onlyNumber : NUM EOF;
NUM : [0-9]+;
// onlyNumber auf Eingabe 0: falscher Token-Typ
```

**Ruhender Merksatz:** Ein unerwarteter Token-Typ kann einen Parserfehler erklären.

### Szene 12: Zwei kurze Entscheidungen

Eine klar abgegrenzte Denkfrage mit ruhigem Bild und sichtbarer Pausenaufforderung. Die Lösung erst in der folgenden Szene zeigen.

**Sichtbare Inhalte:**

- Regeln: zuerst FOR, danach ID
- Eingabe for2 → ?
- Eingabe for → ?

**Ruhender Merksatz:** Zuerst die möglichen Trefferlängen vergleichen.

### Szene 13: Länge und Gleichstand anwenden

Eine kleine, gut lesbare Übersicht mit ausgerichteten Einträgen. Werte Schritt für Schritt zeigen; Erläuterungen außerhalb der Daten lassen.

**Sichtbare Inhalte:**

- for2: ID mit 4 Zeichen gewinnt
- for: Gleichstand mit 3 Zeichen
- Bei for entscheidet die Reihenfolge für FOR

**Ruhender Merksatz:** Ein Verfahren erklärt beide Fälle.

### Szene 14: Zwei verschiedene Arten von Vorrang

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Lexer: Welcher Token-Typ ist dieses Textstück?
- Parser: Wie gehören die Tokens zusammen?
- skip: erkannte Abstände oder Kommentare überspringen

**Ruhender Merksatz:** Tokenauswahl und Rechenklammerung lösen unterschiedliche Aufgaben.
