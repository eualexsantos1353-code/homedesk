package app.homedesk;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.provider.Settings;

/** O Moto ligou (ou o app se atualizou): volta para o painel sozinho, se ele deixou. */
public class Ligou extends BroadcastReceiver {
    @Override public void onReceive(Context c, Intent i) {
        Alarme.agenda(c); String a = String.valueOf(i.getAction()); if (a.equals(Intent.ACTION_TIME_CHANGED) || a.equals(Intent.ACTION_TIMEZONE_CHANGED)) return;
        // alarme mudou com o painel fechado: busca a lista no servidor do proprio Moto
        if (a.equals("app.homedesk.ALARMES")) { if (!"127.0.0.1".equals(Moto.prefs(c).getString("ip", "")) || !Moto.logado(c)) return; PendingResult p = goAsync(); new Thread(() -> { try { Moto.Resposta r = Moto.pede(c, "GET", "/api/alarmes", null, 7000); if (r.codigo == 200) { Alarme.guarda(c, r.texto()); Moto.pede(c, "GET", "/api/alarmes?ok=" + r.json().optInt("rev"), null, 5000); } } catch (java.io.IOException ignored) { } p.finish(); }).start(); return; }
        // o servidor do proprio Moto pede para abrir o painel; em outro celular nao faz nada
        if ("app.homedesk.PAINEL".equals(i.getAction())) { if (!"127.0.0.1".equals(Moto.prefs(c).getString("ip", "")) || !Moto.logado(c)) return; Moto.prefs(c).edit().putBoolean("aj_painel", true).apply(); }
        if (Moto.prefs(c).getBoolean("aj_painel", false) && Settings.canDrawOverlays(c)) c.startActivity(new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
    }
}
