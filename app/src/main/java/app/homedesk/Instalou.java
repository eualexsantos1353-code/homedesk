package app.homedesk;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInstaller;
import android.widget.Toast;

/** O Android pede a confirmacao dele antes de instalar: aqui a tela dele e aberta. */
public class Instalou extends BroadcastReceiver {
    @SuppressWarnings("deprecation") @Override public void onReceive(Context c, Intent i) {
        int s = i.getIntExtra(PackageInstaller.EXTRA_STATUS, PackageInstaller.STATUS_FAILURE);
        if (i.getBooleanExtra("quieto", false) && s != PackageInstaller.STATUS_SUCCESS) { MainActivity.renovou(s == PackageInstaller.STATUS_PENDING_USER_ACTION ? "O Android pediu para confirmar. Atualize no próprio Moto" : s == PackageInstaller.STATUS_FAILURE_STORAGE ? "Falta espaço neste celular" : s == PackageInstaller.STATUS_FAILURE_CONFLICT ? "A assinatura não bateu com a instalada" : "O Android não deixou instalar (" + s + ")"); return; }
        if (s == PackageInstaller.STATUS_PENDING_USER_ACTION) { Intent x = i.getParcelableExtra(Intent.EXTRA_INTENT); if (x != null && !i.getBooleanExtra("quieto", false)) c.startActivity(x.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); }
        else if (s != PackageInstaller.STATUS_SUCCESS && s != PackageInstaller.STATUS_FAILURE_ABORTED && !i.getBooleanExtra("quieto", false)) Toast.makeText(c, "Não consegui instalar o HomeDesk novo", Toast.LENGTH_LONG).show();
    }
}
