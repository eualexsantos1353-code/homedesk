package app.homedesk;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/** Os alarmes ficam guardados aqui, no despertador do Android: tocam mesmo com o servidor parado ou sem internet. */
public class Alarme extends BroadcastReceiver {
    /** t = {rev, l:[{em, id, son, som, tv}]}, com as proximas horas ja calculadas pelo servidor. */
    static synchronized void guarda(Context c, String t) { try { JSONArray l = new JSONObject(t).getJSONArray("l"); Moto.prefs(c).edit().putString("al_l", l.toString()).apply(); agenda(c); } catch (JSONException ignored) { } }

    static synchronized void agenda(Context c) {
        SharedPreferences s = Moto.prefs(c); JSONObject m = null; long ag = System.currentTimeMillis();
        try { JSONArray l = new JSONArray(s.getString("al_l", "[]")); for (int i = 0; i < l.length(); i++) { JSONObject x = l.getJSONObject(i); if (x.getLong("em") > ag && (m == null || x.getLong("em") < m.getLong("em"))) m = x; }
            String so = s.getString("al_soneca", ""); if (!so.isEmpty()) { JSONObject x = new JSONObject(so); if (x.getLong("em") > ag && (m == null || x.getLong("em") < m.getLong("em"))) m = x; }
            AlarmManager a = c.getSystemService(AlarmManager.class); Intent i = new Intent(c, Alarme.class); if (m != null) i.putExtra("al", m.toString());
            PendingIntent p = PendingIntent.getBroadcast(c, 1, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
            if (m == null) { a.cancel(p); return; }
            a.setAlarmClock(new AlarmManager.AlarmClockInfo(m.getLong("em"), PendingIntent.getActivity(c, 2, new Intent(c, MainActivity.class), PendingIntent.FLAG_IMMUTABLE)), p);
        } catch (JSONException | SecurityException ignored) { }
    }
    static void soneca(Context c, JSONObject x) { try { JSONObject n = new JSONObject(x.toString()); n.put("em", System.currentTimeMillis() + Math.max(1, x.optInt("son", 10)) * 60000L); n.put("vez", x.optInt("vez") + 1); Moto.prefs(c).edit().putString("al_soneca", n.toString()).apply(); agenda(c); } catch (JSONException ignored) { } }
    static void semSoneca(Context c) { Moto.prefs(c).edit().remove("al_soneca").apply(); agenda(c); }

    @Override public void onReceive(Context c, Intent i) {
        String t = i.getStringExtra("al"); if (t != null) try { long em = new JSONObject(t).getLong("em"); if (Math.abs(System.currentTimeMillis() - em) < 10 * 60000L) c.startForegroundService(new Intent(c, Despertador.class).setAction("toca").putExtra("al", t)); } catch (JSONException ignored) { }
        agenda(c);
    }
}
