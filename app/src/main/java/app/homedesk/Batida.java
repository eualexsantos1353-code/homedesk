package app.homedesk;

/** Acha batidinhas no movel. Nao depende do Android: recebe a aceleracao e o tempo, devolve quantas batidas foram (0 enquanto nao decidiu).
 *  Compara cada tranco com o que o lugar vinha tremendo nos segundos anteriores, entao serve para movel duro, movel mole e para o grave da TV. */
final class Batida {
    private static final int N = 14; // 7 segundos, de meio em meio
    private final double[] pico = new double[N], ord = new double[N - 3]; private int cx; private long fatia = -1;
    private float ax, ay, az; private boolean tem, dentro; private double lim = .16, solta, ultimo, sujo, antes, entrou; private int n;

    void zera() { tem = false; n = 0; dentro = false; solta = 0; lim = .16; fatia = -1; java.util.Arrays.fill(pico, 0); }

    int le(long nanos, float x, float y, float z) {
        double t = nanos / 1e9; if (!tem) { ax = x; ay = y; az = z; tem = true; ultimo = entrou = t - 9; sujo = t - .5; antes = t; return 0; }
        double dt = Math.max(.001, Math.min(.05, t - antes)); antes = t;
        double dx = x - ax, dy = y - ay, dz = z - az, j = Math.sqrt(dx * dx + dy * dy + dz * dz); ax = x; ay = y; az = z;
        long f = (long) (t * 2);
        if (f != fatia) { // o normal do lugar: o pico de cada meio segundo, deixando de fora o ultimo segundo e meio. o do meio da fila, para um tranco solto nao atrapalhar
            fatia = f; cx = (cx + 1) % N; pico[cx] = 0; for (int i = 0; i < N - 3; i++) ord[i] = pico[(cx + 1 + i) % N]; java.util.Arrays.sort(ord); lim = Math.max(.16, ord[(N - 3) * 6 / 10] * 2.1);
        }
        if (j > pico[cx]) pico[cx] = j;
        solta = Math.max(j, solta * Math.exp(-dt / .025)); // o rabo da vibracao
        if (!dentro && j > lim) {
            dentro = true; entrou = t; if (t - ultimo > .75) n = 0; if (t - ultimo > .09) n++; ultimo = t;
        } else if (dentro) {
            if (solta < lim * .6) dentro = false; else if (t - entrou > .45) { sujo = t; n = 0; } // nao e batida: e balanco
        }
        if (n > 0 && !dentro && t - ultimo > .75) { int r = n; n = 0; if (r <= 3 && t - sujo > 1.1) return r; if (r > 3) sujo = t; }
        return 0;
    }
}
