package app.homedesk;

import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInstaller;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;

/** Versao nova do proprio app, das releases do GitHub dele. */
final class Atualiza {
    private static final String REPO = "eualexsantos1353-code/homedesk";
    interface Passo { void vai(int p); }
    private static JSONObject achada; private static long quando;

    static long numero(String v) { long n = 0; for (String x : v.split("\\.")) n = n * 10000 + Long.parseLong(x); return n; }
    /** {versao, notas, url, sha} ou {} */
    static String procura(Context c) { return procura(c, false); }
    /** forca: ele tocou no botao ou abriu o app, entao pergunta de novo ao GitHub. Falhou: {erro}. */
    static synchronized String procura(Context c, boolean forca) {
        if (!forca && achada != null && System.currentTimeMillis() - quando < 30 * 60000) return achada.toString(); JSONObject o = new JSONObject();
        try { HttpURLConnection h = (HttpURLConnection) new URL("https://api.github.com/repos/" + REPO + "/releases/latest").openConnection(); h.setConnectTimeout(10000); h.setReadTimeout(15000); h.setRequestProperty("User-Agent", "HomeDesk"); if (h.getResponseCode() != 200) return "{\"erro\":true}";
            ByteArrayOutputStream b = new ByteArrayOutputStream(); byte[] t = new byte[8192]; int k; try (InputStream i = h.getInputStream()) { while ((k = i.read(t)) > 0) b.write(t, 0, k); }
            JSONObject j = new JSONObject(b.toString("UTF-8")); String v = j.optString("tag_name").replaceFirst("^v", ""); JSONArray a = j.optJSONArray("assets"); String eu = c.getPackageManager().getPackageInfo(c.getPackageName(), 0).versionName;
            if (v.matches("\\d+\\.\\d+\\.\\d+") && a != null && numero(v) > numero(eu)) for (int i = 0; i < a.length(); i++) { JSONObject x = a.getJSONObject(i); String u = x.optString("browser_download_url"), d = x.optString("digest"); if (u.startsWith("https://github.com/" + REPO + "/releases/download/") && u.endsWith(".apk") && d.matches("sha256:[0-9a-f]{64}")) { o.put("versao", v).put("notas", j.optString("body")).put("url", u).put("sha", d.substring(7)); break; } }
            achada = o; quando = System.currentTimeMillis();
        } catch (Exception e) { return "{\"erro\":true}"; }
        return o.toString();
    }
    static void instala(Context c, Passo p) throws Exception { instala(c, p, false); }
    static synchronized void instala(Context c, Passo p, boolean quieto) throws Exception {
        JSONObject n = new JSONObject(procura(c)); if (!n.has("url")) throw new IOException("Já está na versão mais nova");
        File f = new File(c.getCacheDir(), "novo.apk"); MessageDigest m = MessageDigest.getInstance("SHA-256"); HttpURLConnection h = (HttpURLConnection) new URL(n.getString("url")).openConnection(); h.setConnectTimeout(15000); h.setReadTimeout(30000); if (h.getResponseCode() != 200) throw new IOException("Não consegui baixar");
        long tot = h.getContentLengthLong(), foi = 0; int ult = -1; byte[] t = new byte[32768]; int k; try (InputStream i = h.getInputStream(); OutputStream o = new FileOutputStream(f)) { while ((k = i.read(t)) > 0) { o.write(t, 0, k); m.update(t, 0, k); foi += k; int q = tot > 0 ? (int) (foi * 99 / tot) : 0; if (q != ult) p.vai(ult = q); } }
        StringBuilder s = new StringBuilder(); for (byte b : m.digest()) s.append(String.format("%02x", b)); if (!s.toString().equals(n.getString("sha"))) { f.delete(); throw new IOException("O arquivo veio com defeito. Tenta de novo."); }
        PackageInstaller pi = c.getPackageManager().getPackageInstaller(); PackageInstaller.SessionParams sp = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL); sp.setAppPackageName(c.getPackageName()); if (quieto && android.os.Build.VERSION.SDK_INT >= 31) sp.setRequireUserAction(PackageInstaller.SessionParams.USER_ACTION_NOT_REQUIRED); int id = pi.createSession(sp);
        try (PackageInstaller.Session x = pi.openSession(id)) { try (InputStream i = new FileInputStream(f); OutputStream o = x.openWrite("a", 0, f.length())) { while ((k = i.read(t)) > 0) o.write(t, 0, k); x.fsync(o); } x.commit(PendingIntent.getBroadcast(c, 0, new Intent(c, Instalou.class).putExtra("quieto", quieto), PendingIntent.FLAG_MUTABLE | PendingIntent.FLAG_UPDATE_CURRENT).getIntentSender()); }
        f.delete();
    }
}
