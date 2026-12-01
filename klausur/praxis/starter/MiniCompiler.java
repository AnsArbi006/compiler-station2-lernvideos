import java.util.ArrayList;
import java.util.List;

/** Kleine C-Expr-Variante aus der Klausurvorbereitung. Java 17 oder neuer. */
public class MiniCompiler {
    enum Art { INT, PLUS, MINUS, MAL, GETEILT, AUF, ZU, EOF }
    record Token(Art art, String lexem, int position) {}

    interface Expr {}
    record Zahl(int wert) implements Expr {}
    record Rechen(Art art, Expr links, Expr rechts) implements Expr {}

    static class LexFehler extends IllegalArgumentException {
        LexFehler(String text) { super(text); }
    }
    static class SyntaxFehler extends IllegalArgumentException {
        SyntaxFehler(String text) { super(text); }
    }

    static boolean ziffer(char c) {
        return c >= '0' && c <= '9';
    }

    static List<Token> lex(String text) {
        List<Token> tokens = new ArrayList<>();
        int current = 0;
        while (current < text.length()) {
            char c = text.charAt(current);
            if (Character.isWhitespace(c)) {
                current++;
                continue;
            }
            // In der C-Schreibweise beginnt // einen Zeilenkommentar.
            if (text.startsWith("//", current)) {
                current += 2;
                while (current < text.length() && text.charAt(current) != '\n'
                        && text.charAt(current) != '\r') {
                    current++;
                }
                continue;
            }
            int start = current;
            if (ziffer(c)) {
                // A: Lies die Ziffern ab start. Speichere das INT-Token und setze
                // die äußere Schleife mit dem ersten ungelesenen Zeichen fort.
                throw new UnsupportedOperationException("Aufgabe A: Zahlentoken");
            }
            Art art = switch (c) {
                case '+' -> Art.PLUS;
                case '-' -> Art.MINUS;
                case '*' -> Art.MAL;
                case '/' -> Art.GETEILT;
                case '(' -> Art.AUF;
                case ')' -> Art.ZU;
                default -> throw new LexFehler("Unbekanntes Zeichen '" + c + "' bei Index " + current);
            };
            tokens.add(new Token(art, String.valueOf(c), current));
            current++;
        }
        tokens.add(new Token(Art.EOF, "", current));
        return tokens;
    }

    static class Parser {
        private final List<Token> tokens;
        private int current = 0;

        Parser(List<Token> tokens) { this.tokens = tokens; }
        Token peek() { return tokens.get(current); }
        Token lies() { return tokens.get(current++); }

        void erwarte(Art art) {
            if (peek().art() != art) {
                throw new SyntaxFehler("Erwartet " + art + ", gefunden " + peek().art()
                        + " bei Index " + peek().position());
            }
            lies();
        }

        Expr parse() {
            Expr baum = parseExpr();
            // B: Fordere das Eingabeende, bevor du den AST zurückgibst.
            return baum;
        }

        Expr parseExpr() {
            Expr links = parseTerm();
            while (peek().art() == Art.PLUS || peek().art() == Art.MINUS) {
                Art op = lies().art();
                Expr rechts = parseTerm();
                links = new Rechen(op, links, rechts);
            }
            return links;
        }

        Expr parseTerm() {
            // C: Verbinde ein oder mehrere Atome über * und / von links.
            // parseExpr() ist das fertig gelieferte Muster für die höhere Stufe.
            throw new UnsupportedOperationException("Aufgabe C: parseTerm");
        }

        Expr parseAtom() {
            Token t = peek();
            if (t.art() == Art.INT) {
                lies();
                return new Zahl(Integer.parseInt(t.lexem()));
            }
            if (t.art() == Art.MINUS) {
                lies();
                // D: Das MINUS wurde verbraucht. Baue 0 minus den folgenden Baustein.
                throw new UnsupportedOperationException("Aufgabe D: unäres Minus");
            }
            if (t.art() == Art.AUF) {
                lies();
                Expr innen = parseExpr();
                erwarte(Art.ZU);
                return innen;
            }
            throw new SyntaxFehler("Ausdruck erwartet bei Index " + t.position());
        }
    }

    static int eval(Expr e) {
        if (e instanceof Zahl z) return z.wert();
        Rechen r = (Rechen) e;
        int a = eval(r.links());
        int b = eval(r.rechts());
        return switch (r.art()) {
            case PLUS -> a + b;
            case MINUS -> a - b;
            case MAL -> a * b;
            case GETEILT -> throw new UnsupportedOperationException("Aufgabe E: Division");
            default -> throw new IllegalStateException("Kein Rechenoperator: " + r.art());
        };
    }

    static Expr parse(String text) { return new Parser(lex(text)).parse(); }
    static int auswerten(String text) { return eval(parse(text)); }

    public static void main(String[] args) {
        String text = args.length == 0 ? "-(1+2)*4 + 19/3" : String.join(" ", args);
        System.out.println("Tokens: " + lex(text));
        Expr baum = parse(text);
        System.out.println("AST:    " + baum);
        System.out.println("Wert:   " + eval(baum));
    }
}
