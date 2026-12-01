# Lernziele der Lernwerkstatt

Abgleich vom 01.12.2026 mit dem Kurs-Repository, Commit `23e614e553adf9fdf4feb33326de7953aae756b4`. Schwerpunkt: die übermittelte Themenliste. Die drei vorhandenen Video-Vorlesungen sind vom 09.11., 16.11. und 23.11.; die Aufgabenbank beansprucht keine vollständige Prüfungsvorhersage.

## Reihenfolge

1. **Verstehen:** Begriffe, Zuständigkeiten und Zweck erklären. Keine vollständige Implementierung vorausgesetzt.
2. **Anwenden:** Konkrete Eingaben, Cursorpositionen, Token, Gruppierungen und Regelentscheidungen nachvollziehen.
3. **Selbst schreiben:** Grammatiken, ASTs und Java-Code entwerfen. Musterlösung und Selbstbewertung, keine automatische Codeausführung.

## Fachlicher Abgleich

| Themenblock | Inhaltliche Abfrage | Praktische Weiterführung | Kursbezug |
|---|---|---|---|
| Sprachen | Java als Implementierungssprache vs. L-/C-Int als Eingabesprache; Sprachstufen | Sprachelemente anhand von Beispielen zuordnen | Intro L-Int, A3.1, A3.4 |
| Syntax | Konkrete Grammatik, Alternativen, Mindestanzahl, Syntax vs. Semantik | Zulässigkeit begründen; eigene Grammatik | Grammatik-Challenges, A3.4 Schritt 2 |
| AST & Auswertung | Parse-Tree/AST/Wert unterscheiden; links gruppierte Operationen | AST zeichnen, SubExpr auswerten | Grammatik- und Interpreter-Challenges, A3.1 |
| Lexer | Tokenart/Lexem/Pattern, Cursor, Read-Ahead, Fehlergrenzen, Vorzeichen | Zahlen, Operatoren, Whitespace/Kommentare und Tests | Lexer-Challenges, A3.2, A3.4 |
| RD-Parser | Regel zu Methode, Terminal zu match, Lookahead, optionale Teile und EOF | Operator-Schleife und Fehlerfälle | RD-Parser-Challenges, A3.4 |
| Konflikte | Linksrekursion, erlaubte Rekursion und gemeinsame Präfixe unterscheiden | Regeln umformen und Faktor herausziehen | RD-Parser-Challenges „gemeinsamen Anfang ausklammern“ |
| L-Expr | Erweiterungen, unäres Minus, Desugaring, Integer-Division | DivExpr und Regressionstests | L-Expr-Challenges, A4.1 |
| Vorrang | Vorrang vs. Assoziativität; AST und gestufte Regeln | expr/term/atom-Grammatik, Fehler beim unären Minus | Vorrang- und ANTLR-Challenges, A4.2 |
| ANTLR | Lexer-/Parserregeln, längster Treffer, Regelpriorität, Labels, direkte Linksrekursion | ANTLR-Grammatik formulieren und Literal-Falle erklären | ANTLR-Challenges, A4.2/A4.3 |
| Visitor | Context, Parse-Tree zu AST, Default-Rückgabe bei Klammern/EOF | Operator-Visitor und explizite Rückgabe des Ausdrucks | Visitor-Challenges, A4.2 Schritte 5–6 |

Sprachstufen meint in diesem Lernpfad den Ausbau von L-Int zu L-Expr bzw. C-Int zu C-Expr. Die Chomsky-Hierarchie aus Station 1 ist davon zu unterscheiden.

Weitere Aufgaben im Repo sind bewusst als Vertiefung ausgewiesen: alternative Lexer-Schnittstellen, Tokenmodellierung, C++-Toolchain und Referenztests, Interpreter mit Visitor-Pattern und zusätzliche ANTLR-Grammatiktransfers. Ein Quiz ersetzt das eigene Implementieren, Zeichnen und Begründen nicht.

## Feedback und Fortschritt

Die 45 ursprünglichen Fragen behalten ihre IDs und Antwortbedeutungen. 20 neue Fragen schließen Grundlagen- und Transferlücken. Automatische Bewertung erfolgt für Auswahl, Zahlen und kurze Token-/Lexemantworten. Mehrfachauswahl verlangt alle richtigen und keine falschen Optionen. Antwortvarianten werden nur für harmlose Formatunterschiede normalisiert.

Die Oberfläche unterscheidet „richtig“, „wiederholen“, „noch offen“ und „selbst als gelöst bewertet“. Vorherige Ergebnisse bleiben browserlokal erhalten; Entwürfe werden gespeichert. Die bearbeitete Anzahl misst Bearbeitung, keinen garantierten Lernerfolg. Code und freie Entwürfe werden nicht mit einer behaupteten automatischen Bewertung versehen.

## Quellen

- [Kurs-Repository](https://github.com/Compiler-CampusMinden/CB-Vorlesung-Bachelor-W26)
- [Blatt 3](https://github.com/Compiler-CampusMinden/CB-Vorlesung-Bachelor-W26/blob/master/homework/sheet03-lint.md)
- [Blatt 4](https://github.com/Compiler-CampusMinden/CB-Vorlesung-Bachelor-W26/blob/master/homework/sheet04-lexpr.md)

Kursmaterial: BC George, Carsten Gips und contributors, CC BY-SA 4.0. Neu formulierte Lernfragen und Aufbereitung ebenfalls CC BY-SA 4.0; siehe CREDITS.md.
