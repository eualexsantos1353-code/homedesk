package app.homedesk;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.media.AudioAttributes;
import android.media.AudioManager;
import android.media.MediaPlayer;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;
import android.os.SystemClock;
import android.provider.Settings;

import org.json.JSONException;
import org.json.JSONObject;

import java.io.IOException;

/** Toca o alarme: comeca baixinho e sobe em um minuto. Para sozinho em soneca depois de 10 minutos. */
public class Despertador extends Service {
    static volatile JSONObject tocando;
    private MediaPlayer som; private PowerManager.WakeLock trava; private long inicio; private int volAntes = -1; private final Handler h = new Handler(Looper.getMainLooper());

    static void manda(Context c, String acao) { if (tocando != null) c.startService(new Intent(c, Despertador.class).setAction(acao)); }
    @Override public IBinder onBind(Intent i) { return null; }
    @Override public int onStartCommand(Intent i, int f, int id) {
        String a = i == null ? "" : String.valueOf(i.getAction());
        if (a.equals("toca")) { JSONObject x = null; try { x = new JSONObject(i.getStringExtra("al")); } catch (JSONException | NullPointerException ignored) { }
            startForeground(5, aviso()); if (x == null) { if (tocando == null) acaba(""); return START_NOT_STICKY; } if (tocando == null) comeca(x); return START_REDELIVER_INTENT; }
        if (tocando == null) { stopSelf(); return START_NOT_STICKY; }
        if (a.equals("soneca")) { if (!tocando.optBoolean("teste")) Alarme.soneca(this, tocando); acaba("soneca"); }
        else if (a.equals("para")) { JSONObject x = tocando; if (!x.optBoolean("teste")) Alarme.semSoneca(this); if (x.optBoolean("tv")) new Thread(() -> { try { Moto.acao(this, "{\"a\":\"energia\",\"liga\":true}", 60000); } catch (IOException ignored) { } }).start(); acaba("para"); }
        return START_NOT_STICKY;
    }
    private PendingIntent pi(String a, int n) { return PendingIntent.getService(this, n, new Intent(this, Despertador.class).setAction(a), PendingIntent.FLAG_IMMUTABLE); }
    private Notification aviso() {
        NotificationManager nm = getSystemService(NotificationManager.class); NotificationChannel k = new NotificationChannel("alarme", "Alarme", NotificationManager.IMPORTANCE_HIGH); k.setSound(null, null); nm.createNotificationChannel(k); PendingIntent abre = PendingIntent.getActivity(this, 3, new Intent(this, MainActivity.class), PendingIntent.FLAG_IMMUTABLE);
        return new Notification.Builder(this, "alarme").setSmallIcon(R.drawable.ic_tv).setContentTitle("Alarme").setContentText("Hora de acordar").setCategory(Notification.CATEGORY_ALARM).setOngoing(true).setContentIntent(abre).setFullScreenIntent(abre, true)
            .addAction(new Notification.Action.Builder(null, "Soneca", pi("soneca", 11)).build()).addAction(new Notification.Action.Builder(null, "Parar", pi("para", 12)).build()).build();
    }
    @SuppressWarnings("deprecation") private void comeca(JSONObject x) {
        tocando = x; inicio = SystemClock.elapsedRealtime(); PowerManager pm = getSystemService(PowerManager.class); trava = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "homedesk:alarme"); trava.acquire(12 * 60000L); MainActivity.acende(this);
        AudioManager am = getSystemService(AudioManager.class); int mx = am.getStreamMaxVolume(AudioManager.STREAM_ALARM), quer = Math.max(1, Math.round(mx * .85f)); volAntes = am.getStreamVolume(AudioManager.STREAM_ALARM); try { if (volAntes < quer) am.setStreamVolume(AudioManager.STREAM_ALARM, quer, 0); else volAntes = -1; } catch (SecurityException e) { volAntes = -1; }
        String s = x.optString("som"); Uri meu = Uri.parse("android.resource://" + getPackageName() + "/" + (s.equals("sino") ? R.raw.sino : R.raw.amanhecer)), sis = s.equals("moto") ? RingtoneManager.getActualDefaultRingtoneUri(this, RingtoneManager.TYPE_ALARM) : null;
        if (sis == null || !toca(sis)) toca(meu);
        sobe(); if (Moto.logado(this)) { Moto.prefs(this).edit().putBoolean("aj_painel", true).apply(); if (Settings.canDrawOverlays(this)) try { startActivity(new Intent(this, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); } catch (RuntimeException ignored) { } }
        MainActivity.alarme(1, "");
        h.postDelayed(() -> { if (tocando != null) { if (tocando.optInt("vez") < 3 && !tocando.optBoolean("teste")) Alarme.soneca(this, tocando); acaba("soneca"); } }, 10 * 60000L);
    }
    private boolean toca(Uri u) {
        MediaPlayer m = new MediaPlayer(); try { m.setAudioAttributes(new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM).setContentType(AudioAttributes.CONTENT_TYPE_MUSIC).build()); m.setDataSource(this, u); m.setLooping(true); m.setVolume(.04f, .04f); m.prepare(); m.start(); som = m; return true; } catch (IOException | RuntimeException e) { m.release(); return false; }
    }
    private void sobe() { if (tocando == null || som == null) return; float p = Math.min(1f, (SystemClock.elapsedRealtime() - inicio) / 60000f), v = .04f + .96f * p * p; try { som.setVolume(v, v); } catch (IllegalStateException ignored) { } if (p < 1) h.postDelayed(this::sobe, 500); }
    private void acaba(String motivo) {
        h.removeCallbacksAndMessages(null); tocando = null; if (som != null) { try { som.stop(); } catch (IllegalStateException ignored) { } som.release(); som = null; }
        if (volAntes >= 0) { try { getSystemService(AudioManager.class).setStreamVolume(AudioManager.STREAM_ALARM, volAntes, 0); } catch (SecurityException ignored) { } volAntes = -1; }
        if (trava != null && trava.isHeld()) trava.release(); stopForeground(STOP_FOREGROUND_REMOVE); stopSelf(); if (!motivo.isEmpty()) MainActivity.alarme(0, motivo);
    }
    @Override public void onDestroy() { super.onDestroy(); if (tocando != null) acaba("soneca"); }
}
