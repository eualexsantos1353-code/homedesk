package app.homedesk;

/** Acha a batida da musica no som da sala. Guarda so o quanto o som sobe a cada centesimo de segundo, nunca o som: com isso nao da para ouvir nada de novo. */
final class Ritmo {
    private static final int P = 160, N = 800, MIN = 32, MAX = 100; // passo de 10 ms, 8 s de memoria, de 60 a 187 batidas por minuto
    private final float[] e = new float[N]; private final double[] antes = new double[3]; private double b1, b2, m1, m2, media, nivel; private long n; private int certo, errado; private double T;
    double bpm, desde, forca;

    void zera() { n = 0; certo = errado = 0; T = 0; media = 0; bpm = 0; antes[0] = antes[1] = antes[2] = 0; }

    /** Recebe um pedaco de som. Devolve true quando tem noticia: bpm > 0 com a batida achada, ou 0 quando a musica acabou. */
    boolean le(short[] s, int l) {
        boolean nova = false;
        for (int i = 0; i + P <= l; i += P) {
            double g = 0, m = 0, a = 0;
            for (int k = i; k < i + P; k++) { double x = s[k]; b1 += (x - b1) * .06; b2 += (b1 - b2) * .06; m1 += (x - m1) * .5; double q = m1 - b2, h = x - m1; g += b2 * b2; m += q * q; a += h * h; }
            double o = 0; double[] v = {g, m, a}; for (int k = 0; k < 3; k++) { double y = Math.log(1 + Math.sqrt(v[k] / P) * .5), d = y - antes[k]; antes[k] += (y - antes[k]) * .6; if (d > 0) o += d * (k == 0 ? 1.4 : 1); }
            nivel += (Math.sqrt((g + m + a) / P) - nivel) * .01; media += (o - media) * .02; e[(int) (n++ % N)] = (float) Math.max(0, Math.min(3, o) - media);
            if (n >= 500 && n % 100 == 0) nova |= olha();
        }
        return nova;
    }
    private float em(int atras) { return e[(int) ((n - 1 - atras) % N)]; }
    private boolean olha() {
        int c = (int) Math.min(n, N); double mu = 0; for (int i = 0; i < c; i++) mu += em(i); mu /= c; double[] x = new double[c]; double z = 0; for (int i = 0; i < c; i++) { x[i] = em(i) - mu; z += x[i] * x[i]; }
        double[] r = new double[Math.min(c - 60, MAX * 4 + 5)]; for (int q = MIN / 2; q < r.length; q++) { double t = 0; for (int i = q; i < c; i++) t += x[i] * x[i - q]; r[q] = t / z * c / (c - q); }
        double melhor = 0, onde = 0; for (int q = MIN; q <= MAX; q++) { double v = ponto(r, q); if (v > melhor) { melhor = v; onde = q; } }
        if (T > 0) { double p = 0, pq = 0; for (int q = (int) Math.floor(T * .96); q <= Math.ceil(T * 1.04); q++) { double v = ponto(r, q); if (v > p) { p = v; pq = q; } } if (p > melhor * .8) { melhor = p; onde = pq; } }
        double bruto = Math.max(0, comb(r, (int) onde)); if (z < 1e-6 || nivel < 6 || onde == 0) bruto = 0;
        if (bruto > .2) { double q = fino(r, onde); if (T > 0 && Math.abs(q - T) < T * .05) { certo++; T += (q - T) * .4; } else { certo = 1; T = q; } errado = 0; } else { errado++; if (errado > 1) certo = Math.max(0, certo - 1); }
        if (bpm == 0 && certo >= 4 || bpm > 0 && certo > 0 && errado == 0) { double pm = -1, pd = 0; for (double d = 0; d < T; d++) { double t = 0, w = 1; for (double i = d; i < c - 2; i += T) { int k = (int) Math.round(i); t += w * (x[k] + .5 * (k > 0 ? x[k - 1] : 0) + .5 * x[k + 1]); w *= .9; } if (t > pm) { pm = t; pd = d; } }
            if (certo < 3 && bpm > 0) return false; bpm = 6000 / T; desde = pd * 10; forca = Math.min(1, bruto * 1.6); return true; }
        if (bpm > 0 && errado >= 4) { bpm = 0; certo = 0; T = 0; return true; } return false;
    }
    private static double v(double[] r, int q) { return q < r.length ? Math.max(r[q], q + 1 < r.length ? Math.max(r[q - 1], r[q + 1]) : r[q]) : 0; }
    private static double comb(double[] r, int q) { return (r[q] + .8 * v(r, 2 * q) + .5 * v(r, 3 * q) + .5 * v(r, 4 * q)) / 2.8; }
    private static double ponto(double[] r, int q) { double o = Math.log(6000.0 / q / 112) / Math.log(2); return comb(r, q) * Math.exp(-.5 * o * o / .49); }
    // afina o tempo olhando quatro batidas para tras
    private static double fino(double[] r, double q) { for (int m : new int[]{4, 2, 1}) { int c = (int) Math.round(q * m), b = -1; double t = -9; for (int i = c - m - 1; i <= c + m + 1; i++) if (i > 0 && i < r.length - 1 && r[i] > t) { t = r[i]; b = i; } if (b < 1) continue; double y = r[b - 1] - 2 * r[b] + r[b + 1]; return (b + (y < 0 ? Math.max(-.5, Math.min(.5, .5 * (r[b - 1] - r[b + 1]) / y)) : 0)) / m; } return q; }
}
