package app.homedesk;

import android.content.Context;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;

/** O que o Moto sente pelo proprio celular: a luz da sala, o movel balancando, batidinhas, a inclinacao e uma mao chegando perto. Sem camera, sem microfone, e nada sai do aparelho. */
final class Sentidos implements SensorEventListener {
    interface Conta { void conta(String que, double a, double b); }
    private final SensorManager m; private final Conta conta; private final Handler h = new Handler(Looper.getMainLooper());
    private boolean ligado; private final float[] g = new float[3]; private final float[] base = new float[3]; private boolean temG, emTranco, torto; private long mexeu, contou, comecou, pertoEm, desde, inicioT, fimT, antesT, sujo, retoEm, incEm; private int batidas;
    private double pico, lado, luz = -1, luzDita = -1, luzNova = -1; private float longe = 1; private int quantos; private boolean perto;

    Sentidos(Context c, Conta k) { m = c.getSystemService(SensorManager.class); conta = k; }

    void liga() {
        if (ligado || m == null) return; ligado = true; temG = false; desde = SystemClock.elapsedRealtime(); luzDita = -1;
        Sensor l = m.getDefaultSensor(Sensor.TYPE_LIGHT), a = m.getDefaultSensor(Sensor.TYPE_ACCELEROMETER), p = m.getDefaultSensor(Sensor.TYPE_PROXIMITY);
        try { if (l != null) m.registerListener(this, l, SensorManager.SENSOR_DELAY_NORMAL, h); if (a != null) m.registerListener(this, a, 20000, h); if (p != null) { longe = p.getMaximumRange(); m.registerListener(this, p, SensorManager.SENSOR_DELAY_NORMAL, h); } } catch (RuntimeException ignored) { }
        conta.conta("tem", (l != null ? 1 : 0) + (a != null ? 2 : 0) + (p != null ? 4 : 0), 0);
    }
    void desliga() { if (!ligado) return; ligado = false; m.unregisterListener(this); h.removeCallbacks(firma); h.removeCallbacks(contaB); }

    // a luz so conta quando muda de verdade e fica: farol passando e a propria tela nao valem
    private final Runnable firma = new Runnable() { @Override public void run() { if (!ligado || luz < 0) return; if (Math.abs(Math.log((luz + 1) / (luzNova + 1))) > .5) { luzNova = luz; h.postDelayed(this, 900); return; } conta.conta("luz", luz, luzDita); luzDita = luz; } };

    @Override public void onSensorChanged(SensorEvent e) {
        long n = SystemClock.elapsedRealtime();
        if (e.sensor.getType() == Sensor.TYPE_LIGHT) {
            luz = e.values[0]; if (luzDita < 0) { luzDita = luz; conta.conta("luz", luz, -1); return; }
            h.removeCallbacks(firma); if (Math.abs(Math.log((luz + 1) / (luzDita + 1))) > .75) { luzNova = luz; h.postDelayed(firma, 900); }
        } else if (e.sensor.getType() == Sensor.TYPE_ACCELEROMETER) {
            if (!temG) { System.arraycopy(e.values, 0, g, 0, 3); System.arraycopy(e.values, 0, base, 0, 3); temG = true; retoEm = n; return; }
            float x = e.values[0] - g[0], y = e.values[1] - g[1], z = e.values[2] - g[2]; for (int i = 0; i < 3; i++) g[i] += (e.values[i] - g[i]) * .035f;
            double f = Math.sqrt(x * x + y * y + z * z); if (n - desde < 2500) { System.arraycopy(g, 0, base, 0, 3); return; }
            balanca(n, f, y); batida(n, f); inclina(n);
        } else if (e.sensor.getType() == Sensor.TYPE_PROXIMITY) {
            boolean p = e.values[0] < Math.min(longe, 5f); if (p == perto) return; perto = p; if (n - desde < 1500) return; // passou rapido na frente: e um aceno. ficou: tem uma mao ali
            if (p) { pertoEm = n; conta.conta("perto", 1, 0); } else { conta.conta("perto", 0, 0); if (pertoEm > 0 && n - pertoEm > 60 && n - pertoEm < 1100 && !presa(n)) conta.conta("mao", 1, 0); pertoEm = 0; }
        }
    }
    // sensor preso ou tela trincada: se ele pisca sem parar, nao e mao de ninguem
    private final java.util.ArrayDeque<Long> acenos = new java.util.ArrayDeque<>();
    private boolean presa(long n) { while (!acenos.isEmpty() && n - acenos.peek() > 60000) acenos.poll(); acenos.add(n); return acenos.size() > 6; }

    private void balanca(long n, double f, float y) { // deitado, o lado comprido da tela e o eixo y
        if (f > .55) { if (n - mexeu > 1200) { pico = 0; quantos = 0; comecou = n; } mexeu = n; quantos++; if (f > pico) { pico = f; lado = y; } }
        if (n - comecou > 260 && n - mexeu < 500 && quantos > 5 && n - contou > 220) { contou = n; conta.conta("mexe", pico, lado); pico *= .5; }
    }
    // batidinha: um tranco curto e seco, com silencio antes e depois. o grave da TV e continuo, entao nao conta
    private void batida(long n, double f) {
        if (f > .32) { if (!emTranco) { emTranco = true; inicioT = n; antesT = n - fimT; } fimT = n; return; }
        if (emTranco && n - fimT > 90) { emTranco = false; long dur = fimT - inicioT; if (dur > 170 || (batidas == 0 && antesT < 1200)) { batidas = 0; sujo = n; return; } if (n - sujo < 1200) return; batidas++; h.removeCallbacks(contaB); h.postDelayed(contaB, 650); }
    }
    private final Runnable contaB = new Runnable() { @Override public void run() { int b = batidas; batidas = 0; if (ligado && b > 0 && b < 4 && !emTranco && SystemClock.elapsedRealtime() - sujo > 1200) conta.conta("bate", b, 0); } };
    // quanto a tela inclinou para o lado, comparado com o jeito em que ele costuma ficar
    private void inclina(long n) {
        double a = Math.toDegrees(Math.asin(Math.max(-1, Math.min(1, g[1] / 9.81))) - Math.asin(Math.max(-1, Math.min(1, base[1] / 9.81))));
        if (Math.abs(a) < 6) { retoEm = n; for (int i = 0; i < 3; i++) base[i] += (g[i] - base[i]) * .0005f; if (torto) { torto = false; conta.conta("inclina", 0, 0); } return; }
        if (n - retoEm > 45000) { System.arraycopy(g, 0, base, 0, 3); return; } if (Math.abs(a) > 9) torto = true; if (torto && n - incEm > 120) { incEm = n; conta.conta("inclina", a, 0); }
    }
    @Override public void onAccuracyChanged(Sensor s, int v) { }
}
