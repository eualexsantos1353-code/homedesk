package app.homedesk;

import android.Manifest;
import android.annotation.SuppressLint;
import android.content.Context;
import android.content.pm.PackageManager;
import android.media.AudioFormat;
import android.media.AudioRecord;
import android.media.MediaRecorder;

import org.json.JSONArray;
import org.json.JSONObject;
import org.vosk.LibVosk;
import org.vosk.LogLevel;
import org.vosk.Model;
import org.vosk.Recognizer;

import java.io.BufferedInputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;

/** O ouvido do Moto. Comeca desligado. O som e escutado aqui dentro, some na hora: nada e gravado e nada sai do aparelho.
 *  A unica coisa que vem da internet e o dicionario de portugues, baixado uma vez quando ligam o ouvido. */
final class Ouvido {
    interface Conta { void conta(String que, double nivel); }
    private static final String URL_PT = "https://raw.githubusercontent.com/eualexsantos1353-code/homedesk/main/modelo/ouvido-pt.zip", SHA_PT = "50ca867d8da4d739317c625c0b35d69755863ee91e14250cd6f7dd293a3813e1";
    private static final int TAXA = 16000, BLOCO = 1600; // um decimo de segundo
    private static final String[] FRASES = {"moto", "moto pausa", "moto pausar", "moto continua", "moto liga a televisão", "moto desliga a televisão", "moto ligar a televisão", "moto desligar a televisão", "moto liga a teve", "moto desliga a teve", "moto boa noite", "moto que horas são", "a moto", "da moto", "minha moto", "uma moto", "de moto", "[unk]"};
    // palavras parecidas entram de isca, para "motor", "foto" e "muito" nao virarem Moto
    private static final String ISCA = "motor morto noto nota foto fotos muito muita muitos todo toda tudo outro outra o obrigado voto pouco louco doutor por favor não sim eu você ele ela que como quando onde isso esse essa vai vamos foi tem aqui agora hoje amanhã ontem casa carro mais menos bom bem boa";
    private final Context c; private final Conta conta; private volatile Thread fio; private volatile boolean surdo;

    Ouvido(Context c, Conta k) { this.c = c.getApplicationContext(); conta = k; }
    static boolean pode(Context c) { return c.checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED; }
    boolean ligado() { return fio != null; }
    void liga() { if (fio != null || !pode(c)) return; Thread t = new Thread(this::vive, "ouvido"); fio = t; t.start(); }
    void desliga() { Thread t = fio; fio = null; if (t != null) t.interrupt(); }
    /** Enquanto o proprio Moto fala, ele nao se escuta. */
    void cala(boolean v) { surdo = v; }

    @SuppressLint("MissingPermission") private void vive() {
        Thread eu = Thread.currentThread(); AudioRecord a = null; Model m = null; Recognizer r = null;
        try {
            File d = modelo(eu); if (d == null || fio != eu) return; LibVosk.setLogLevel(LogLevel.WARNINGS); m = new Model(d.getPath()); r = new Recognizer(m, TAXA, frases()); r.setWords(true);
            int min = AudioRecord.getMinBufferSize(TAXA, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT);
            a = new AudioRecord(MediaRecorder.AudioSource.VOICE_RECOGNITION, TAXA, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT, Math.max(min, BLOCO * 8)); if (a.getState() != AudioRecord.STATE_INITIALIZED) { conta.conta("erro", 0); return; }
            a.startRecording(); conta.conta("pronto", 0); short[] b = new short[BLOCO], antes = new short[BLOCO * 3]; Nivel n = new Nivel(); int resto = 0;
            while (fio == eu) {
                int l = a.read(b, 0, BLOCO); if (l <= 0) { if (l < 0) { conta.conta("erro", 0); return; } continue; }
                if (surdo) { if (resto > 0) { r.reset(); resto = 0; } continue; }
                int q = n.le(b, l); if ((q & 2) != 0) conta.conta("grito", n.forte());
                if ((q & 1) != 0) { if (resto == 0) r.acceptWaveForm(antes, antes.length); resto = 9; } // comecou alguem a falar: inclui o pedacinho de antes
                if (resto > 0) { if (r.acceptWaveForm(b, l)) fala(r.getResult()); if (--resto == 0) { fala(r.getFinalResult()); r.reset(); } }
                System.arraycopy(antes, l, antes, 0, antes.length - l); System.arraycopy(b, 0, antes, antes.length - l, l);
            }
        } catch (Throwable e) { if (fio == eu) conta.conta("erro", 0); }
        finally { try { if (a != null) { a.stop(); a.release(); } } catch (Exception ignored) { } if (r != null) r.close(); if (m != null) m.close(); if (fio == eu) fio = null; }
    }
    private void fala(String json) { String q = entende(json); if (!q.isEmpty()) conta.conta(q, 0); }

    /** So vale se a frase comeca com "moto". */
    static String entende(String json) {
        try { JSONObject o = new JSONObject(json); String t = o.optString("text").trim(); if (!t.equals("moto") && !t.startsWith("moto ")) return ""; JSONArray l = o.optJSONArray("result"); if (l == null || l.length() == 0 || l.getJSONObject(0).optDouble("conf") < .5) return ""; return comando(t); } catch (Exception e) { return ""; }
    }
    static String comando(String t) {
        String s = t.length() <= 5 ? "" : t.substring(5); return s.isEmpty() ? "chama" : s.startsWith("pausa") ? "pausa" : s.equals("continua") ? "continua" : s.startsWith("desliga") ? "desliga" : s.startsWith("liga") ? "liga" : s.equals("boa noite") ? "noite" : s.startsWith("que horas") ? "horas" : "";
    }
    private static String frases() { JSONArray l = new JSONArray(); for (String s : FRASES) l.put(s); for (String s : ISCA.split(" ")) l.put(s); return l.toString(); }

    /** Mede o volume. Bit 1: tem alguem falando. Bit 2: barulho bem alto, tipo grito de gol. */
    static final class Nivel {
        private double chao = 120, pico; private int altos, pausa;
        int le(short[] b, int l) {
            double s = 0; for (int i = 0; i < l; i++) s += b[i] * (double) b[i]; double v = Math.sqrt(s / l); chao += (v - chao) * (v < chao ? .2 : .006); chao = Math.max(30, Math.min(3000, chao)); pico = Math.max(v, pico * .9);
            int q = v > chao * 1.9 && v > 110 ? 1 : 0; if (pausa > 0) pausa--; altos = v > Math.max(5200, chao * 6) ? altos + 1 : 0; if (altos >= 3 && pausa == 0) { pausa = 250; altos = 0; q |= 2; } return q;
        }
        double forte() { return Math.min(1, pico / 16000); }
    }

    private File modelo(Thread eu) {
        File f = new File(c.getFilesDir(), "ouvido"), d = new File(f, "pt"), ok = new File(f, "ok"); if (ok.exists() && new File(d, "final.mdl").exists()) return d; conta.conta("baixando", 0);
        for (int k = 0; k < 5 && fio == eu; k++) {
            File z = new File(c.getCacheDir(), "ouvido.zip"); HttpURLConnection h = null;
            try {
                h = (HttpURLConnection) new URL(URL_PT).openConnection(); h.setConnectTimeout(20000); h.setReadTimeout(30000); if (h.getResponseCode() != 200) throw new Exception("http"); MessageDigest s = MessageDigest.getInstance("SHA-256"); byte[] b = new byte[65536];
                try (InputStream i = new BufferedInputStream(h.getInputStream()); FileOutputStream o = new FileOutputStream(z)) { int l; long t = 0; while ((l = i.read(b)) > 0) { if (fio != eu || (t += l) > 60_000_000L) throw new Exception("para"); s.update(b, 0, l); o.write(b, 0, l); } }
                StringBuilder x = new StringBuilder(); for (byte y : s.digest()) x.append(String.format("%02x", y)); if (!x.toString().equals(SHA_PT)) throw new Exception("sha");
                String raiz = f.getCanonicalPath() + File.separator; try (ZipInputStream i = new ZipInputStream(new BufferedInputStream(new java.io.FileInputStream(z)))) { ZipEntry e; while ((e = i.getNextEntry()) != null) { File o = new File(f, e.getName()); if (!o.getCanonicalPath().startsWith(raiz)) throw new Exception("zip"); if (e.isDirectory()) { o.mkdirs(); continue; } o.getParentFile().mkdirs(); try (FileOutputStream w = new FileOutputStream(o)) { int l; while ((l = i.read(b)) > 0) w.write(b, 0, l); } } }
                z.delete(); if (ok.createNewFile() || ok.exists()) return d;
            } catch (Exception e) { z.delete(); try { Thread.sleep(15000L << k); } catch (InterruptedException x) { return null; } } finally { if (h != null) h.disconnect(); }
        }
        if (fio == eu) conta.conta("semdic", 0); return null;
    }
}
