import java.util.List;
import java.util.Objects;

public class PraxisTests {
    static int bestanden, gesamt;
    static void pruefe(String titel, Runnable test) {
        gesamt++;
        try {
            test.run();
            bestanden++;
            System.out.println("  OK  " + titel);
        } catch (RuntimeException | AssertionError e) {
            System.out.println("  --  " + titel + " | " + e);
        }
    }
    static void gleich(Object soll, Object ist) {
        if (!Objects.equals(soll, ist)) throw new AssertionError("Erwartet: " + soll + "; tatsächlich: " + ist);
    }
    static void fehler(Class<? extends RuntimeException> typ, Runnable aktion) {
        try { aktion.run(); }
        catch (RuntimeException e) {
            if (typ.isInstance(e)) return;
            throw new AssertionError("Erwartet " + typ.getSimpleName() + ", erhalten " + e);
        }
        throw new AssertionError("Erwartet " + typ.getSimpleName() + ", aber kein Fehler");
    }
    static MiniCompiler.Token t(MiniCompiler.Art art, String text, int pos) {
        return new MiniCompiler.Token(art, text, pos);
    }
    static MiniCompiler.Zahl z(int wert) { return new MiniCompiler.Zahl(wert); }
    static MiniCompiler.Expr op(MiniCompiler.Art art, MiniCompiler.Expr l, MiniCompiler.Expr r) {
        return new MiniCompiler.Rechen(art, l, r);
    }
    public static void main(String[] args) {
        var INT = MiniCompiler.Art.INT;
        var PLUS = MiniCompiler.Art.PLUS;
        var EOF = MiniCompiler.Art.EOF;
        var MAL = MiniCompiler.Art.MAL;
        var MINUS = MiniCompiler.Art.MINUS;
        var GETEILT = MiniCompiler.Art.GETEILT;
        pruefe("A: Cursor vor dem Plus und zweites Lexem", () -> gleich(
                List.of(t(INT,"12",0),t(PLUS,"+",2),t(INT,"89",3),t(EOF,"",5)), MiniCompiler.lex("12+89")));
        pruefe("A: Null am Ende", () -> gleich(List.of(t(INT,"0",0), t(EOF,"",1)), MiniCompiler.lex("0")));
        pruefe("Vorlage: leerer Kommentar am Dateiende", () -> gleich(List.of(t(EOF,"",2)), MiniCompiler.lex("//")));
        pruefe("Vorlage: ungültiges Zeichen meldet Lexerfehler", () -> fehler(MiniCompiler.LexFehler.class, () -> MiniCompiler.lex("@")));
        pruefe("C: Vorrang als Baum, unabhängig von eval", () -> gleich(op(PLUS,z(1),op(MAL,z(2),z(3))),MiniCompiler.parse("1+2*3")));
        pruefe("C: Division links gruppiert", () -> gleich(op(GETEILT,op(GETEILT,z(8),z(4)),z(2)),MiniCompiler.parse("8/4/2")));
        pruefe("B: übriges Zahlentoken melden", () -> fehler(MiniCompiler.SyntaxFehler.class, () -> MiniCompiler.parse("1+2 3")));
        pruefe("B/C: fehlende rechte Klammer melden", () -> fehler(MiniCompiler.SyntaxFehler.class, () -> MiniCompiler.parse("(1+2")));
        pruefe("D: Vorzeichen bindet nur an den nächsten Baustein", () -> gleich(op(PLUS,op(MINUS,z(0),z(1)),z(2)), MiniCompiler.parse("-1+2")));
        pruefe("D: Klammer als negierter Operand", () -> gleich(op(MINUS,z(0),op(PLUS,z(1),z(2))),MiniCompiler.parse("-(1+2)")));
        pruefe("E: -9 geteilt durch 2 ergibt -4", () -> gleich(-4, MiniCompiler.eval(op(GETEILT,z(-9),z(2)))));
        pruefe("E: Division durch 0 meldet Laufzeitfehler", () -> fehler(ArithmeticException.class, () -> MiniCompiler.eval(op(GETEILT,z(4),z(0)))));
        pruefe("Transfer: Kommentar, Klammer, Minus und Division", () -> gleich(-6, MiniCompiler.auswerten("-(1+2)*4 // bis Zeilenende\n + 19/3")));
        System.out.println(bestanden + " von " + gesamt + " Tests bestanden.");
        if (bestanden != gesamt) System.exit(1);
    }
}
