package app.homedesk;

import android.content.Context;
import android.content.SharedPreferences;
import android.net.ConnectivityManager;
import android.net.LinkAddress;
import android.net.LinkProperties;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import android.util.Base64;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.Inet4Address;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.KeyStore;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;

import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;

/** Tudo que fala com o celular velho: achar na rede, entrar e mandar pedidos. */
final class Moto {
    static final int PORTA = 8899;

    static final class Resposta { int codigo; byte[] dados = new byte[0]; String texto() { return new String(dados, StandardCharsets.UTF_8); }
        JSONObject json() { try { return new JSONObject(texto()); } catch (Exception e) { return new JSONObject(); } } }
    static final class Sumiu extends IOException { Sumiu(String m) { super(m); } }

    static SharedPreferences prefs(Context c) { return c.getSharedPreferences("homedesk", Context.MODE_PRIVATE); }
    static boolean logado(Context c) { return prefs(c).contains("token"); }

    // ---------- rede ----------
    static Network wifi(Context c) {
        ConnectivityManager cm = c.getSystemService(ConnectivityManager.class); Network cabo = null;
        for (Network n : cm.getAllNetworks()) { NetworkCapabilities k = cm.getNetworkCapabilities(n); if (k == null || k.hasTransport(NetworkCapabilities.TRANSPORT_VPN)) continue; if (k.hasTransport(NetworkCapabilities.TRANSPORT_WIFI)) return n; if (k.hasTransport(NetworkCapabilities.TRANSPORT_ETHERNET)) cabo = n; }
        return cabo;
    }
    static String meuIp(Context c) {
        Network n = wifi(c); if (n == null) return ""; LinkProperties l = c.getSystemService(ConnectivityManager.class).getLinkProperties(n); if (l == null) return "";
        for (LinkAddress a : l.getLinkAddresses()) if (a.getAddress() instanceof Inet4Address && a.getAddress().isSiteLocalAddress()) return a.getAddress().getHostAddress();
        return "";
    }

    private static Resposta cru(Context c, String ip, String metodo, String caminho, String corpo, String token, int ms) throws IOException {
        Network n = ip.startsWith("127.") ? null : wifi(c); URL u = new URL("http://" + ip + ":" + PORTA + caminho);
        HttpURLConnection h = (HttpURLConnection) (n != null ? n.openConnection(u) : u.openConnection());
        h.setConnectTimeout(3000); h.setReadTimeout(ms); h.setRequestMethod(metodo); h.setInstanceFollowRedirects(false); h.setUseCaches(false);
        h.setRequestProperty("x-homedesk", "1"); if (!token.isEmpty()) h.setRequestProperty("Cookie", "hd=" + token);
        byte[] b = corpo == null ? null : corpo.getBytes(StandardCharsets.UTF_8);
        if (b != null) { h.setDoOutput(true); h.setFixedLengthStreamingMode(b.length); h.setRequestProperty("Content-Type", "application/json"); }
        try { h.connect(); } catch (IOException e) { h.disconnect(); throw new Sumiu("sem conexao"); } // ainda nao mandou nada: pode tentar de novo
        try {
            if (b != null) h.getOutputStream().write(b);
            Resposta r = new Resposta(); r.codigo = h.getResponseCode(); InputStream in = r.codigo >= 400 ? h.getErrorStream() : h.getInputStream();
            if (in != null) { ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] t = new byte[16384]; int k; while ((k = in.read(t)) > 0) { o.write(t, 0, k); if (o.size() > 40_000_000) throw new IOException("grande demais"); } r.dados = o.toByteArray(); }
            if (caminho.equals("/api/entrar") && r.codigo == 200) { String s = h.getHeaderField("Set-Cookie"); if (s != null && s.startsWith("hd=") && s.length() >= 67) guardaToken(c, s.substring(3, 67), r.json().optString("papel")); }
            return r;
        } finally { h.disconnect(); }
    }

    /** Quem e que responde nesse endereco. null = nao e um HomeDesk; "" = versao antiga, sem identidade. */
    private static String quem(Context c, String ip) {
        try { Resposta r = cru(c, ip, "GET", "/api/oi", null, "", 3000); JSONObject j = r.json(); if (r.codigo == 200 && "homedesk".equals(j.optString("app"))) return j.optString("id");
            r = cru(c, ip, "GET", "/manifest.json", null, "", 3000); return "HomeDesk".equals(r.json().optString("name")) ? "" : null; } catch (IOException e) { return null; }
    }
    private static boolean serve(Context c, String ip) { String q = quem(c, ip), meu = prefs(c).getString("id", ""); if (q == null || (!meu.isEmpty() && !q.isEmpty() && !q.equals(meu))) return false; prefs(c).edit().putString("ip", ip).putString("id", q.isEmpty() ? meu : q).apply(); return true; }

    private static String certo = ""; // endereco ja conferido nesta rede: o token so vai para quem provou ser o Moto dele
    private static long procurou = 0;

    static synchronized String acha(Context c, boolean forca) throws Sumiu {
        Network w = wifi(c); String rede = w == null ? "sem" : w.toString(), ip = prefs(c).getString("ip", "");
        if (!forca && certo.equals(rede + ip) && !ip.isEmpty()) return ip;
        if ((ip.isEmpty() || ip.startsWith("127.")) && serve(c, "127.0.0.1")) { certo = rede + "127.0.0.1"; return "127.0.0.1"; } // este aparelho e o proprio Moto
        if (w == null) throw new Sumiu("Conecta no Wi-Fi de casa");
        if (!ip.isEmpty() && serve(c, ip)) { certo = rede + ip; return ip; }
        if (!forca && System.currentTimeMillis() - procurou < 20000) throw new Sumiu("Não achei o Moto");
        String eu = meuIp(c); if (eu.isEmpty()) throw new Sumiu("Conecta no Wi-Fi de casa");
        String base = eu.substring(0, eu.lastIndexOf('.') + 1);
        for (int espera : new int[]{900, 2500}) { // rede lenta: a segunda volta tem mais paciencia
            List<String> abertos = Collections.synchronizedList(new ArrayList<>()); ExecutorService ex = Executors.newFixedThreadPool(48);
            for (int i = 1; i < 255; i++) { String a = base + i; if (a.equals(eu)) continue; ex.execute(() -> { try (Socket s = new Socket()) { if (w != null) w.bindSocket(s); s.connect(new InetSocketAddress(a, PORTA), espera); abertos.add(a); } catch (IOException ignored) { } }); }
            ex.shutdown(); try { ex.awaitTermination(20, TimeUnit.SECONDS); } catch (InterruptedException ignored) { }
            ex.shutdownNow(); for (String a : new ArrayList<>(abertos)) if (serve(c, a)) { certo = rede + a; return a; }
        }
        procurou = System.currentTimeMillis();
        throw new Sumiu("Não achei o Moto no Wi-Fi");
    }
    static synchronized boolean usa(Context c, String ip) { if (serve(c, ip)) { certo = ""; return true; } return false; }
    static synchronized void esquece() { certo = ""; }

    static Resposta pede(Context c, String metodo, String caminho, String corpo, int ms) throws IOException {
        String token = token(c), ip = acha(c, false);
        try { return cru(c, ip, metodo, caminho, corpo, token, ms); }
        catch (Sumiu e) { esquece(); return cru(c, acha(c, false), metodo, caminho, corpo, token, ms); }
    }
    /** Para o widget e o atalho: devolve a frase para mostrar. */
    static JSONObject acao(Context c, String corpo, int ms) throws IOException { if (!logado(c)) throw new IOException("Abre o HomeDesk e entra"); Resposta r = pede(c, "POST", "/api/acao", corpo, ms); JSONObject j = r.json(); if (r.codigo == 401) throw new IOException("Abre o HomeDesk e entra de novo"); if (r.codigo != 200) throw new IOException(j.optString("erro", "Deu erro")); return j; }

    // ---------- token guardado com a chave do aparelho ----------
    private static SecretKey chave() throws Exception {
        KeyStore k = KeyStore.getInstance("AndroidKeyStore"); k.load(null); SecretKey s = (SecretKey) k.getKey("hd", null); if (s != null) return s;
        KeyGenerator g = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore");
        g.init(new KeyGenParameterSpec.Builder("hd", KeyProperties.PURPOSE_ENCRYPT | KeyProperties.PURPOSE_DECRYPT).setBlockModes(KeyProperties.BLOCK_MODE_GCM).setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE).build()); return g.generateKey();
    }
    private static synchronized void guardaToken(Context c, String t, String papel) throws IOException {
        try { Cipher x = Cipher.getInstance("AES/GCM/NoPadding"); x.init(Cipher.ENCRYPT_MODE, chave()); byte[] d = x.doFinal(t.getBytes(StandardCharsets.UTF_8));
            prefs(c).edit().putString("token", Base64.encodeToString(x.getIV(), Base64.NO_WRAP) + ":" + Base64.encodeToString(d, Base64.NO_WRAP)).putString("papel", papel).apply();
        } catch (Exception e) { throw new IOException("Não consegui guardar a entrada"); }
    }
    private static synchronized String token(Context c) {
        String s = prefs(c).getString("token", ""); if (s.isEmpty()) return "";
        try { String[] p = s.split(":"); Cipher x = Cipher.getInstance("AES/GCM/NoPadding"); x.init(Cipher.DECRYPT_MODE, chave(), new GCMParameterSpec(128, Base64.decode(p[0], Base64.NO_WRAP))); return new String(x.doFinal(Base64.decode(p[1], Base64.NO_WRAP)), StandardCharsets.UTF_8);
        } catch (Exception e) { sai(c); return ""; }
    }
    static void sai(Context c) { prefs(c).edit().remove("token").remove("papel").apply(); }
}
