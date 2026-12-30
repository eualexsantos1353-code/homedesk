package app.homedesk;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.job.JobInfo;
import android.app.job.JobParameters;
import android.app.job.JobScheduler;
import android.app.job.JobService;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Network;

import org.json.JSONObject;

/** De tempos em tempos, no Wi-Fi, pergunta ao Moto se esta tudo bem. Avisa uma vez por problema. */
public class Vigia extends JobService {
    static void agenda(Context c) {
        JobScheduler s = c.getSystemService(JobScheduler.class); if (!Moto.prefs(c).getBoolean("aj_avisos", false)) { s.cancel(1); return; } if (s.getPendingJob(1) != null) return;
        s.schedule(new JobInfo.Builder(1, new ComponentName(c, Vigia.class)).setPeriodic(15 * 60000L).setRequiredNetworkType(JobInfo.NETWORK_TYPE_UNMETERED).setPersisted(true).build());
    }
    @Override public boolean onStartJob(JobParameters p) { new Thread(() -> { try { olha(this); } catch (Exception ignored) { } jobFinished(p, false); }).start(); return true; }
    @Override public boolean onStopJob(JobParameters p) { return false; }

    static void olha(Context c) {
        if (!Moto.logado(c)) return; SharedPreferences s = Moto.prefs(c); SharedPreferences.Editor e = s.edit(); Network w = Moto.wifi(c); String rede = w == null ? "" : String.valueOf(w.getNetworkHandle());
        JSONObject j; try { Moto.Resposta r = Moto.pede(c, "GET", "/api/avisos", null, 25000); if (r.codigo != 200) return; j = r.json(); }
        catch (Exception x) { // so conta como sumido se ele respondia nesta mesma conexao: fora de casa nao avisa
            if (rede.isEmpty() || !rede.equals(s.getString("v_rede", ""))) return; int n = s.getInt("v_falhou", 0) + 1; e.putInt("v_falhou", n).apply(); if (n == 2) avisa(c, 1, "O Moto sumiu", "Ele não responde no Wi-Fi. Pode estar sem bateria ou desligado."); return; }
        e.putString("v_rede", rede).putInt("v_falhou", 0); NotificationManager nm = c.getSystemService(NotificationManager.class); nm.cancel(1); Widget.guarda(c, j.optBoolean("acesa"));
        if ("dono".equals(j.optString("papel"))) {
            JSONObject b = j.optJSONObject("bat"); boolean baixa = b != null && b.optInt("p", 100) <= 20 && !b.optBoolean("carga"), quente = b != null && b.optDouble("t") >= 45, parada = !j.optBoolean("ponte", true);
            uma(c, s, e, "v_baixa", baixa, 2, "Bateria do Moto baixa", b == null ? "" : "Está em " + b.optInt("p") + "%. Coloca ele na tomada."); uma(c, s, e, "v_quente", quente, 3, "O Moto está quente", b == null ? "" : b.optDouble("t") + " °C. Tira ele da tomada."); uma(c, s, e, "v_parada", parada, 4, "A ponte da TV parou", "Abre o HomeDesk e toca em Tudo certo?");
            String ps = j.optString("ps"); boolean venceu = ps.equals("venceu"), perto = ps.matches("\\d+"); int cheia = j.optInt("cheia");
            uma(c, s, e, "v_ps", venceu, 8, "A PlayStation desconectou", "A ligação venceu e o Moto não vê mais os seus jogos. Abre o HomeDesk em Moto > Painel e conecta de novo."); uma(c, s, e, "v_psp", perto, 9, "A PlayStation vence logo", perto ? "Falta" + (ps.equals("1") ? " 1 dia" : "m " + ps + " dias") + ". Conecta de novo em Moto > Painel para o Moto não perder os seus jogos." : "");
            uma(c, s, e, "v_cheia", cheia > 0, 10, "Bateria do Moto sempre cheia", "Há " + cheia + " dias em 100%, e isso gasta a bateria. Liga a proteção de carga nas Configurações dele, ou tira da tomada até uns 40%.");
            long me = j.optLong("mexeram"); if (me > s.getLong("v_mexeram", 0)) { e.putLong("v_mexeram", me); if (System.currentTimeMillis() - me < 36 * 3600000L) avisa(c, 7, "Mexeram no Moto", "Foi " + new java.text.SimpleDateFormat("dd/MM 'às' HH:mm", java.util.Locale.forLanguageTag("pt-BR")).format(new java.util.Date(me)) + ", sem nenhum celular da casa no Wi-Fi."); }
            String l = j.optString("lumen"), antes = s.getString("v_lumen", ""); if (!l.isEmpty()) { if (!antes.isEmpty() && !antes.equals(l)) avisa(c, 5, "Lumen " + l + " na TV", "A TV já está com essa versão."); e.putString("v_lumen", l); }
        }
        e.apply(); try { Apito.olha(c, j); } catch (Exception ignored) { } Widget.mostra(c, null, null);
        String n = Atualiza.procura(c); try { String v = new JSONObject(n).optString("versao"); if (!v.isEmpty() && !v.equals(s.getString("v_app", ""))) { s.edit().putString("v_app", v).apply(); avisa(c, 6, "HomeDesk " + v + " saiu", "Toque para abrir e atualizar."); } } catch (Exception ignored) { }
    }
    private static void uma(Context c, SharedPreferences s, SharedPreferences.Editor e, String k, boolean mal, int id, String t, String x) { if (mal && !s.getBoolean(k, false)) avisa(c, id, t, x); if (!mal) c.getSystemService(NotificationManager.class).cancel(id); e.putBoolean(k, mal); }
    private static void avisa(Context c, int id, String t, String x) {
        NotificationManager n = c.getSystemService(NotificationManager.class); n.createNotificationChannel(new NotificationChannel("casa", "Avisos da casa", NotificationManager.IMPORTANCE_DEFAULT));
        n.notify(id, new Notification.Builder(c, "casa").setSmallIcon(R.drawable.ic_casa).setColor(c.getColor(R.color.coral)).setContentTitle(t).setContentText(x).setStyle(new Notification.BigTextStyle().bigText(x)).setAutoCancel(true).setContentIntent(PendingIntent.getActivity(c, 0, new Intent(c, MainActivity.class), PendingIntent.FLAG_IMMUTABLE)).build());
    }
}
