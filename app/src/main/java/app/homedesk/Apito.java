package app.homedesk;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

import org.json.JSONObject;

/** Aviso perto do jogo: aperta quando o juiz apitar, e o Moto passa a comemorar no tempo da TV. */
public class Apito extends BroadcastReceiver {
    private static final int ID = 8;
    static void olha(Context c, JSONObject j) {
        NotificationManager n = c.getSystemService(NotificationManager.class); JSONObject a = j.optJSONObject("apito"); if (a == null) { n.cancel(ID); return; }
        long em = a.optLong("em"), resta = em + 10 * 60000L - System.currentTimeMillis(); if (resta < 30000) return; String id = a.optString("id"); if (Moto.prefs(c).getString("v_apito", "").equals(id)) return; Moto.prefs(c).edit().putString("v_apito", id).apply();
        n.createNotificationChannel(new NotificationChannel("jogo", "Hora do jogo", NotificationManager.IMPORTANCE_DEFAULT));
        PendingIntent p = PendingIntent.getBroadcast(c, 8, new Intent(c, Apito.class).putExtra("id", id), PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT); String x = "Às " + new java.text.SimpleDateFormat("HH:mm", java.util.Locale.forLanguageTag("pt-BR")).format(new java.util.Date(em)) + ". Quando o juiz apitar na sua TV, aperta aqui, e o Moto vai no mesmo tempo que você.";
        n.notify(ID, base(c, a.optString("nome"), x).setTimeoutAfter(resta).setOngoing(true).addAction(new Notification.Action.Builder(null, "O juiz apitou", p).build()).build());
    }
    private static Notification.Builder base(Context c, String t, String x) { return new Notification.Builder(c, "jogo").setSmallIcon(R.drawable.ic_casa).setColor(c.getColor(R.color.coral)).setContentTitle(t).setContentText(x).setStyle(new Notification.BigTextStyle().bigText(x)).setContentIntent(PendingIntent.getActivity(c, 0, new Intent(c, MainActivity.class), PendingIntent.FLAG_IMMUTABLE)); }
    @Override public void onReceive(Context c, Intent i) {
        PendingResult p = goAsync(); String id = String.valueOf(i.getStringExtra("id")); NotificationManager n = c.getSystemService(NotificationManager.class);
        new Thread(() -> { String m; boolean ok = false; try { m = Moto.acao(c, new JSONObject().put("a", "apito").put("id", id).toString(), 8000).optString("msg", "Certo!"); ok = true; } catch (Exception e) { m = e.getMessage() == null ? "Não consegui falar com o Moto" : e.getMessage(); }
            if (ok) n.notify(ID, base(c, "Certo!", m).setTimeoutAfter(8000).setAutoCancel(true).build()); else { PendingIntent q = PendingIntent.getBroadcast(c, 8, new Intent(c, Apito.class).putExtra("id", id), PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT); n.notify(ID, base(c, m, "Aperta de novo quando o juiz apitar.").setTimeoutAfter(900000).addAction(new Notification.Action.Builder(null, "O juiz apitou", q).build()).build()); } p.finish(); }).start();
    }
}
