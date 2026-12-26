package app.homedesk;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.provider.Settings;

/** O Moto ligou (ou o app se atualizou): volta para o painel sozinho, se ele deixou. */
public class Ligou extends BroadcastReceiver {
    @Override public void onReceive(Context c, Intent i) {
        if (Moto.prefs(c).getBoolean("aj_painel", false) && Settings.canDrawOverlays(c)) c.startActivity(new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
    }
}
