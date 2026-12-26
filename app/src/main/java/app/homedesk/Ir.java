package app.homedesk;

import android.content.Context;
import android.hardware.ConsumerIrManager;

/** Controle por infravermelho da TV TCL: protocolo RCA em 38 kHz, 24 bits. */
final class Ir {
    /** "inicio" so acorda, nunca desliga. "liga" e o botao de energia, que alterna. */
    private static final int INICIO = 0x0F7F08, LIGA = 0x0D5F2A;
    static boolean tem(Context c) { ConsumerIrManager m = c.getSystemService(ConsumerIrManager.class); return m != null && m.hasIrEmitter(); }
    static String sinal(Context c) { return Moto.prefs(c).getString("ir", ""); }
    static boolean manda(Context c, String qual) {
        int d = "inicio".equals(qual) ? INICIO : "liga".equals(qual) ? LIGA : 0; if (d == 0 || !tem(c)) return false;
        int vezes = 3, i = 0; int[] p = new int[vezes * 52]; // o mesmo quadro repetido e um toque so, como no controle
        for (int v = 0; v < vezes; v++) { p[i++] = 4000; p[i++] = 4000; for (int b = 23; b >= 0; b--) { p[i++] = 500; p[i++] = ((d >> b) & 1) == 1 ? 1000 : 2000; } p[i++] = 500; p[i++] = 8500; }
        try { c.getSystemService(ConsumerIrManager.class).transmit(38000, p); return true; } catch (RuntimeException e) { return false; }
    }
}
