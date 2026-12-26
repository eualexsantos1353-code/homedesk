package app.homedesk;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;

import org.json.JSONObject;

public class Widget extends AppWidgetProvider {
    @Override public void onUpdate(Context c, AppWidgetManager m, int[] ids) { mostra(c, null, null); }

    @Override public void onReceive(Context c, Intent i) {
        String a = i.getAction(); if (a == null || !a.startsWith("app.homedesk.")) { super.onReceive(c, i); return; }
        String corpo = a.endsWith("TIMER") ? "{\"a\":\"timer\",\"min\":30}" : a.endsWith("NOITE") ? "{\"a\":\"boanoite\"}" : "{\"a\":\"energia\",\"liga\":\"troca\"" + (Ir.tem(c) && !Ir.sinal(c).isEmpty() ? ",\"ir\":true}" : "}");
        PendingResult p = goAsync(); mostra(c, null, "Um instante...");
        new Thread(() -> { try { JSONObject j = Moto.acao(c, corpo, 20000); if (j.optBoolean("ir")) { boolean ok = Ir.manda(c, Ir.sinal(c)); mostra(c, null, ok ? "Sinal enviado, aponta pra TV" : "O infravermelho falhou"); return; } if (j.has("acesa")) guarda(c, j.optBoolean("acesa")); else if (a.endsWith("NOITE")) guarda(c, false); mostra(c, null, j.optString("msg", "Feito")); } catch (Exception e) { mostra(c, null, e.getMessage() == null ? "Não deu certo" : e.getMessage()); } finally { p.finish(); } }).start();
    }
    static void guarda(Context c, boolean acesa) { Moto.prefs(c).edit().putBoolean("acesa", acesa).apply(); }

    static void mostra(Context c, String titulo, String texto) {
        AppWidgetManager m = AppWidgetManager.getInstance(c); ComponentName n = new ComponentName(c, Widget.class); if (m.getAppWidgetIds(n).length == 0) return;
        boolean on = Moto.prefs(c).getBoolean("acesa", false); RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget);
        v.setTextViewText(R.id.t1, titulo != null ? titulo : on ? "TV ligada" : "TV"); v.setTextViewText(R.id.t2, texto != null ? texto : Moto.logado(c) ? "Toque num botão" : "Abre o app e entra");
        v.setInt(R.id.b1, "setBackgroundResource", on ? R.drawable.w_coral : R.drawable.w_botao);
        v.setOnClickPendingIntent(R.id.b1, toque(c, "ENERGIA")); v.setOnClickPendingIntent(R.id.b2, toque(c, "TIMER")); v.setOnClickPendingIntent(R.id.b3, toque(c, "NOITE"));
        v.setOnClickPendingIntent(R.id.w, PendingIntent.getActivity(c, 0, new Intent(c, MainActivity.class), PendingIntent.FLAG_IMMUTABLE)); m.updateAppWidget(n, v);
    }
    private static PendingIntent toque(Context c, String a) { return PendingIntent.getBroadcast(c, 0, new Intent(c, Widget.class).setAction("app.homedesk." + a), PendingIntent.FLAG_IMMUTABLE); }
}
