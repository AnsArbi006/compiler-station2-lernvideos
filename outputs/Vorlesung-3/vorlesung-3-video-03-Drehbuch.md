# Vorlesung 3, Video 3 von 9: Vorrang und Assoziativität sicher unterscheiden

Termin: **23.11.2026** · Dauer: **6:59** · **14 Kapitel**

## Video-Inhalt

Vollständiger gesprochener Erklärungstext in der Reihenfolge des Videos.

### 1. Warum brauchen wir neue Regeln? · 0:03

In Lispy zeigen Klammern und der vorangestellte Operator die Struktur sehr deutlich. In der üblichen Schreibweise steht der Operator zwischen seinen Operanden. Das heißt Infix-Schreibweise. Bei eins plus zwei mal drei müssen wir nun festlegen, welche Teile zusammengehören. Dafür brauchen wir zwei verschiedene Begriffe: Vorrang und Assoziativität.

**Merksatz:** Infix-Schreibweise braucht Regeln für die Gruppierung.

### 2. Zwei mögliche Klammerungen · 0:32

Schau zunächst nur auf mögliche Klammern. Wenn wir eins plus zwei zuerst zusammennehmen, erhalten wir drei mal drei und damit neun. Wenn wir zwei mal drei zuerst zusammennehmen, erhalten wir eins plus sechs und damit sieben. Dieselben Zahlen und Zeichen reichen also noch nicht aus, um die gewünschte Bedeutung zu erkennen.

**Merksatz:** Die Gruppierung beeinflusst das Ergebnis.

### 3. Vorrang bedeutet stärkere Bindung · 0:59

Vorrang beantwortet die Frage: Welcher Operator bindet seine Nachbarn stärker? Bei uns bindet Multiplikation stärker als Addition. Deshalb gehören zwei mal drei zusammen. Die Addition bekommt rechts das Ergebnis dieser gesamten Multiplikation. Du kennst das als Punkt vor Strich. Im Parser müssen wir diese bekannte Regel ausdrücklich abbilden.

**Merksatz:** Vorrang vergleicht verschiedene Bindungsstärken.

### 4. Der richtige Baum · 1:29

Im Baum steht die Addition oben. Ihr linkes Kind ist eins, ihr rechtes Kind ist die Multiplikation aus zwei und drei. Das wirkt vielleicht zuerst verkehrt: Der stärkere Operator steht weiter unten. Aber genau dadurch muss sein Ergebnis vorliegen, bevor die äußere Addition fertig werden kann. Oben steht die äußere Gesamtaufgabe.

**Merksatz:** Stärker gebundene Teilrechnungen liegen tiefer im Baum.

### 5. Wenn beide Operatoren gleich stark sind · 1:57

Jetzt betrachten wir acht geteilt durch vier geteilt durch zwei. Beide Operatoren sind Divisionen und damit gleich stark. Die Vorrangregel kann hier nichts unterscheiden. Wir benötigen eine weitere Festlegung: Sollen wir die Kette von links oder von rechts gruppieren? Genau diese Frage beantwortet Assoziativität. Das Wort beschreibt hier eine Klammerungsregel.

**Merksatz:** Gleicher Vorrang führt zur Frage nach der Assoziativität.

### 6. Linksassoziativ Schritt für Schritt · 2:28

Division ist in unserer Sprache linksassoziativ. Wir fassen also zuerst acht geteilt durch vier zusammen. Das liefert zwei. Danach teilen wir diese Zwei durch die letzte Zwei und erhalten eins. Das ist dieselbe schrittweise Weiterverwendung des Ergebnisses, die wir schon bei mehreren Operanden in Lispy kennengelernt haben.

**Merksatz:** Linksassoziativ: Das bisherige Ergebnis steht im nächsten Schritt links.

### 7. Rechts gruppiert käme etwas anderes heraus · 2:56

Bei einer rechten Gruppierung würden wir zuerst vier durch zwei teilen. Das liefert zwei. Danach teilen wir acht durch diese Zwei und erhalten vier. Links kam eins heraus, rechts kommt vier heraus. Assoziativität ist also keine unwichtige Schreibfrage. Sie legt fest, welcher Rechenbaum aus derselben Operatorfolge entstehen soll.

**Merksatz:** Division macht unterschiedliche Klammerungen sichtbar.

### 8. Subtraktion ist ebenfalls linksassoziativ · 3:26

Dasselbe prüfen wir mit sieben minus zwei minus eins. Links gruppiert ergibt sieben minus zwei zunächst fünf, danach fünf minus eins gleich vier. Rechts gruppiert wäre zwei minus eins zunächst eins, danach sieben minus eins gleich sechs. In unserer Sprache wählen wir ohne zusätzliche Klammern die erste Variante.

**Merksatz:** Auch Subtraktionsketten werden von links aufgebaut.

### 9. Warum Addition als Test oft nicht reicht · 3:53

Bei kleinen Additionen sehen wir unterschiedliche Baumformen am Zahlenwert häufig nicht. Eins plus zwei, danach plus drei ergibt sechs. Eins plus die Summe aus zwei und drei ebenfalls. Trotzdem sind es verschiedene Bäume. Wenn wir Klammerung testen wollen, sind Subtraktion und Division anschaulicher, weil ein falscher Baum dort sofort auffällt.

**Merksatz:** Zum Testen der Klammerung eignen sich Minus und Division besonders.

### 10. Geschriebene Klammern haben Vorrang · 4:23

Wenn du selbst Klammern setzt, geben diese die gewünschte Gruppierung vor. Bei Klammer eins plus zwei, Klammer zu, mal drei wird die Addition zu einem gemeinsamen Operanden. Nun steht Multiplikation oben im Baum und Addition links darunter. Das Ergebnis lautet neun. Die normalen Vorrangregeln gelten innerhalb jeder geklammerten Teilrechnung weiter.

**Merksatz:** Klammern können die normale Gruppierung gezielt verändern.

### 11. Auch unäres Minus bekommt seinen Platz · 4:53

Unäres Minus bindet in unserer Ausdruckssprache stärker als Multiplikation und Addition. Bei minus eins plus zwei gehört das Vorzeichen zunächst nur zur Eins. Danach addieren wir zwei und erhalten eins. Wollten wir die ganze Summe negieren, müssten wir minus Klammer eins plus zwei schreiben. Das würde minus drei ergeben.

**Merksatz:** Der Bereich des Vorzeichens muss klar begrenzt sein.

### 12. Vorrang oder Assoziativität? · 5:22

Ordne die beiden Fragen zu. Erstens: Warum rechnen wir bei zwei plus drei mal vier die Multiplikation innerhalb des rechten Operanden? Zweitens: Warum wird bei acht geteilt durch vier geteilt durch zwei von links gruppiert? Du brauchst keine neuen Zahlen auszurechnen. Gesucht ist nur, welche Regel die jeweilige Entscheidung erklärt.

**Merksatz:** Unterscheide unterschiedliche Stärke von gleicher Stärke.

### 13. Die Begriffe sauber zuordnen · 5:56

Im ersten Beispiel entscheidet der Vorrang: Multiplikation bindet stärker als Addition. Im zweiten Beispiel entscheidet die Assoziativität: Beide Divisionen haben denselben Vorrang, und wir klammern links. Merke dir deshalb zwei getrennte Fragen. Erst: Welche Teile binden stärker? Danach: Wie gruppieren wir eine Kette auf derselben Stufe?

**Merksatz:** Zwei Regeln lösen zwei verschiedene Strukturfragen.

### 14. Wie bringen wir das dem Parser bei? · 6:26

Eine flache Grammatik mit Addition und Multiplikation auf derselben Ebene beschreibt ohne weitere Festlegungen mehrere mögliche Bäume. Wir wollen aber genau den passenden Baum erhalten. Im nächsten Video bauen wir deshalb mehrere Grammatikstufen. Sie bilden die Vorrangregeln ab. Beim anschließenden Baumaufbau verwenden wir eine Links-Faltung für gleich starke Operatoren.

**Merksatz:** Der Parser muss die gewünschte Struktur ausdrücklich erzeugen.

## Video-Aufbau

**Einstieg:** Warum brauchen wir neue Regeln?. Infix-Schreibweise braucht Regeln für die Gruppierung.

Danach wird jeder neue Begriff am sichtbaren Beispiel eingeführt. Kapitelmarken beziehen sich auf die tatsächlich gerenderte Videodatei.

### 0:03–0:32 · Einstieg: Warum brauchen wir neue Regeln?

**Ziel dieses Schritts:** Infix-Schreibweise braucht Regeln für die Gruppierung.

**Auf dem Bild:** Lispy: (+ 1 (* 2 3)) · Infix: 1 + 2 * 3 · Wie werden die Teile gruppiert?

### 0:32–0:59 · Erklärungsschritt: Zwei mögliche Klammerungen

**Ziel dieses Schritts:** Die Gruppierung beeinflusst das Ergebnis.

**Auf dem Bild:** (1 + 2) * 3 → 3 * 3 → 9 · 1 + (2 * 3) → 1 + 6 → 7 · Gleiche Zeichen, unterschiedliche Struktur

### 0:59–1:29 · Erklärungsschritt: Vorrang bedeutet stärkere Bindung

**Ziel dieses Schritts:** Vorrang vergleicht verschiedene Bindungsstärken.

**Auf dem Bild:** 1 + 2 * 3 · * bindet stärker als + · 1 + (2 * 3) = 7

### 1:29–1:57 · Erklärungsschritt: Der richtige Baum

**Ziel dieses Schritts:** Stärker gebundene Teilrechnungen liegen tiefer im Baum.

**Auf dem Bild:** Oben: äußere Addition · Rechts innen: Multiplikation · Zuerst 2 × 3, dann + 1

### 1:57–2:28 · Erklärungsschritt: Wenn beide Operatoren gleich stark sind

**Ziel dieses Schritts:** Gleicher Vorrang führt zur Frage nach der Assoziativität.

**Auf dem Bild:** 8 / 4 / 2 · Beide Operatoren haben denselben Vorrang · Links oder rechts gruppieren?

### 2:28–2:56 · Erklärungsschritt: Linksassoziativ Schritt für Schritt

**Ziel dieses Schritts:** Linksassoziativ: Das bisherige Ergebnis steht im nächsten Schritt links.

**Auf dem Bild:** (8 / 4) / 2 · 8 / 4 = 2 · 2 / 2 = 1

### 2:56–3:26 · Erklärungsschritt: Rechts gruppiert käme etwas anderes heraus

**Ziel dieses Schritts:** Division macht unterschiedliche Klammerungen sichtbar.

**Auf dem Bild:** Links: (8 / 4) / 2 = 1 · Rechts: 8 / (4 / 2) = 4 · Unsere Regel: linksassoziativ

### 3:26–3:53 · Erklärungsschritt: Subtraktion ist ebenfalls linksassoziativ

**Ziel dieses Schritts:** Auch Subtraktionsketten werden von links aufgebaut.

**Auf dem Bild:** (7 − 2) − 1 = 4 · 7 − (2 − 1) = 6 · Ohne Klammern: Ergebnis 4

### 3:53–4:23 · Erklärungsschritt: Warum Addition als Test oft nicht reicht

**Ziel dieses Schritts:** Zum Testen der Klammerung eignen sich Minus und Division besonders.

**Auf dem Bild:** (1 + 2) + 3 = 6 · 1 + (2 + 3) = 6 · Gleicher Wert beweist nicht die richtige Baumform

### 4:23–4:53 · Erklärungsschritt: Geschriebene Klammern haben Vorrang

**Ziel dieses Schritts:** Klammern können die normale Gruppierung gezielt verändern.

**Auf dem Bild:** (1 + 2) * 3 · Klammer bildet einen gemeinsamen Operanden · 3 * 3 = 9

### 4:53–5:22 · Erklärungsschritt: Auch unäres Minus bekommt seinen Platz

**Ziel dieses Schritts:** Der Bereich des Vorzeichens muss klar begrenzt sein.

**Auf dem Bild:** −1 + 2 = (−1) + 2 = 1 · −(1 + 2) = −3 · Unäres Minus bindet hier besonders stark

### 5:22–5:56 · Denkpause: Vorrang oder Assoziativität?

**Ziel dieses Schritts:** Unterscheide unterschiedliche Stärke von gleicher Stärke.

**Auf dem Bild:** 2 + 3 * 4: Welche Regel entscheidet? · 8 / 4 / 2: Welche Regel entscheidet? · Begriffe: Vorrang und Assoziativität

**Denkzeit:** 5 Sekunden. Die anschließende Szene zeigt und erklärt die Lösung.

### 5:56–6:26 · Auflösung: Die Begriffe sauber zuordnen

**Ziel dieses Schritts:** Zwei Regeln lösen zwei verschiedene Strukturfragen.

**Auf dem Bild:** Vorrang: unterschiedliche Bindungsstärken · Assoziativität: Gruppierung auf derselben Stufe · 2 + (3 * 4) = 14 · (8 / 4) / 2 = 1

### 6:26–6:56 · Abschluss: Wie bringen wir das dem Parser bei?

**Ziel dieses Schritts:** Der Parser muss die gewünschte Struktur ausdrücklich erzeugen.

**Auf dem Bild:** Eine flache Regel lässt mehrere Bäume zu · Grammatikstufen legen den Vorrang fest · Links-Faltung baut die gewünschte Kette

## Individuelle visuelle Umsetzung

**Thema dieses Videos:** Vorrang und Assoziativität sicher unterscheiden

Digitale Lerntafel mit warmem Hintergrund `#F5F3EC` und dunkler Schrift `#192C32`. Petrol markiert den aktuellen Verarbeitungsschritt, Orange den aktiven Operanden und Violett Struktur oder Ergebnis. Kurzer Aufbau, danach ein ruhiges Bild zum Verstehen. Der dunkle Untertitelbereich bleibt vom eigentlichen Beispiel getrennt.

Die folgenden Darstellungen sind auf die tatsächlichen Beispiele jeder Szene abgestimmt.

### Szene 1: Warum brauchen wir neue Regeln?

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Lispy: (+ 1 (* 2 3))
- Infix: 1 + 2 * 3
- Wie werden die Teile gruppiert?

**Ruhender Merksatz:** Infix-Schreibweise braucht Regeln für die Gruppierung.

### Szene 2: Zwei mögliche Klammerungen

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- (1 + 2) * 3 → 3 * 3 → 9
- 1 + (2 * 3) → 1 + 6 → 7
- Gleiche Zeichen, unterschiedliche Struktur

**Ruhender Merksatz:** Die Gruppierung beeinflusst das Ergebnis.

### Szene 3: Vorrang bedeutet stärkere Bindung

Große Rechenzeichen und, wo passend, getrennte Token-Kästchen. Das im Skript ausgewählte Zeichen orange markieren und die Leserichtung eindeutig beibehalten.

**Sichtbare Inhalte:**

- 1 + 2 * 3
- * bindet stärker als +
- 1 + (2 * 3) = 7

**Token-Reihe:** `1` · `+` · `2` · `*` · `3`

**Aktive Markierung:** `*` an Position 4.

**Ruhender Merksatz:** Vorrang vergleicht verschiedene Bindungsstärken.

### Szene 4: Der richtige Baum

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- Oben: äußere Addition
- Rechts innen: Multiplikation
- Zuerst 2 × 3, dann + 1

**Baumstruktur:**

```text
AddExpr
├─ 1
└─ MulExpr
   ├─ 2
   └─ 3
```

**Ruhender Merksatz:** Stärker gebundene Teilrechnungen liegen tiefer im Baum.

### Szene 5: Wenn beide Operatoren gleich stark sind

Große Rechenzeichen und, wo passend, getrennte Token-Kästchen. Das im Skript ausgewählte Zeichen orange markieren und die Leserichtung eindeutig beibehalten.

**Sichtbare Inhalte:**

- 8 / 4 / 2
- Beide Operatoren haben denselben Vorrang
- Links oder rechts gruppieren?

**Token-Reihe:** `8` · `/` · `4` · `/` · `2`

**Aktive Markierung:** `/` an Position 2.

**Ruhender Merksatz:** Gleicher Vorrang führt zur Frage nach der Assoziativität.

### Szene 6: Linksassoziativ Schritt für Schritt

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- (8 / 4) / 2
- 8 / 4 = 2
- 2 / 2 = 1

**Ruhender Merksatz:** Linksassoziativ: Das bisherige Ergebnis steht im nächsten Schritt links.

### Szene 7: Rechts gruppiert käme etwas anderes heraus

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Links: (8 / 4) / 2 = 1
- Rechts: 8 / (4 / 2) = 4
- Unsere Regel: linksassoziativ

**Ruhender Merksatz:** Division macht unterschiedliche Klammerungen sichtbar.

### Szene 8: Subtraktion ist ebenfalls linksassoziativ

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- (7 − 2) − 1 = 4
- 7 − (2 − 1) = 6
- Ohne Klammern: Ergebnis 4

**Ruhender Merksatz:** Auch Subtraktionsketten werden von links aufgebaut.

### Szene 9: Warum Addition als Test oft nicht reicht

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- (1 + 2) + 3 = 6
- 1 + (2 + 3) = 6
- Gleicher Wert beweist nicht die richtige Baumform

**Ruhender Merksatz:** Zum Testen der Klammerung eignen sich Minus und Division besonders.

### Szene 10: Geschriebene Klammern haben Vorrang

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- (1 + 2) * 3
- Klammer bildet einen gemeinsamen Operanden
- 3 * 3 = 9

**Baumstruktur:**

```text
MulExpr
├─ AddExpr
│  ├─ 1
│  └─ 2
└─ 3
```

**Ruhender Merksatz:** Klammern können die normale Gruppierung gezielt verändern.

### Szene 11: Auch unäres Minus bekommt seinen Platz

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- −1 + 2 = (−1) + 2 = 1
- −(1 + 2) = −3
- Unäres Minus bindet hier besonders stark

**Ruhender Merksatz:** Der Bereich des Vorzeichens muss klar begrenzt sein.

### Szene 12: Vorrang oder Assoziativität?

Eine klar abgegrenzte Denkfrage mit ruhigem Bild und sichtbarer Pausenaufforderung. Die Lösung erst in der folgenden Szene zeigen.

**Sichtbare Inhalte:**

- 2 + 3 * 4: Welche Regel entscheidet?
- 8 / 4 / 2: Welche Regel entscheidet?
- Begriffe: Vorrang und Assoziativität

**Ruhender Merksatz:** Unterscheide unterschiedliche Stärke von gleicher Stärke.

### Szene 13: Die Begriffe sauber zuordnen

Eine kleine, gut lesbare Übersicht mit ausgerichteten Einträgen. Werte Schritt für Schritt zeigen; Erläuterungen außerhalb der Daten lassen.

**Sichtbare Inhalte:**

- Vorrang: unterschiedliche Bindungsstärken
- Assoziativität: Gruppierung auf derselben Stufe
- 2 + (3 * 4) = 14
- (8 / 4) / 2 = 1

**Ruhender Merksatz:** Zwei Regeln lösen zwei verschiedene Strukturfragen.

### Szene 14: Wie bringen wir das dem Parser bei?

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Eine flache Regel lässt mehrere Bäume zu
- Grammatikstufen legen den Vorrang fest
- Links-Faltung baut die gewünschte Kette

**Code-Ausschnitt:**

```text
expr ::= expr "+" expr
       | expr "*" expr
       | INT
// Ohne weitere Regeln mehrdeutig.
```

**Ruhender Merksatz:** Der Parser muss die gewünschte Struktur ausdrücklich erzeugen.
