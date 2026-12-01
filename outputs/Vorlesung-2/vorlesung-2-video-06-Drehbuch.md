# Vorlesung 2, Video 6 von 8: Linksrekursion erkennen und beseitigen

Termin: **16.11.2026** · Dauer: **7:28** · **15 Kapitel**

## Video-Inhalt

Vollständiger gesprochener Erklärungstext in der Reihenfolge des Videos.

### 1. Eine Regel ruft sofort sich selbst · 0:03

Jetzt betrachten wir einen typischen Stolperstein beim handgeschriebenen Parser. Eine Regel für einen Ausdruck könnte sagen: Ein Ausdruck ist ein Ausdruck plus eine Zahl oder einfach eine Zahl. Das klingt zunächst vernünftig. Beim direkten Übersetzen in Methoden entsteht aber ein Problem, wenn der erste Methodenaufruf sofort wieder dieselbe Regel startet.

**Merksatz:** Ein sofortiger Selbstaufruf kann den Parser festhalten.

### 2. Was Linksrekursion bedeutet · 0:31

Linksrekursion heißt: Eine Regel kann am linken Anfang ihrer Ableitung wieder bei sich selbst landen. Links meint hier den Anfang der rechten Regelseite. In unserem Beispiel steht expr dort gleich als Erstes. Es geht nicht darum, ob die spätere Rechenoperation links oder rechts im Bild steht.

**Merksatz:** Linksrekursion beschreibt eine Eigenschaft der Grammatik.

### 3. So entsteht die endlose Aufrufkette · 0:56

Stell dir die Eingabe eins plus zwei vor. ParseExpr möchte zunächst das erste expr der Regel lesen und ruft deshalb parseExpr auf. Dieser neue Aufruf tut dasselbe. Der Cursor steht währenddessen immer noch vor der eins. Es wurde kein Token verbraucht. Die Liste wartender Aufrufe wächst, ohne dass wir der Lösung näherkommen.

**Merksatz:** Die Methodenaufrufe wachsen, der Token-Cursor bleibt stehen.

### 4. Warum das irgendwann abstürzt · 1:26

Für jeden noch nicht beendeten Methodenaufruf muss Java Informationen aufbewahren. Diesen Bereich nennen wir Aufrufstapel oder Call Stack. Wenn sich die Aufrufe endlos stapeln, ist der verfügbare Platz irgendwann verbraucht. Dann kann ein StackOverflowError auftreten. Die Ursache liegt hier im Regelaufbau, nicht darin, dass die Eingabe zu viele Zahlen enthält.

**Merksatz:** Die direkte Umsetzung der Linksrekursion kommt nicht voran.

### 5. Rekursion allein ist erlaubt · 1:57

Nicht jede rekursive Regel ist problematisch. Bei einer geklammerten Rechnung liest der Parser erst die öffnende Klammer und ruft dann die Ausdrucksmethode erneut auf. Der Cursor ist vorher also weitergewandert. Später gibt es eine passende Schlussklammer. Diese Art von Rekursion brauchen wir gerade, um geschachtelte Ausdrücke natürlich abzubilden.

**Merksatz:** Entscheidend ist der Fortschritt vor dem erneuten Aufruf.

### 6. Erst eine Zahl, dann Wiederholungen · 2:26

Für unsere einfache Additionsregel können wir die Linksrekursion entfernen. Wir verlangen zuerst eine Zahl. Danach darf beliebig oft ein Plus mit einer weiteren Zahl folgen. Auf dem Bildschirm kennzeichnet der Stern diese Wiederholung: nullmal, einmal oder mehrfach. So lesen wir immer erst ein echtes Token, bevor wir die nächste Runde beginnen.

**Merksatz:** Die Wiederholung ersetzt den sofortigen Selbstaufruf.

### 7. Eine Schleife passt zur neuen Regel · 2:55

Unsere Hilfsmethode parseInt baut aus einem Zahlentoken einen Zahlenknoten. Danach schaut eine Schleife, ob ein Plus folgt. Wenn ja, verbraucht sie das Plus und liest die nächste Zahl. Wenn kein Plus folgt, endet sie. Jede erfolgreiche Runde verbraucht neue Token. Deshalb bleibt der Cursor nicht an der gleichen Stelle hängen.

**Merksatz:** Eine Wiederholungsregel wird zu einer Schleife.

### 8. Die Schleife baut auch den Baum · 3:24

Die Variable result enthält nicht bloß eine Zahl, sondern den bisher gebauten Ausdrucksbaum. Nach dem ersten Zahlentoken ist das nur ein Zahlenblatt. Bei jedem Plus setzen wir den bisherigen Baum als linkes Kind und die neue Zahl als rechtes Kind unter einen frischen Add-Knoten. So wächst der Baum nach links verschachtelt.

**Merksatz:** Die Baumrichtung entsteht durch die Zuweisung an result.

### 9. Wiederholung legt die Baumform nicht allein fest · 3:51

Die neue Grammatik beschreibt zunächst eine Folge von Zahlen und Operatoren. Dass daraus ein links verschachtelter binärer Baum entsteht, legen wir durch unsere Konstruktion fest. Binär bedeutet: Ein Operationsknoten hat zwei Kinder. Bei Minus ist diese Entscheidung besonders wichtig, weil links und rechts geschachtelte Rechnungen verschiedene Ergebnisse haben können.

**Merksatz:** Eine Tokenfolge braucht eine ausdrücklich gewählte Baumstruktur.

### 10. Das allgemeine Umformungsmuster · 4:20

Es gibt auch ein allgemeines Muster. Nennen wir die Regel A. Eine Alternative beginnt mit A und hängt danach einen Rest alpha an. Die andere beginnt mit beta. Wenn beta nicht selbst linksrekursiv beginnt, können wir zuerst beta lesen und danach einen Hilfsrest wiederholen. Alpha und beta stehen hier für Regelstücke, nicht für bestimmte Buchstaben der Eingabe. Dabei darf alpha nicht leer sein.

**Merksatz:** Das Schema trennt den Einstieg von den Wiederholungen.

### 11. Was das leere Zeichen bedeutet · 4:54

Das kleine griechische Epsilon am Ende bedeutet: Hier kommt nichts mehr. Es ist kein Zeichen, das der Benutzer eintippen muss. Die Rest-Regel kann also noch einmal alpha lesen und weitermachen oder leer enden. Bei unserer Addition ist beta eine Zahl, und alpha besteht aus Plus gefolgt von einer weiteren Zahl.

**Merksatz:** Epsilon beschreibt einen leeren Regelteil.

### 12. Zwei verschiedene Reparaturen · 5:20

Wir haben nun zwei unterschiedliche Umbauten gesehen. Linksfaktorisierung zieht einen gemeinsamen Anfang vor eine Entscheidung, etwa die gemeinsame öffnende Klammer. Das Beseitigen von Linksrekursion verhindert dagegen den unmittelbaren Selbstaufruf ohne Fortschritt. Die Namen klingen ähnlich, lösen aber verschiedene Probleme. Eine Grammatik kann sogar beide Umbauten benötigen.

**Merksatz:** Ähnliche Namen bedeuten unterschiedliche Aufgaben.

### 13. Welche Rechnung baut die Schleife? · 5:51

Unsere Schleife merkt sich zuerst die sieben. Dann baut sie einen Sub-Knoten mit dem bisherigen Baum links und der zwei rechts. Anschließend folgt noch minus eins. Welches Ergebnis beschreibt der fertige Baum? Denk zuerst an die Konstruktion und rechne dann Schritt für Schritt. Die Auflösung folgt direkt nach der Pause.

**Merksatz:** Verfolge, wo der bisherige Baum jeweils eingesetzt wird.

### 14. Die Auflösung ergibt vier · 6:24

Nach dem ersten Minus beschreibt result die Rechnung sieben minus zwei. Der neue Knoten nimmt genau diesen Baum als linkes Kind und die eins als rechtes Kind. Damit rechnen wir fünf minus eins und erhalten vier. Für sechs müsste die eins stattdessen innerhalb der rechten Teilrechnung stehen. Das baut unsere Schleife ausdrücklich nicht.

**Merksatz:** Der Akkumulator erzeugt die Linksfaltung.

### 15. Nicht mit Mehrdeutigkeit verwechseln · 6:52

Eine Grammatik ist mehrdeutig, wenn dieselbe Eingabe mehrere mögliche Ableitungsbäume besitzt. Linksrekursion ist dagegen die gerade untersuchte Form eines Regelanfangs. Diese Eigenschaften sind verschieden. Zum Beispiel kann eine Regel mit Ausdruck plus Ausdruck zusätzlich eine unklare Klammerung erlauben. Unser heutiges Werkzeug entfernt Linksrekursion; weitere Entscheidungen können trotzdem notwendig bleiben.

**Merksatz:** Prüfe Regelstruktur und Bedeutung getrennt.

## Video-Aufbau

**Einstieg:** Eine Regel ruft sofort sich selbst. Ein sofortiger Selbstaufruf kann den Parser festhalten.

Danach wird jeder neue Begriff am sichtbaren Beispiel eingeführt. Kapitelmarken beziehen sich auf die tatsächlich gerenderte Videodatei.

### 0:03–0:31 · Einstieg: Eine Regel ruft sofort sich selbst

**Ziel dieses Schritts:** Ein sofortiger Selbstaufruf kann den Parser festhalten.

**Auf dem Bild:** expr beginnt in einer Alternative wieder mit expr · vor dem erneuten Aufruf wurde nichts gelesen

### 0:31–0:56 · Erklärungsschritt: Was Linksrekursion bedeutet

**Ziel dieses Schritts:** Linksrekursion beschreibt eine Eigenschaft der Grammatik.

**Auf dem Bild:** expr → expr + INT · der erste Teil rechts ist wieder expr

### 0:56–1:26 · Erklärungsschritt: So entsteht die endlose Aufrufkette

**Ziel dieses Schritts:** Die Methodenaufrufe wachsen, der Token-Cursor bleibt stehen.

**Auf dem Bild:** parseExpr → parseExpr → parseExpr → … · Cursor bleibt auf INT „1“

### 1:26–1:57 · Erklärungsschritt: Warum das irgendwann abstürzt

**Ziel dieses Schritts:** Die direkte Umsetzung der Linksrekursion kommt nicht voran.

**Auf dem Bild:** Aufruf 1 wartet auf Aufruf 2 · Aufruf 2 wartet auf Aufruf 3 · kein Aufruf verbraucht ein Token

### 1:57–2:26 · Erklärungsschritt: Rekursion allein ist erlaubt

**Ziel dieses Schritts:** Entscheidend ist der Fortschritt vor dem erneuten Aufruf.

**Auf dem Bild:** problematisch: expr → expr + INT · mit Fortschritt: atom → ( expr )

### 2:26–2:55 · Erklärungsschritt: Erst eine Zahl, dann Wiederholungen

**Ziel dieses Schritts:** Die Wiederholung ersetzt den sofortigen Selbstaufruf.

**Auf dem Bild:** Start: genau ein INT · danach: beliebig oft PLUS und INT

### 2:55–3:24 · Erklärungsschritt: Eine Schleife passt zur neuen Regel

**Ziel dieses Schritts:** Eine Wiederholungsregel wird zu einer Schleife.

**Auf dem Bild:** erst parseInt() · danach pro Runde: PLUS und weitere Zahl

### 3:24–3:51 · Erklärungsschritt: Die Schleife baut auch den Baum

**Ziel dieses Schritts:** Die Baumrichtung entsteht durch die Zuweisung an result.

**Auf dem Bild:** bisheriger Baum links · neuer Operand rechts

### 3:51–4:20 · Erklärungsschritt: Wiederholung legt die Baumform nicht allein fest

**Ziel dieses Schritts:** Eine Tokenfolge braucht eine ausdrücklich gewählte Baumstruktur.

**Auf dem Bild:** Tokenfolge: 7 - 2 - 1 · links gebaut: (7 - 2) - 1 · rechts gebaut: 7 - (2 - 1)

### 4:20–4:54 · Erklärungsschritt: Das allgemeine Umformungsmuster

**Ziel dieses Schritts:** Das Schema trennt den Einstieg von den Wiederholungen.

**Auf dem Bild:** A ist ein Regelname · α und β stehen für Regelstücke

### 4:54–5:20 · Erklärungsschritt: Was das leere Zeichen bedeutet

**Ziel dieses Schritts:** Epsilon beschreibt einen leeren Regelteil.

**Auf dem Bild:** β = INT · α = PLUS INT · ε = nichts mehr lesen

### 5:20–5:51 · Erklärungsschritt: Zwei verschiedene Reparaturen

**Ziel dieses Schritts:** Ähnliche Namen bedeuten unterschiedliche Aufgaben.

**Auf dem Bild:** Linksfaktorisierung: gemeinsamen Anfang ausklammern · Linksrekursion beseitigen: Selbstaufruf am Anfang entfernen

### 5:51–6:24 · Denkpause: Welche Rechnung baut die Schleife?

**Ziel dieses Schritts:** Verfolge, wo der bisherige Baum jeweils eingesetzt wird.

**Auf dem Bild:** 7 - 2 - 1 · result = Sub(result, neuerOperand) · Ergebnis: 4 oder 6?

**Denkzeit:** 5 Sekunden. Die anschließende Szene zeigt und erklärt die Lösung.

### 6:24–6:52 · Auflösung: Die Auflösung ergibt vier

**Ziel dieses Schritts:** Der Akkumulator erzeugt die Linksfaltung.

**Auf dem Bild:** (7 - 2) - 1 = 4 · linkes Kind ist der vollständige bisherige Baum

### 6:52–7:25 · Abschluss: Nicht mit Mehrdeutigkeit verwechseln

**Ziel dieses Schritts:** Prüfe Regelstruktur und Bedeutung getrennt.

**Auf dem Bild:** Linksrekursion: Problem beim direkten Methodenaufruf · Mehrdeutigkeit: mehrere mögliche Ableitungsbäume

## Individuelle visuelle Umsetzung

**Thema dieses Videos:** Linksrekursion erkennen und beseitigen

Digitale Lerntafel mit warmem Hintergrund `#F5F3EC` und dunkler Schrift `#192C32`. Petrol markiert den aktuellen Verarbeitungsschritt, Orange den aktiven Operanden und Violett Struktur oder Ergebnis. Kurzer Aufbau, danach ein ruhiges Bild zum Verstehen. Der dunkle Untertitelbereich bleibt vom eigentlichen Beispiel getrennt.

Die folgenden Darstellungen sind auf die tatsächlichen Beispiele jeder Szene abgestimmt.

### Szene 1: Eine Regel ruft sofort sich selbst

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- expr beginnt in einer Alternative wieder mit expr
- vor dem erneuten Aufruf wurde nichts gelesen

**Code-Ausschnitt:**

```text
expr ::= expr '+' INT | INT
```

**Ruhender Merksatz:** Ein sofortiger Selbstaufruf kann den Parser festhalten.

### Szene 2: Was Linksrekursion bedeutet

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- expr → expr + INT
- der erste Teil rechts ist wieder expr

**Ruhender Merksatz:** Linksrekursion beschreibt eine Eigenschaft der Grammatik.

### Szene 3: So entsteht die endlose Aufrufkette

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- parseExpr → parseExpr → parseExpr → …
- Cursor bleibt auf INT „1“

**Token-Reihe:** `1` · `+` · `2` · `EOF`

**Aktive Markierung:** `1` an Position 1.

**Ruhender Merksatz:** Die Methodenaufrufe wachsen, der Token-Cursor bleibt stehen.

### Szene 4: Warum das irgendwann abstürzt

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- Aufruf 1 wartet auf Aufruf 2
- Aufruf 2 wartet auf Aufruf 3
- kein Aufruf verbraucht ein Token

**Ruhender Merksatz:** Die direkte Umsetzung der Linksrekursion kommt nicht voran.

### Szene 5: Rekursion allein ist erlaubt

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- problematisch: expr → expr + INT
- mit Fortschritt: atom → ( expr )

**Ruhender Merksatz:** Entscheidend ist der Fortschritt vor dem erneuten Aufruf.

### Szene 6: Erst eine Zahl, dann Wiederholungen

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Start: genau ein INT
- danach: beliebig oft PLUS und INT

**Code-Ausschnitt:**

```text
expr ::= INT ('+' INT)*
```

**Ruhender Merksatz:** Die Wiederholung ersetzt den sofortigen Selbstaufruf.

### Szene 7: Eine Schleife passt zur neuen Regel

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- erst parseInt()
- danach pro Runde: PLUS und weitere Zahl

**Code-Ausschnitt:**

```text
Expr result = parseInt();
while (check(PLUS)) {
    advance();
    Expr right = parseInt();
    result = new AddExpr(result, right);
}
return result;
```

**Ruhender Merksatz:** Eine Wiederholungsregel wird zu einer Schleife.

### Szene 8: Die Schleife baut auch den Baum

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- bisheriger Baum links
- neuer Operand rechts

**Baumstruktur:**

```text
Add
├─ bisheriger Baum
└─ neue Zahl
```

**Ruhender Merksatz:** Die Baumrichtung entsteht durch die Zuweisung an result.

### Szene 9: Wiederholung legt die Baumform nicht allein fest

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Tokenfolge: 7 - 2 - 1
- links gebaut: (7 - 2) - 1
- rechts gebaut: 7 - (2 - 1)

**Ruhender Merksatz:** Eine Tokenfolge braucht eine ausdrücklich gewählte Baumstruktur.

### Szene 10: Das allgemeine Umformungsmuster

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- A ist ein Regelname
- α und β stehen für Regelstücke

**Code-Ausschnitt:**

```text
A → A α | β
wird zu:
A → β Rest
Rest → α Rest | ε
```

**Ruhender Merksatz:** Das Schema trennt den Einstieg von den Wiederholungen.

### Szene 11: Was das leere Zeichen bedeutet

Eine kleine, gut lesbare Übersicht mit ausgerichteten Einträgen. Werte Schritt für Schritt zeigen; Erläuterungen außerhalb der Daten lassen.

**Sichtbare Inhalte:**

- β = INT
- α = PLUS INT
- ε = nichts mehr lesen

**Ruhender Merksatz:** Epsilon beschreibt einen leeren Regelteil.

### Szene 12: Zwei verschiedene Reparaturen

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Linksfaktorisierung: gemeinsamen Anfang ausklammern
- Linksrekursion beseitigen: Selbstaufruf am Anfang entfernen

**Ruhender Merksatz:** Ähnliche Namen bedeuten unterschiedliche Aufgaben.

### Szene 13: Welche Rechnung baut die Schleife?

Eine klar abgegrenzte Denkfrage mit ruhigem Bild und sichtbarer Pausenaufforderung. Die Lösung erst in der folgenden Szene zeigen.

**Sichtbare Inhalte:**

- 7 - 2 - 1
- result = Sub(result, neuerOperand)
- Ergebnis: 4 oder 6?

**Ruhender Merksatz:** Verfolge, wo der bisherige Baum jeweils eingesetzt wird.

### Szene 14: Die Auflösung ergibt vier

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- (7 - 2) - 1 = 4
- linkes Kind ist der vollständige bisherige Baum

**Baumstruktur:**

```text
Sub
├─ Sub
│  ├─ Int 7
│  └─ Int 2
└─ Int 1
```

**Ruhender Merksatz:** Der Akkumulator erzeugt die Linksfaltung.

### Szene 15: Nicht mit Mehrdeutigkeit verwechseln

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Linksrekursion: Problem beim direkten Methodenaufruf
- Mehrdeutigkeit: mehrere mögliche Ableitungsbäume

**Ruhender Merksatz:** Prüfe Regelstruktur und Bedeutung getrennt.
