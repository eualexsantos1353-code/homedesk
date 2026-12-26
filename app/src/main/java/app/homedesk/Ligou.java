package app.homedesk;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.provider.Settings;

/** O Moto ligou (ou o app se atualizou): volta para o painel sozinho, se ele deixou. */
public class Ligou extends BroadcastReceiver {
    @Override public void onReceive(Context c, Intent i) {
        // o servidor do proprio Moto pede para abrir o painel; em outro celular nao faz nada
        if ("app.homedesk.PAINEL".equals(i.getAction())) { if (!"127.0.0.1".equals(Moto.prefs(c).getString("ip", "")) || !Moto.logado(c)) return; Moto.prefs(c).edit().putBoolean("aj_painel", true).apply(); }
        if (Moto.prefs(c).getBoolean("aj_painel", false) && Settings.canDrawOverlays(c)) c.startActivity(new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
    }
}
