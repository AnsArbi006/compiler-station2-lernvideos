# Vorlesung 2, Video 1 von 8: Token, Lexem und Pattern

Termin: **16.11.2026** · Dauer: **6:54** · **15 Kapitel**

## Video-Inhalt

Vollständiger gesprochener Erklärungstext in der Reihenfolge des Videos.

### 1. Wie wird Text lesbar? · 0:03

Stell dir vor, du gibst Klammer auf, Plus, eins, zweihundertzweiundzwanzig, Klammer zu ein. Für dich ist das schon eine Rechnung. Für das Programm ist es zunächst nur eine Reihe einzelner Zeichen. Wir bauen jetzt den ersten Helfer, der darin sinnvolle kleine Einheiten erkennt. Dieser Helfer heißt Lexer.

**Merksatz:** Der Lexer zerlegt Quelltext.

### 2. Ein Zeichen ist noch kein Token · 0:30

Schau besonders auf die zweihundertzweiundzwanzig. Sie besteht aus drei Zeichen: zwei, zwei und zwei. Trotzdem soll sie später eine einzige Zahl sein. Der Lexer fasst diese drei Zeichen deshalb zusammen. Ein solches erkanntes Stück nennen wir Token. Ein Token kann also aus einem oder mehreren Zeichen bestehen.

**Merksatz:** Mehrere Zeichen können ein Token bilden.

### 3. Drei Begriffe, ein Beispiel · 0:58

Wir trennen jetzt drei Dinge. Die Regel sagt, wie eine Zahl aussehen darf. Der tatsächlich gelesene Text ist hier zweihundertzweiundzwanzig. Die Kategorie sagt: Das ist eine ganze Zahl. Die Fachwörter dafür heißen Pattern, Lexem und Tokenart. Wir gehen jedes davon gleich einzeln durch.

**Merksatz:** Regel, Fundstück und Kategorie sind verschieden.

### 4. Pattern: die Erkennungsregel · 1:26

Ein Pattern ist ein Muster. Unser Zahlenmuster erlaubt die Ziffern null bis neun. Das Pluszeichen hinter der eckigen Klammer bedeutet hier: eine oder mehrere dieser Ziffern. Es ist an dieser Stelle keine Rechenaddition. Dadurch passen sieben, zweiundvierzig und zweihundertzweiundzwanzig zum gleichen Muster.

**Merksatz:** Das Pattern beschreibt erlaubte Formen.

### 5. Lexem: das konkrete Fundstück · 1:53

Das Lexem ist der genaue Text, den der Lexer gerade gefunden hat. Bei zweiundvierzig sind das die beiden Schriftzeichen vier und zwei. Noch reden wir über Text, nicht über eine bereits ausgeführte Rechnung. Der Unterschied wird später wichtig, wenn wir den Zahlentext in einen Java-Zahlenwert umwandeln.

**Merksatz:** Das Lexem bewahrt den konkreten Text.

### 6. Tokenart: das Etikett · 2:18

Die Tokenart ist ein Etikett für die Kategorie. Unser Etikett für ganze Zahlen heißt I N T, kurz für Integer. Sieben und zweihundertzweiundzwanzig erhalten beide dieses Etikett. Ihre Lexeme unterscheiden sie. Ein Pluszeichen bekommt dagegen die Tokenart Plus, eine öffnende Klammer die Tokenart LParen.

**Merksatz:** Gleiche Kategorie, unterschiedliche Lexeme.

### 7. Die gesamte Eingabe zerlegen · 2:46

Jetzt zerlegen wir unser Beispiel von links nach rechts. Erst kommt die öffnende Klammer, dann das Pluszeichen, dann die eins und danach die ganze zweihundertzweiundzwanzig. Zum Schluss folgt die schließende Klammer. Die Leerzeichen helfen uns beim Lesen, ergeben in unserer kleinen Sprache aber keine eigenen Token.

**Merksatz:** Die Zahl 222 bleibt ein zusammenhängendes Token.

### 8. Ein Schild für das Ende · 3:11

Nach der letzten Klammer fügt der Lexer noch ein künstliches Token hinzu: E O F. Das bedeutet Ende der Eingabe. Dieses Schild steht nicht als Wort im eingetippten Programm. Es wird vom Lexer erzeugt, damit der Parser später ausdrücklich prüfen kann, ob wirklich alles verarbeitet wurde.

**Merksatz:** EOF markiert das Ende der Eingabe.

### 9. So speichern wir ein Token · 3:35

In Java können wir ein Token als kleines Datenpaket speichern. Unser Record enthält zwei Felder. Kind speichert die Tokenart, Lexeme den gefundenen Text. Für die Zahl zweihundertzweiundzwanzig steht im ersten Feld I N T und im zweiten Feld der Text zweihundertzweiundzwanzig. Das Paket rechnet selbst noch nichts aus.

**Merksatz:** Ein Token bündelt Art und Lexem.

### 10. Minus ist ein eigenes Token · 4:03

In dieser Sprache besteht das Zahlenmuster nur aus Ziffern. Ein Minuszeichen gehört deshalb nicht zum Zahlentoken. Bei Klammer auf, Minus, null, fünf, Klammer zu erkennt der Lexer ein eigenes Minus-Token und zwei Zahlentoken. Dass die Rechnung minus fünf ergibt, entscheidet erst die spätere Auswertung.

**Merksatz:** Negatives Ergebnis und Zahlentoken sind verschieden.

### 11. Bekannte Zeichen reichen nicht · 4:29

Nehmen wir Klammer auf, Plus, eins, Klammer zu. Jedes einzelne Zeichen ist dem Lexer bekannt. Er kann passende Token liefern. Trotzdem fehlt ein zweiter Operand, also ein zweiter Ausdruck für die Addition. Diesen Aufbaufehler erkennt der Parser. Der Lexer prüft die Bausteine, der Parser ihre Anordnung.

**Merksatz:** Lexikalisch erkennbar heißt noch nicht gültig.

### 12. Wo endet eine Zahl? · 4:58

Betrachte jetzt den Text zwölf a. Der Lexer liest zuerst die Ziffer eins, dann die Ziffer zwei. Beim Buchstaben a endet das Zahlenmuster. Damit hat er zunächst das Zahlentoken zwölf gefunden. Erst danach stößt er auf das unbekannte a. Er behandelt also nicht automatisch den ganzen Text zwölf a als eine Zahl.

**Merksatz:** Das Zahlenlexem endet vor dem ersten Nicht-Ziffernzeichen.

### 13. Deine kleine Pause · 5:27

Wir haben Regel, Fundstück und Kategorie auseinandergezogen. Jetzt darfst du es einmal selbst zuordnen. Im Quelltext steht dreiundvierzig. Was davon ist das Lexem, was ist die Tokenart, und was ist das Pattern? Pausiere kurz. Die drei passenden Antworten stehen direkt auf der nächsten Tafel.

**Merksatz:** Ordne die drei Begriffe zu.

### 14. Die Auflösung · 6:00

Das Lexem ist der konkrete Text dreiundvierzig. Die Tokenart ist I N T. Das Pattern ist unsere Regel: eine oder mehrere Ziffern von null bis neun. Die Zahl dreiundvierzig ist also ein Fundstück, das zum Muster passt und deshalb das passende Kategorieetikett bekommt.

**Merksatz:** Das Muster erkennt das Lexem und bestimmt seine Art.

### 15. Was du jetzt mitnimmst · 6:24

Du musst noch keinen Lexer auswendig programmieren können. Entscheidend ist dieses Bild: Links kommt Text hinein, rechts liegen beschriftete kleine Bausteine. Der Lexer überspringt hier Leerraum und Kommentare und hängt ein Endsignal an. Als Nächstes schauen wir langsam darauf, wie ein Zeiger über die einzelnen Zeichen läuft.

**Merksatz:** Der Lexer liefert die Bausteine für den Parser.

## Video-Aufbau

**Einstieg:** Wie wird Text lesbar?. Der Lexer zerlegt Quelltext.

Danach wird jeder neue Begriff am sichtbaren Beispiel eingeführt. Kapitelmarken beziehen sich auf die tatsächlich gerenderte Videodatei.

### 0:03–0:30 · Einstieg: Wie wird Text lesbar?

**Ziel dieses Schritts:** Der Lexer zerlegt Quelltext.

**Auf dem Bild:** Quelltext: (+ 1 222) · einzelne Zeichen → erkennbare Einheiten

### 0:30–0:58 · Erklärungsschritt: Ein Zeichen ist noch kein Token

**Ziel dieses Schritts:** Mehrere Zeichen können ein Token bilden.

**Auf dem Bild:** Zeichen: 2 | 2 | 2 · ein Token: INT mit Text „222“

### 0:58–1:26 · Erklärungsschritt: Drei Begriffe, ein Beispiel

**Ziel dieses Schritts:** Regel, Fundstück und Kategorie sind verschieden.

**Auf dem Bild:** Pattern = Erkennungsregel · Lexem = tatsächlich gelesener Text · Tokenart = Kategorie des erkannten Stücks

### 1:26–1:53 · Erklärungsschritt: Pattern: die Erkennungsregel

**Ziel dieses Schritts:** Das Pattern beschreibt erlaubte Formen.

**Auf dem Bild:** [0-9]+ · [0-9] → eine Ziffer · + im Muster → mindestens eine Wiederholung

### 1:53–2:18 · Erklärungsschritt: Lexem: das konkrete Fundstück

**Ziel dieses Schritts:** Das Lexem bewahrt den konkreten Text.

**Auf dem Bild:** Quelltext: 42 · Lexem: „42“ · späterer Zahlenwert: 42

### 2:18–2:46 · Erklärungsschritt: Tokenart: das Etikett

**Ziel dieses Schritts:** Gleiche Kategorie, unterschiedliche Lexeme.

**Auf dem Bild:** INT | „7“ · INT | „222“ · PLUS | „+“ · LPAREN | „(“

### 2:46–3:11 · Erklärungsschritt: Die gesamte Eingabe zerlegen

**Ziel dieses Schritts:** Die Zahl 222 bleibt ein zusammenhängendes Token.

**Auf dem Bild:** (+ 1 222) · LPAREN → PLUS → INT → INT → RPAREN

### 3:11–3:35 · Erklärungsschritt: Ein Schild für das Ende

**Ziel dieses Schritts:** EOF markiert das Ende der Eingabe.

**Auf dem Bild:** echte Eingabe: (+ 1 222) · künstliches Endsignal: EOF

### 3:35–4:03 · Erklärungsschritt: So speichern wir ein Token

**Ziel dieses Schritts:** Ein Token bündelt Art und Lexem.

**Auf dem Bild:** kind → Kategorie · lexeme → ursprünglicher Text

### 4:03–4:29 · Erklärungsschritt: Minus ist ein eigenes Token

**Ziel dieses Schritts:** Negatives Ergebnis und Zahlentoken sind verschieden.

**Auf dem Bild:** (- 0 5) · MINUS | INT „0“ | INT „5“ · Ergebnis später: -5

### 4:29–4:58 · Erklärungsschritt: Bekannte Zeichen reichen nicht

**Ziel dieses Schritts:** Lexikalisch erkennbar heißt noch nicht gültig.

**Auf dem Bild:** Lexer: (, +, 1, ) sind bekannte Bausteine · Parser: zweiter Operand fehlt

### 4:58–5:27 · Erklärungsschritt: Wo endet eine Zahl?

**Ziel dieses Schritts:** Das Zahlenlexem endet vor dem ersten Nicht-Ziffernzeichen.

**Auf dem Bild:** 12a → INT „12“ · danach: unbekanntes Zeichen „a“

### 5:27–6:00 · Denkpause: Deine kleine Pause

**Ziel dieses Schritts:** Ordne die drei Begriffe zu.

**Auf dem Bild:** Quelltext: 43 · Was ist Lexem, Tokenart und Pattern?

**Denkzeit:** 5 Sekunden. Die anschließende Szene zeigt und erklärt die Lösung.

### 6:00–6:24 · Auflösung: Die Auflösung

**Ziel dieses Schritts:** Das Muster erkennt das Lexem und bestimmt seine Art.

**Auf dem Bild:** Lexem: „43“ · Tokenart: INT · Pattern: [0-9]+

### 6:24–6:51 · Abschluss: Was du jetzt mitnimmst

**Ziel dieses Schritts:** Der Lexer liefert die Bausteine für den Parser.

**Auf dem Bild:** Quelltext → Lexer → Tokenliste · nächster Schritt: Zeichen für Zeichen lesen

## Individuelle visuelle Umsetzung

**Thema dieses Videos:** Token, Lexem und Pattern

Digitale Lerntafel mit warmem Hintergrund `#F5F3EC` und dunkler Schrift `#192C32`. Petrol markiert den aktuellen Verarbeitungsschritt, Orange den aktiven Operanden und Violett Struktur oder Ergebnis. Kurzer Aufbau, danach ein ruhiges Bild zum Verstehen. Der dunkle Untertitelbereich bleibt vom eigentlichen Beispiel getrennt.

Die folgenden Darstellungen sind auf die tatsächlichen Beispiele jeder Szene abgestimmt.

### Szene 1: Wie wird Text lesbar?

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Quelltext: (+ 1 222)
- einzelne Zeichen → erkennbare Einheiten

**Ruhender Merksatz:** Der Lexer zerlegt Quelltext.

### Szene 2: Ein Zeichen ist noch kein Token

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Zeichen: 2 | 2 | 2
- ein Token: INT mit Text „222“

**Ruhender Merksatz:** Mehrere Zeichen können ein Token bilden.

### Szene 3: Drei Begriffe, ein Beispiel

Eine kleine, gut lesbare Übersicht mit ausgerichteten Einträgen. Werte Schritt für Schritt zeigen; Erläuterungen außerhalb der Daten lassen.

**Sichtbare Inhalte:**

- Pattern = Erkennungsregel
- Lexem = tatsächlich gelesener Text
- Tokenart = Kategorie des erkannten Stücks

**Ruhender Merksatz:** Regel, Fundstück und Kategorie sind verschieden.

### Szene 4: Pattern: die Erkennungsregel

Große Rechenzeichen und, wo passend, getrennte Token-Kästchen. Das im Skript ausgewählte Zeichen orange markieren und die Leserichtung eindeutig beibehalten.

**Sichtbare Inhalte:**

- [0-9]+
- [0-9] → eine Ziffer
- + im Muster → mindestens eine Wiederholung

**Ruhender Merksatz:** Das Pattern beschreibt erlaubte Formen.

### Szene 5: Lexem: das konkrete Fundstück

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Quelltext: 42
- Lexem: „42“
- späterer Zahlenwert: 42

**Ruhender Merksatz:** Das Lexem bewahrt den konkreten Text.

### Szene 6: Tokenart: das Etikett

Eine kleine, gut lesbare Übersicht mit ausgerichteten Einträgen. Werte Schritt für Schritt zeigen; Erläuterungen außerhalb der Daten lassen.

**Sichtbare Inhalte:**

- INT | „7“
- INT | „222“
- PLUS | „+“
- LPAREN | „(“

**Ruhender Merksatz:** Gleiche Kategorie, unterschiedliche Lexeme.

### Szene 7: Die gesamte Eingabe zerlegen

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- (+ 1 222)
- LPAREN → PLUS → INT → INT → RPAREN

**Token-Reihe:** `(` · `+` · `1` · `222` · `)`

**Aktive Markierung:** `222` an Position 4.

**Ruhender Merksatz:** Die Zahl 222 bleibt ein zusammenhängendes Token.

### Szene 8: Ein Schild für das Ende

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- echte Eingabe: (+ 1 222)
- künstliches Endsignal: EOF

**Token-Reihe:** `(` · `+` · `1` · `222` · `)` · `EOF`

**Aktive Markierung:** `EOF` an Position 6.

**Ruhender Merksatz:** EOF markiert das Ende der Eingabe.

### Szene 9: So speichern wir ein Token

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- kind → Kategorie
- lexeme → ursprünglicher Text

**Code-Ausschnitt:**

```text
record Token(TokenKind kind, String lexeme) {}
new Token(INT, "222")
```

**Ruhender Merksatz:** Ein Token bündelt Art und Lexem.

### Szene 10: Minus ist ein eigenes Token

Große Rechenzeichen und, wo passend, getrennte Token-Kästchen. Das im Skript ausgewählte Zeichen orange markieren und die Leserichtung eindeutig beibehalten.

**Sichtbare Inhalte:**

- (- 0 5)
- MINUS | INT „0“ | INT „5“
- Ergebnis später: -5

**Ruhender Merksatz:** Negatives Ergebnis und Zahlentoken sind verschieden.

### Szene 11: Bekannte Zeichen reichen nicht

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Lexer: (, +, 1, ) sind bekannte Bausteine
- Parser: zweiter Operand fehlt

**Ruhender Merksatz:** Lexikalisch erkennbar heißt noch nicht gültig.

### Szene 12: Wo endet eine Zahl?

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- 12a → INT „12“
- danach: unbekanntes Zeichen „a“

**Ruhender Merksatz:** Das Zahlenlexem endet vor dem ersten Nicht-Ziffernzeichen.

### Szene 13: Deine kleine Pause

Eine klar abgegrenzte Denkfrage mit ruhigem Bild und sichtbarer Pausenaufforderung. Die Lösung erst in der folgenden Szene zeigen.

**Sichtbare Inhalte:**

- Quelltext: 43
- Was ist Lexem, Tokenart und Pattern?

**Ruhender Merksatz:** Ordne die drei Begriffe zu.

### Szene 14: Die Auflösung

Eine kleine, gut lesbare Übersicht mit ausgerichteten Einträgen. Werte Schritt für Schritt zeigen; Erläuterungen außerhalb der Daten lassen.

**Sichtbare Inhalte:**

- Lexem: „43“
- Tokenart: INT
- Pattern: [0-9]+

**Ruhender Merksatz:** Das Muster erkennt das Lexem und bestimmt seine Art.

### Szene 15: Was du jetzt mitnimmst

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Quelltext → Lexer → Tokenliste
- nächster Schritt: Zeichen für Zeichen lesen

**Ruhender Merksatz:** Der Lexer liefert die Bausteine für den Parser.
