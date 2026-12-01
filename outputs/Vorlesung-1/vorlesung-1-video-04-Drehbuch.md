# Vorlesung 1, Video 4 von 6: Mehrere Operanden als binären AST bauen

Termin: **09.11.2026** · Dauer: **7:53** · **16 Kapitel**

## Video-Inhalt

Vollständiger gesprochener Erklärungstext in der Reihenfolge des Videos.

### 1. Deine Frage: Was passiert bei vielen Zahlen? · 0:03

Du hast gefragt, ob man bei vielen Zahlen einzelne Zweierpaare bildet oder das Zwischenergebnis immer weiterverwendet. Für die mehrstellige Subtraktion in Ell Int gilt die zweite Möglichkeit. Wir beginnen mit der ersten Zahl und ziehen die weiteren Zahlen nacheinander ab. Jetzt bauen wir dazu auch den passenden Syntaxbaum.

**Merksatz:** Das Zwischenergebnis wird immer weiterverwendet.

### 2. Erst zwei Zahlen verbinden · 0:29

Wir starten klein mit zwanzig, fünf und drei. Der erste Rechenschritt nimmt zwanzig minus fünf. Das ergibt fünfzehn. Wir bilden dabei noch keine zweite, unabhängige Zweiergruppe. Die Drei wartet, bis das erste Ergebnis feststeht. Diese Reihenfolge ist eine festgelegte Regel unserer Sprache.

**Merksatz:** Zuerst werden der erste und der zweite Operand verbunden.

### 3. Das Ergebnis wird der nächste linke Operand · 0:57

Nun verwenden wir die fünfzehn weiter. Von diesem bisherigen Ergebnis ziehen wir drei ab. Fünfzehn minus drei ergibt zwölf. Als Klammerung schreiben wir deshalb: erst zwanzig minus fünf, dann minus drei. Die Klammer macht sichtbar, dass das gesamte erste Ergebnis links in die nächste Rechnung eingeht.

**Merksatz:** Das bisherige Ergebnis geht links in den nächsten Schritt.

### 4. Alle fünf Zahlen aus deiner Frage · 1:24

Mit fünf Zahlen läuft genau dasselbe weiter. Zwanzig minus fünf ergibt fünfzehn. Minus drei ergibt zwölf. Minus zwei ergibt zehn. Minus fünf ergibt fünf. Jede weitere Zahl wird einmal vom aktuellen Ergebnis abgezogen. Die Operanden bleiben dabei in ihrer ursprünglichen Reihenfolge. Es entstehen keine voneinander getrennten Zahlenpaare.

**Merksatz:** Auch viele Operanden werden nacheinander verarbeitet.

### 5. Warum der andere Baum etwas anderes bedeutet · 1:58

Würden wir zuerst fünf minus drei rechnen, bekämen wir zwei. Zwanzig minus diese Zwei ergibt achtzehn. Das ist eine andere Rechnung. Der Unterschied zwischen zwölf und achtzehn zeigt, dass die Gruppierung wichtig ist. Bei Subtraktion dürfen wir Klammern nicht beliebig verschieben, selbst wenn dieselben Zahlen vorkommen.

**Merksatz:** Andere Gruppierung kann ein anderes Ergebnis liefern.

### 6. Viele Operanden, aber zwei Kinder · 2:26

Unsere Eingabeschreibweise erlaubt viele Operanden. Der Subtraktionsknoten im abstrakten Syntaxbaum hat trotzdem genau zwei Kinder: links und rechts. Binär bedeutet hier genau zweistellig. Wir brauchen also mehrere solcher Zweierknoten, um einen Ausdruck mit drei oder mehr Operanden darzustellen. Die zusätzliche Struktur entsteht durch Verschachtelung.

**Merksatz:** Viele Operanden werden auf binäre Knoten verteilt.

### 7. Zuerst nur einen Teilbaum bauen · 2:55

Beim Baumaufbau legen wir zunächst Zahlenknoten für zwanzig und fünf an. Dann erzeugen wir einen Subtraktionsknoten, der beide verbindet. Links hängt zwanzig, rechts hängt fünf. Dieser Teilbaum beschreibt den ersten Rechenschritt. Wir speichern seine Struktur, ohne beim Bauen bereits fünfzehn auszurechnen. Rechnen und Strukturaufbau bleiben getrennt.

**Merksatz:** Zuerst entsteht ein Baum für die ersten beiden Operanden.

### 8. Der fertige Teilbaum wird ein Kind · 3:26

Jetzt kommt die Drei hinzu. Wir erzeugen einen neuen Subtraktionsknoten. Sein linkes Kind ist der komplette bisherige Baum. Sein rechtes Kind ist der Zahlenknoten drei. Der neue Knoten wird die Wurzel. Dadurch ist festgehalten: Erst die linke Teilrechnung, dann davon drei abziehen.

**Merksatz:** Der bisherige Baum wird das linke Kind.

### 9. Die längere Schreibweise zeigt dieselbe Struktur · 3:53

Du kannst diesen Baum auch wieder als Lispy Text schreiben. Aus der kurzen Form Minus, zwanzig, fünf, drei wird eine äußere Subtraktion mit der inneren Subtraktion zwanzig minus fünf als erstem Operand. Jede Operation hat jetzt genau zwei Operanden. Beide Schreibweisen bedeuten in unserer Sprache dieselbe Rechnung.

**Merksatz:** Die kurze Form steht für verschachtelte Zweieroperationen.

### 10. Was bedeutet syntaktischer Zucker? · 4:21

Eine bequeme Schreibweise, die wir in eine einfachere Grundform übersetzen können, nennt man syntaktischen Zucker. Das Entfernen dieser Bequemlichkeit heißt Desugaring. Hier wird die mehrstellige Operation in mehrere binäre Operationen übersetzt. Wir fügen damit keine neue Rechenart hinzu, sondern stellen denselben Inhalt mit weniger Grundformen dar.

**Merksatz:** Desugaring übersetzt bequeme Syntax in einfachere Grundformen.

### 11. Eine Variable merkt sich den bisherigen Baum · 4:49

Damit unser Programm den Baum aufbauen kann, braucht es eine Stelle für das bisherige Zwischenergebnis des Aufbaus. Diese Variable nennen wir result. Ein solcher Sammelplatz heißt auch Akkumulator. Hier enthält er ausdrücklich einen Baum, keinen berechneten Zahlenwert. Am Anfang steckt darin nur der erste Operand.

**Merksatz:** Der Akkumulator hält die bisherige Struktur fest.

### 12. Die Aufbauregel langsam durchlaufen · 5:17

Nach dem Start zeigt result auf den Zahlenknoten zwanzig. Bei der Fünf ersetzen wir result durch einen Subtraktionsknoten aus dem alten result und der Fünf. Bei der Drei tun wir dasselbe nochmals. Immer wird der bisherige Baum links eingesetzt. Dieses Zusammenfassen von links nennt man Links Faltung.

**Merksatz:** Links-Faltung: Bisheriges links, neues Element rechts.

### 13. Dasselbe Prinzip bei Addition · 5:43

Für die Addition verwenden wir dieselbe Aufbauregel, aber jeweils einen Additionsknoten. Java kann das mit einer Reduktion ausdrücken. Die gezeigte Zeile fasst einen sequentiellen Strom von Operanden schrittweise zusammen. Der Konstruktorverweis erzeugt jeweils einen neuen Additionsknoten aus dem bisherigen Baum und dem nächsten Operanden. Es ist weiterhin Baumaufbau, keine Addition von Ergebniswerten.

**Merksatz:** Die Reduktion kann den binären AST aufbauen.

### 14. Der Aufbau ersetzt keine Syntaxprüfung · 6:16

Eine solche Reduktion allein garantiert noch nicht zwei Operanden. Wenn die Liste nur ein Element enthält, kann sie dieses einfach unverändert zurückgeben. Deshalb muss die Syntaxprüfung die Mindestanzahl sichern. Außerdem prüfen wir die Gruppierung besonders gut mit Subtraktion. Eine kleine Addition kann einen falschen Baum durch dasselbe Ergebnis verdecken.

**Merksatz:** Gültige Anzahl und korrekter Baum sind zwei Aufgaben.

### 15. Baue die nächsten Schritte selbst · 6:45

Betrachte Minus, dreißig, acht, zwei, eins. Beginne mit dreißig minus acht. Nimm dann das Ergebnis als neuen linken Operanden. Welche Zahl erhältst du nach dem Abziehen der Zwei und anschließend der Eins? Überlege außerdem, welcher Operand am Ende das rechte Kind der äußersten Subtraktion ist.

**Merksatz:** Der zuletzt hinzugefügte Operand hängt rechts an der neuen Wurzel.

### 16. Auflösung und Brücke zum Interpreter · 7:18

Dreißig minus acht ergibt zweiundzwanzig. Minus zwei ergibt zwanzig, minus eins ergibt neunzehn. Die Eins ist das rechte Kind der äußersten Subtraktion. Links steht der gesamte zuvor aufgebaute Baum. Damit können wir auch viele Operanden als Zweierknoten darstellen. Als Nächstes trennen wir diese Beschreibung sauber von dem Wert, der beim Ausführen entsteht.

**Merksatz:** Der Baum wächst weiter; jeder Knoten bleibt binär.

## Video-Aufbau

**Einstieg:** Deine Frage: Was passiert bei vielen Zahlen?. Das Zwischenergebnis wird immer weiterverwendet.

Danach wird jeder neue Begriff am sichtbaren Beispiel eingeführt. Kapitelmarken beziehen sich auf die tatsächlich gerenderte Videodatei.

### 0:03–0:29 · Einstieg: Deine Frage: Was passiert bei vielen Zahlen?

**Ziel dieses Schritts:** Das Zwischenergebnis wird immer weiterverwendet.

**Auf dem Bild:** (- 20 5 3 2 5) · Beginne mit 20 · Ziehe 5, dann 3, dann 2, dann 5 ab

### 0:29–0:57 · Erklärungsschritt: Erst zwei Zahlen verbinden

**Ziel dieses Schritts:** Zuerst werden der erste und der zweite Operand verbunden.

**Auf dem Bild:** (- 20 5 3) · Schritt 1: 20 − 5 = 15 · Die 3 wartet noch

### 0:57–1:24 · Erklärungsschritt: Das Ergebnis wird der nächste linke Operand

**Ziel dieses Schritts:** Das bisherige Ergebnis geht links in den nächsten Schritt.

**Auf dem Bild:** Schritt 1: 20 − 5 = 15 · Schritt 2: 15 − 3 = 12 · Klammerung: (20 − 5) − 3

### 1:24–1:58 · Erklärungsschritt: Alle fünf Zahlen aus deiner Frage

**Ziel dieses Schritts:** Auch viele Operanden werden nacheinander verarbeitet.

**Auf dem Bild:** 20 − 5 = 15 · 15 − 3 = 12 · 12 − 2 = 10 · 10 − 5 = 5

### 1:58–2:26 · Erklärungsschritt: Warum der andere Baum etwas anderes bedeutet

**Ziel dieses Schritts:** Andere Gruppierung kann ein anderes Ergebnis liefern.

**Auf dem Bild:** Links gruppiert: (20 − 5) − 3 = 12 · Rechts gruppiert: 20 − (5 − 3) = 18

### 2:26–2:55 · Erklärungsschritt: Viele Operanden, aber zwei Kinder

**Ziel dieses Schritts:** Viele Operanden werden auf binäre Knoten verteilt.

**Auf dem Bild:** Eingabe: (- 20 5 3) · SubExpr: immer genau zwei Kinder · Lösung: mehrere SubExpr-Knoten verschachteln

### 2:55–3:26 · Erklärungsschritt: Zuerst nur einen Teilbaum bauen

**Ziel dieses Schritts:** Zuerst entsteht ein Baum für die ersten beiden Operanden.

**Auf dem Bild:** Erster Teilbaum für (- 20 5) · Linkes Kind: 20 · Rechtes Kind: 5 · Noch keine Auswertung

### 3:26–3:53 · Erklärungsschritt: Der fertige Teilbaum wird ein Kind

**Ziel dieses Schritts:** Der bisherige Baum wird das linke Kind.

**Auf dem Bild:** Neue Wurzel: SubExpr · Links: der gesamte bisherige Baum · Rechts: der nächste Operand 3

### 3:53–4:21 · Erklärungsschritt: Die längere Schreibweise zeigt dieselbe Struktur

**Ziel dieses Schritts:** Die kurze Form steht für verschachtelte Zweieroperationen.

**Auf dem Bild:** Kurz: (- 20 5 3) · Ausgeschrieben: (- (- 20 5) 3) · Gruppierung: (20 − 5) − 3

### 4:21–4:49 · Erklärungsschritt: Was bedeutet syntaktischer Zucker?

**Ziel dieses Schritts:** Desugaring übersetzt bequeme Syntax in einfachere Grundformen.

**Auf dem Bild:** Bequeme Form: (- 20 5 3) · Desugaring: feste Übersetzungsregel · Kernform: (- (- 20 5) 3)

### 4:49–5:17 · Erklärungsschritt: Eine Variable merkt sich den bisherigen Baum

**Ziel dieses Schritts:** Der Akkumulator hält die bisherige Struktur fest.

**Auf dem Bild:** result = bisher aufgebauter AST · next = nächster Operand · Start: erster Operand

### 5:17–5:43 · Erklärungsschritt: Die Aufbauregel langsam durchlaufen

**Ziel dieses Schritts:** Links-Faltung: Bisheriges links, neues Element rechts.

**Auf dem Bild:** Start: result = 20 · Nach 5: result = SubExpr(20, 5) · Nach 3: result = SubExpr(result, 3)

### 5:43–6:16 · Erklärungsschritt: Dasselbe Prinzip bei Addition

**Ziel dieses Schritts:** Die Reduktion kann den binären AST aufbauen.

**Auf dem Bild:** reduce = Elemente schrittweise zusammenfassen · AddExpr::new = neuen Additionsknoten bauen · ops enthält bereits Ausdrucksknoten

### 6:16–6:45 · Erklärungsschritt: Der Aufbau ersetzt keine Syntaxprüfung

**Ziel dieses Schritts:** Gültige Anzahl und korrekter Baum sind zwei Aufgaben.

**Auf dem Bild:** Syntaxprüfung: mindestens zwei Operanden · Baumaufbau: Operanden korrekt verbinden · Subtraktion zeigt Gruppierungsfehler deutlich

### 6:45–7:18 · Denkpause: Baue die nächsten Schritte selbst

**Ziel dieses Schritts:** Der zuletzt hinzugefügte Operand hängt rechts an der neuen Wurzel.

**Auf dem Bild:** (- 30 8 2 1) · Erst 30 − 8, danach −2, danach −1 · Welcher Operand hängt ganz außen rechts?

**Denkzeit:** 5 Sekunden. Die anschließende Szene zeigt und erklärt die Lösung.

### 7:18–7:50 · Abschluss: Auflösung und Brücke zum Interpreter

**Ziel dieses Schritts:** Der Baum wächst weiter; jeder Knoten bleibt binär.

**Auf dem Bild:** 30 − 8 = 22 · 22 − 2 = 20 · 20 − 1 = 19 · Äußerster rechter Operand: 1

## Individuelle visuelle Umsetzung

**Thema dieses Videos:** Mehrere Operanden als binären AST bauen

Digitale Lerntafel mit warmem Hintergrund `#F5F3EC` und dunkler Schrift `#192C32`. Petrol markiert den aktuellen Verarbeitungsschritt, Orange den aktiven Operanden und Violett Struktur oder Ergebnis. Kurzer Aufbau, danach ein ruhiges Bild zum Verstehen. Der dunkle Untertitelbereich bleibt vom eigentlichen Beispiel getrennt.

Die folgenden Darstellungen sind auf die tatsächlichen Beispiele jeder Szene abgestimmt.

### Szene 1: Deine Frage: Was passiert bei vielen Zahlen?

Große Rechenzeichen und, wo passend, getrennte Token-Kästchen. Das im Skript ausgewählte Zeichen orange markieren und die Leserichtung eindeutig beibehalten.

**Sichtbare Inhalte:**

- (- 20 5 3 2 5)
- Beginne mit 20
- Ziehe 5, dann 3, dann 2, dann 5 ab

**Ruhender Merksatz:** Das Zwischenergebnis wird immer weiterverwendet.

### Szene 2: Erst zwei Zahlen verbinden

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- (- 20 5 3)
- Schritt 1: 20 − 5 = 15
- Die 3 wartet noch

**Ruhender Merksatz:** Zuerst werden der erste und der zweite Operand verbunden.

### Szene 3: Das Ergebnis wird der nächste linke Operand

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Schritt 1: 20 − 5 = 15
- Schritt 2: 15 − 3 = 12
- Klammerung: (20 − 5) − 3

**Ruhender Merksatz:** Das bisherige Ergebnis geht links in den nächsten Schritt.

### Szene 4: Alle fünf Zahlen aus deiner Frage

Eine kleine, gut lesbare Übersicht mit ausgerichteten Einträgen. Werte Schritt für Schritt zeigen; Erläuterungen außerhalb der Daten lassen.

**Sichtbare Inhalte:**

- 20 − 5 = 15
- 15 − 3 = 12
- 12 − 2 = 10
- 10 − 5 = 5

**Ruhender Merksatz:** Auch viele Operanden werden nacheinander verarbeitet.

### Szene 5: Warum der andere Baum etwas anderes bedeutet

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Links gruppiert: (20 − 5) − 3 = 12
- Rechts gruppiert: 20 − (5 − 3) = 18

**Ruhender Merksatz:** Andere Gruppierung kann ein anderes Ergebnis liefern.

### Szene 6: Viele Operanden, aber zwei Kinder

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Eingabe: (- 20 5 3)
- SubExpr: immer genau zwei Kinder
- Lösung: mehrere SubExpr-Knoten verschachteln

**Ruhender Merksatz:** Viele Operanden werden auf binäre Knoten verteilt.

### Szene 7: Zuerst nur einen Teilbaum bauen

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- Erster Teilbaum für (- 20 5)
- Linkes Kind: 20
- Rechtes Kind: 5
- Noch keine Auswertung

**Baumstruktur:**

```text
SubExpr
├─ IntLiteral(20)
└─ IntLiteral(5)
```

**Ruhender Merksatz:** Zuerst entsteht ein Baum für die ersten beiden Operanden.

### Szene 8: Der fertige Teilbaum wird ein Kind

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- Neue Wurzel: SubExpr
- Links: der gesamte bisherige Baum
- Rechts: der nächste Operand 3

**Baumstruktur:**

```text
SubExpr
├─ SubExpr
│  ├─ IntLiteral(20)
│  └─ IntLiteral(5)
└─ IntLiteral(3)
```

**Ruhender Merksatz:** Der bisherige Baum wird das linke Kind.

### Szene 9: Die längere Schreibweise zeigt dieselbe Struktur

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Kurz: (- 20 5 3)
- Ausgeschrieben: (- (- 20 5) 3)
- Gruppierung: (20 − 5) − 3

**Ruhender Merksatz:** Die kurze Form steht für verschachtelte Zweieroperationen.

### Szene 10: Was bedeutet syntaktischer Zucker?

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Bequeme Form: (- 20 5 3)
- Desugaring: feste Übersetzungsregel
- Kernform: (- (- 20 5) 3)

**Ruhender Merksatz:** Desugaring übersetzt bequeme Syntax in einfachere Grundformen.

### Szene 11: Eine Variable merkt sich den bisherigen Baum

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- result = bisher aufgebauter AST
- next = nächster Operand
- Start: erster Operand

**Code-Ausschnitt:**

```text
result = erster Operand
für jeden weiteren Operand next:
    result = SubExpr(result, next)
```

**Ruhender Merksatz:** Der Akkumulator hält die bisherige Struktur fest.

### Szene 12: Die Aufbauregel langsam durchlaufen

Eine kleine, gut lesbare Übersicht mit ausgerichteten Einträgen. Werte Schritt für Schritt zeigen; Erläuterungen außerhalb der Daten lassen.

**Sichtbare Inhalte:**

- Start: result = 20
- Nach 5: result = SubExpr(20, 5)
- Nach 3: result = SubExpr(result, 3)

**Ruhender Merksatz:** Links-Faltung: Bisheriges links, neues Element rechts.

### Szene 13: Dasselbe Prinzip bei Addition

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- reduce = Elemente schrittweise zusammenfassen
- AddExpr::new = neuen Additionsknoten bauen
- ops enthält bereits Ausdrucksknoten

**Code-Ausschnitt:**

```text
ops.stream().reduce(AddExpr::new)
```

**Ruhender Merksatz:** Die Reduktion kann den binären AST aufbauen.

### Szene 14: Der Aufbau ersetzt keine Syntaxprüfung

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Syntaxprüfung: mindestens zwei Operanden
- Baumaufbau: Operanden korrekt verbinden
- Subtraktion zeigt Gruppierungsfehler deutlich

**Ruhender Merksatz:** Gültige Anzahl und korrekter Baum sind zwei Aufgaben.

### Szene 15: Baue die nächsten Schritte selbst

Eine klar abgegrenzte Denkfrage mit ruhigem Bild und sichtbarer Pausenaufforderung. Die Lösung erst in der folgenden Szene zeigen.

**Sichtbare Inhalte:**

- (- 30 8 2 1)
- Erst 30 − 8, danach −2, danach −1
- Welcher Operand hängt ganz außen rechts?

**Ruhender Merksatz:** Der zuletzt hinzugefügte Operand hängt rechts an der neuen Wurzel.

### Szene 16: Auflösung und Brücke zum Interpreter

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- 30 − 8 = 22
- 22 − 2 = 20
- 20 − 1 = 19
- Äußerster rechter Operand: 1

**Ruhender Merksatz:** Der Baum wächst weiter; jeder Knoten bleibt binär.
