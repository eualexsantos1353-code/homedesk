package app.homedesk;

import android.Manifest;
import android.app.Activity;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.ActivityInfo;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.Insets;
import android.hardware.biometrics.BiometricManager;
import android.hardware.biometrics.BiometricPrompt;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.CancellationSignal;
import android.os.PowerManager;
import android.os.SystemClock;
import android.view.Gravity;
import android.view.KeyEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;

import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.IOException;
import java.lang.ref.WeakReference;
import java.util.Collections;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class MainActivity extends Activity {
    private static final String BASE = "https://homedesk.app/";
    private static int quedas; private static long queda = -120000;
    private WebView web; private View cadeado; private FrameLayout raiz;
    private final ExecutorService fila = Executors.newCachedThreadPool(), teclas = Executors.newSingleThreadExecutor();
    private volatile boolean tvAcesa, painel, pausaLigar = true, segura; private static WeakReference<MainActivity> aqui = new WeakReference<>(null); private boolean naFrente, ouvindo; private long saiuFrente; private boolean travado, pedindo; private long saiu, ultTecla; private Sentidos sentidos; private Ouvido ouvido; private final Microfone mic = new Microfone(); private volatile boolean papo; private boolean querOuvir, pediuMic;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b); aqui = new WeakReference<>(this); painel = liga("painel", false) && Moto.logado(this); if (painel) preparaPainel();
        raiz = new FrameLayout(this); raiz.setBackgroundColor(painel ? 0xFF000000 : getColor(R.color.janela)); setContentView(raiz);
        if (Build.VERSION.SDK_INT >= 30) getWindow().setDecorFitsSystemWindows(false);
        raiz.setOnApplyWindowInsetsListener((v, i) -> {
            if (painel) return Build.VERSION.SDK_INT >= 30 ? WindowInsets.CONSUMED : i.consumeSystemWindowInsets();
            if (Build.VERSION.SDK_INT >= 30) { Insets s = i.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout()), t = i.getInsets(WindowInsets.Type.ime()); v.setPadding(s.left, s.top, s.right, Math.max(s.bottom, t.bottom)); return WindowInsets.CONSUMED; }
            v.setPadding(i.getSystemWindowInsetLeft(), i.getSystemWindowInsetTop(), i.getSystemWindowInsetRight(), i.getSystemWindowInsetBottom()); return i.consumeSystemWindowInsets(); });
        web = new WebView(this); web.setBackgroundColor(painel ? 0xFF000000 : getColor(R.color.janela)); web.setOverScrollMode(View.OVER_SCROLL_NEVER); web.setVerticalScrollBarEnabled(false);
        WebSettings s = web.getSettings(); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setAllowFileAccess(false); s.setAllowContentAccess(false); s.setTextZoom(100); s.setMediaPlaybackRequiresUserGesture(!painel); // som da torcida no gol
        web.addJavascriptInterface(new Ponte(), "HD");
        web.setWebViewClient(new WebViewClient() {
            /* se a placa de video ou a memoria derrubar a pagina, so a tela recomeca: o aplicativo nao fecha */
            @Override public boolean onRenderProcessGone(WebView w, android.webkit.RenderProcessGoneDetail d) { if (w != web) return true; raiz.removeView(w); w.destroy(); long n = SystemClock.elapsedRealtime(); quedas = n - queda < 120000 ? quedas + 1 : 0; queda = n; raiz.postDelayed(() -> { if (!isDestroyed() && !isFinishing()) recreate(); }, 300 + Math.min(quedas, 10) * 3000L); return true; }
            @Override public boolean shouldOverrideUrlLoading(WebView w, WebResourceRequest r) { return !r.getUrl().toString().startsWith(BASE); }
            @Override public WebResourceResponse shouldInterceptRequest(WebView w, WebResourceRequest r) { return serve(r.getUrl()); } });
        // a camera so abre no painel, para a pagina do proprio aplicativo, e depois que ligam nos ajustes e deixam aqui
        web.setWebChromeClient(new android.webkit.WebChromeClient() { @Override public void onPermissionRequest(android.webkit.PermissionRequest q) { runOnUiThread(() -> { String[] r = q.getResources(); if (painel && querVer && temCamera() && q.getOrigin().toString().startsWith("https://homedesk.app") && r.length == 1 && r[0].equals(android.webkit.PermissionRequest.RESOURCE_VIDEO_CAPTURE)) q.grant(r); else q.deny(); }); } });
        if (painel) raiz.post(this::escondeBarras);
        raiz.addView(web, new FrameLayout.LayoutParams(-1, -1)); montaCadeado(); if (!painel) setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED); // saindo do painel, a tela volta a ficar em pe
        web.loadUrl(painel ? BASE + "painel" : BASE);
        travado = !painel && trancar(); cadeado.setVisibility(travado ? View.VISIBLE : View.GONE); Vigia.agenda(this);
        if (painel) { sentidos = new Sentidos(this, (q, v, w) -> js("HDsente", q, v, w)); registerReceiver(apagou, new IntentFilter(Intent.ACTION_SCREEN_OFF)); ouvindo = true; Alarme.agenda(this); ouvido = new Ouvido(this, (q, v) -> js("HDouve", q, v), (v, w) -> js("HDritmo", v, w)); }
    }

    // ---------- botao de ligar do Moto ----------
    /** O Android nao entrega esse botao a ninguem. Mas a tela so apaga por ele (o painel a mantem acesa): percebe, acende de novo e pausa a TV. */
    private final BroadcastReceiver apagou = new BroadcastReceiver() { @Override public void onReceive(Context c, Intent i) {
        if (Despertador.tocando != null) { Despertador.manda(c, "para"); acende(c); return; }
        if (!painel || !pausaLigar || !segura || (!naFrente && SystemClock.elapsedRealtime() - saiuFrente > 3000)) return; acende(c); web.postDelayed(() -> js("HDtecla", "o"), 350); } };
    @SuppressWarnings("deprecation") static void acende(Context c) { try { c.getSystemService(PowerManager.class).newWakeLock(PowerManager.SCREEN_BRIGHT_WAKE_LOCK | PowerManager.ACQUIRE_CAUSES_WAKEUP, "homedesk:acende").acquire(4000); } catch (RuntimeException ignored) { } }
    /** O despertador avisa a tela. */
    /** Por que a atualizacao sozinha nao deu certo: aparece na tela do Moto. */
    static void renovou(String t) { MainActivity a = aqui.get(); if (a != null && !a.isDestroyed()) a.js("HDrenovou", t); }
    static void alarme(int v, String motivo) { MainActivity a = aqui.get(); if (a != null && !a.isDestroyed()) a.js("HDalarme", v, motivo); }

    /** Moto deitado na cabeceira: tela inteira, sempre acesa, por cima do bloqueio. */
    @SuppressWarnings("deprecation") private void preparaPainel() {
        setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_LANDSCAPE); setShowWhenLocked(true); setTurnScreenOn(true); getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        WindowManager.LayoutParams p = getWindow().getAttributes(); p.layoutInDisplayCutoutMode = Build.VERSION.SDK_INT >= 30 ? WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS : WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES; getWindow().setAttributes(p);
    }
    @SuppressWarnings("deprecation") private void escondeBarras() {
        if (Build.VERSION.SDK_INT >= 30) { android.view.WindowInsetsController c = getWindow().getInsetsController(); if (c != null) { c.setSystemBarsBehavior(android.view.WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE); c.hide(WindowInsets.Type.systemBars()); } return; }
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION); }
    /** Aberto de longe, pelo celular dele. */
    @Override protected void onNewIntent(android.content.Intent i) { super.onNewIntent(i); setIntent(i); if (liga("painel", false) && Moto.logado(this) && !painel) recreate(); }
    @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f && painel) escondeBarras(); }

    /** So arquivos do proprio app e a imagem da TV. Nada mais carrega. */
    private WebResourceResponse serve(Uri u) {
        String p = u.toString().startsWith(BASE) ? u.getPath() : null;
        try {
            if ("/tela".equals(p)) { Moto.Resposta r = Moto.pede(this, "GET", "/api/tela", null, 20000); if (r.codigo == 200) return new WebResourceResponse("image/png", null, 200, "OK", Collections.singletonMap("Cache-Control", "no-store"), new ByteArrayInputStream(r.dados)); }
            else if ("/mototela".equals(p)) { Moto.Resposta r = Moto.pede(this, "GET", "/api/mototela", null, 60000); if (r.codigo == 200) return new WebResourceResponse("image/png", null, 200, "OK", Collections.singletonMap("Cache-Control", "no-store"), new ByteArrayInputStream(r.dados)); }
            else if (p != null && p.matches("/escudo/\\d{1,8}")) { Moto.Resposta r = Moto.pede(this, "GET", "/api/escudo?" + p.substring(8), null, 15000); if (r.codigo == 200) return new WebResourceResponse("image/png", null, 200, "OK", Collections.singletonMap("Cache-Control", "max-age=604800"), new ByteArrayInputStream(r.dados)); }
            else if (p != null && p.matches("/arte/[0-9a-f]{20}")) { Moto.Resposta r = Moto.pede(this, "GET", "/api/arte?" + p.substring(6), null, 20000); if (r.codigo == 200) return new WebResourceResponse(r.dados[0] == (byte) 0x89 ? "image/png" : r.dados[0] == 'R' ? "image/webp" : "image/jpeg", null, 200, "OK", Collections.singletonMap("Cache-Control", "max-age=604800"), new ByteArrayInputStream(r.dados)); }
            else if (p != null && p.matches("/icone/[\\w.]{3,120}")) { Moto.Resposta r = Moto.pede(this, "GET", "/api/icone?" + p.substring(7), null, 40000); if (r.codigo == 200 && r.dados.length > 0) return new WebResourceResponse(r.dados[0] == (byte) 0x89 ? "image/png" : r.dados[0] == 'R' ? "image/webp" : "image/jpeg", null, 200, "OK", Collections.singletonMap("Cache-Control", "max-age=604800"), new ByteArrayInputStream(r.dados)); }
            else if ("/lumen.png".equals(p) || "/vibe.png".equals(p)) return new WebResourceResponse("image/png", null, getAssets().open(p.substring(1)));
            else if ("/".equals(p)) return new WebResourceResponse("text/html", "utf-8", getAssets().open("tela.html"));
            else if ("/painel".equals(p)) return new WebResourceResponse("text/html", "utf-8", getAssets().open("painel.html"));
            else if ("/cel".equals(p)) return new WebResourceResponse("text/html", "utf-8", getAssets().open("cel.html"));
            else if ("/app.js".equals(p) || "/avatar.js".equals(p) || "/avatar0.js".equals(p) || "/qual.js".equals(p) || "/casa.js".equals(p) || "/cel.js".equals(p) || "/cel2.js".equals(p)) return new WebResourceResponse("text/javascript", "utf-8", getAssets().open(p.substring(1)));
            else if (p != null && p.matches("/olho/[a-z0-9-]{2,40}\\.(js|json|bin|wasm)")) return new WebResourceResponse(p.endsWith(".js") ? "text/javascript" : p.endsWith(".json") ? "application/json" : p.endsWith(".wasm") ? "application/wasm" : "application/octet-stream", null, 200, "OK", Collections.singletonMap("Cache-Control", "no-store"), getAssets().open(p.substring(1)));
            else if ("/voz.json".equals(p)) return new WebResourceResponse("application/json", "utf-8", getAssets().open("voz.json"));
            else if ("/archivo.woff2".equals(p) || "/onest.woff2".equals(p) || "/mono.woff2".equals(p)) return new WebResourceResponse("font/woff2", null, getAssets().open(p.substring(1)));
        } catch (IOException ignored) { }
        return new WebResourceResponse("text/plain", "utf-8", 404, "Nao", Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
    }
    void js(String f, Object... a) { StringBuilder s = new StringBuilder("window." + f + "&&window." + f + "("); for (int i = 0; i < a.length; i++) s.append(i > 0 ? "," : "").append(a[i] instanceof String ? JSONObject.quote((String) a[i]) : String.valueOf(a[i])); String t = s.append(")").toString(); runOnUiThread(() -> { if (!isDestroyed()) web.evaluateJavascript(t, null); }); }

    private final class Ponte {
        @JavascriptInterface public void pede(int id, String metodo, String caminho, String corpo, int ms) {
            fila.execute(() -> { int c = 0; String t; try { Moto.Resposta r = Moto.pede(MainActivity.this, metodo, "/api/" + caminho, corpo, ms); c = r.codigo; t = r.texto(); if (caminho.equals("sair") || (c == 401 && !caminho.equals("entrar"))) Moto.sai(MainActivity.this); } catch (Exception e) { t = e instanceof Moto.Sumiu ? e.getMessage() : "O Moto não respondeu"; } js("HDvolta", id, c, t); }); }
        @JavascriptInterface public String info() {
            try { JSONObject j = new JSONObject(); j.put("versao", versao()); j.put("logado", Moto.logado(MainActivity.this)); j.put("ip", Moto.prefs(MainActivity.this).getString("ip", "")); j.put("temDigital", temDigital()); j.put("temIr", Ir.tem(MainActivity.this)); j.put("irSinal", Ir.sinal(MainActivity.this)); j.put("copia", new File(getFilesDir(), "moto.alma").exists()); j.put("almaEm", Moto.prefs(MainActivity.this).getLong("almaEm", 0)); j.put("digital", liga("digital", false)); j.put("volume", liga("volume", true)); j.put("avisos", liga("avisos", false)); j.put("sobrepor", android.provider.Settings.canDrawOverlays(MainActivity.this)); return j.toString(); } catch (Exception e) { return "{}"; } }
        @JavascriptInterface public void ajusta(String k, boolean v) { runOnUiThread(() -> {
            if (!k.equals("digital") && !k.equals("volume") && !k.equals("avisos")) return;
            if (k.equals("digital") && v) { pergunta(() -> { grava(k, true); js("HDinfo"); }, () -> js("HDinfo")); return; }
            if (k.equals("avisos") && v && Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) { requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 7); return; }
            grava(k, v); if (k.equals("avisos")) Vigia.agenda(MainActivity.this); js("HDinfo"); }); }
        @JavascriptInterface public void tv(boolean acesa) { tvAcesa = acesa; }
        @JavascriptInterface public void procura(String ip) { fila.execute(() -> { boolean ok = false; String m = ""; try { if (ip.matches("\\d{1,3}(\\.\\d{1,3}){3}")) { ok = Moto.usa(MainActivity.this, ip); m = "Não é o HomeDesk nesse endereço"; } else { Moto.acha(MainActivity.this, true); ok = true; } } catch (IOException e) { m = e.getMessage(); } js("HDachou", ok, m); }); }
        @JavascriptInterface public void novidade() { fila.execute(() -> js("HDnova", String.valueOf(Atualiza.procura(MainActivity.this, true)))); }
        @JavascriptInterface public void instala() {
            if (!getPackageManager().canRequestPackageInstalls()) { js("HDbaixa", -2, "Permite o HomeDesk instalar e toca de novo"); runOnUiThread(() -> startActivity(new android.content.Intent(android.provider.Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getPackageName())))); return; }
            fila.execute(() -> { try { Atualiza.instala(MainActivity.this, p -> js("HDbaixa", p, "")); js("HDbaixa", 100, ""); } catch (Exception e) { js("HDbaixa", -1, e.getMessage() == null ? "Não consegui atualizar" : e.getMessage()); } }); }
        /** So no Moto: troca o proprio app sem ninguem tocar na tela. O Android deixa, porque e o app atualizando ele mesmo. */
        @JavascriptInterface public void renova() { if (!painel) return; if (Despertador.tocando != null) { renovou("O alarme está tocando. Tenta depois"); return; } if (!getPackageManager().canRequestPackageInstalls()) { renovou("Falta deixar o HomeDesk instalar aplicativos neste celular"); return; } fila.execute(() -> { try { JSONObject n = new JSONObject(Atualiza.procura(MainActivity.this, true)); if (n.has("url")) Atualiza.instala(MainActivity.this, p -> { }, true); else renovou(n.has("erro") ? "O GitHub não respondeu" : "Já estou na versão mais nova"); } catch (Exception e) { renovou(e.getMessage() == null ? "Não consegui baixar" : e.getMessage()); } }); }
        /** A cor atras das barras do Android acompanha a tela aberta. */
        @JavascriptInterface public void barra(String cor) { if (cor.matches("#[0-9a-f]{6}")) runOnUiThread(() -> { if (!painel) raiz.setBackgroundColor(android.graphics.Color.parseColor(cor)); }); }
        @JavascriptInterface public void painel(boolean v) { runOnUiThread(() -> { if (v && !Moto.logado(MainActivity.this)) return; grava("painel", v); if (v != painel) recreate(); }); }
        @JavascriptInterface public void sobrepor() { runOnUiThread(() -> startActivity(new android.content.Intent(android.provider.Settings.ACTION_MANAGE_OVERLAY_PERMISSION, Uri.parse("package:" + getPackageName())))); }
        @JavascriptInterface public void brilho(double v) { runOnUiThread(() -> { if (!painel) return; WindowManager.LayoutParams p = getWindow().getAttributes(); float f = (float) Math.max(0, Math.min(1, v)); if (Math.abs(p.screenBrightness - f) > .004) { p.screenBrightness = f; getWindow().setAttributes(p); } }); }
        @JavascriptInterface public void acorda(boolean v) { runOnUiThread(() -> { if (!painel) return; segura = v; if (v) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); }); }
        @JavascriptInterface public void vira(boolean v) { runOnUiThread(() -> { int o = v ? ActivityInfo.SCREEN_ORIENTATION_REVERSE_LANDSCAPE : ActivityInfo.SCREEN_ORIENTATION_LANDSCAPE; if (painel && getRequestedOrientation() != o) setRequestedOrientation(o); }); }
        @JavascriptInterface public void ir(String q) { teclas.execute(() -> { if (!Ir.manda(MainActivity.this, q)) js("HDaviso", "O infravermelho do celular não respondeu"); }); }
        @JavascriptInterface public void irGuarda(String q) { Moto.prefs(MainActivity.this).edit().putString("ir", q.equals("inicio") || q.equals("liga") ? q : "").apply(); js("HDinfo"); }
        /** Volume da voz do Moto. So no painel. */
        @JavascriptInterface public void som(int v) { if (!painel) return; android.media.AudioManager m = getSystemService(android.media.AudioManager.class); int t = m.getStreamMaxVolume(android.media.AudioManager.STREAM_MUSIC); try { m.setStreamVolume(android.media.AudioManager.STREAM_MUSIC, Math.round(t * Math.max(0, Math.min(100, v)) / 100f), 0); } catch (SecurityException ignored) { } }
        /** Copia da vida do Moto, guardada neste celular para trazer ele de volta se o aparelho dele pifar. */
        @JavascriptInterface public void almaGuarda(String t) { if (t == null || t.isEmpty() || t.length() > 1500000) return; File f = new File(getFilesDir(), "moto.alma"), n = new File(getFilesDir(), "moto.alma.t"); try (java.io.FileOutputStream o = new java.io.FileOutputStream(n)) { o.write(t.getBytes(java.nio.charset.StandardCharsets.US_ASCII)); } catch (IOException e) { return; } if (n.renameTo(f)) Moto.prefs(MainActivity.this).edit().putLong("almaEm", System.currentTimeMillis()).apply(); }
        @JavascriptInterface public String almaPega() { try { return new String(java.nio.file.Files.readAllBytes(new File(getFilesDir(), "moto.alma").toPath()), java.nio.charset.StandardCharsets.US_ASCII); } catch (IOException e) { return ""; } }
        /** O ouvido do Moto. So no painel, e so depois que ligam nos ajustes e deixam aqui no aparelho. */
        @JavascriptInterface public String ouvido(boolean v) { if (!painel) return ""; boolean pode = Ouvido.pode(MainActivity.this); runOnUiThread(() -> { querOuvir = v; if (ouvido == null) return; if (!v) { if (papo) { js("HDpapo", "saiu"); soltaPapo(); } ouvido.desliga(); pediuMic = false; } else if (Ouvido.pode(MainActivity.this)) { if (naFrente) ouvido.liga(); } else if (!pediuMic) { pediuMic = true; requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, 8); } }); return pode ? "sim" : "pede"; }
        /** Conversa: so no painel, so com o ouvido ligado. Troca o ouvido pelo microfone da conversa, e devolve no fim. */
        @JavascriptInterface public void conversa(boolean v) { runOnUiThread(() -> { if (v && !painel) { if (!naFrente || papo || travado) { js("HDpapo", "erro"); return; } if (!Ouvido.pode(MainActivity.this)) { js("HDpapo", "pede"); requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, 9); return; } papo = true; mic.liga(s -> js("HDsom", s), () -> js("HDpapo", "erro")); } else if (v) { if (!painel || !querOuvir || !naFrente || papo || ouvido == null || !Ouvido.pode(MainActivity.this)) { js("HDpapo", "erro"); return; } papo = true; String f = ouvido.frase(); ouvido.desliga(); if (!f.isEmpty()) js("HDsom", f); mic.liga(s -> js("HDsom", s), () -> js("HDpapo", "erro")); } else soltaPapo(); }); }
        /** O olho do Moto: comeca desligado. Devolve se ja pode abrir a camera; se nao, o Android pergunta uma vez. */
        @JavascriptInterface public boolean camera(boolean v) { querVer = v && painel; if (!v || !painel) { pediuCam = false; return false; } if (temCamera()) return true; if (!pediuCam) { pediuCam = true; runOnUiThread(() -> requestPermissions(new String[]{Manifest.permission.CAMERA}, 10)); } return false; }
        /** Os nomes das rotinas que ele criou entram no que o ouvido reconhece. */
        @JavascriptInterface public void frases(String json) { runOnUiThread(() -> { if (Ouvido.rotinas(json) && ouvido != null && ouvido.ligado()) { ouvido.desliga(); web.postDelayed(() -> { if (ouvido != null && querOuvir && naFrente && !papo) ouvido.liga(); }, 700); } }); }
        @JavascriptInterface public void ouvidoCala(boolean v) { if (ouvido != null) ouvido.cala(v); }
        /** A tela carregou: conta de novo como esta a luz agora. */
        @JavascriptInterface public void sentidos() { runOnUiThread(() -> { if (sentidos != null && naFrente) { sentidos.desliga(); sentidos.liga(); } }); }
        @JavascriptInterface public void botao(boolean v) { pausaLigar = v; }
        @JavascriptInterface public void alarmes(String t) { if (t != null && t.length() < 40000 && Moto.prefs(MainActivity.this).getString("ip", "").equals("127.0.0.1")) Alarme.guarda(MainActivity.this, t); }
        @JavascriptInterface public String alarme() { return String.valueOf(Despertador.tocando); }
        @JavascriptInterface public void soneca() { Despertador.manda(MainActivity.this, "soneca"); }
        @JavascriptInterface public void para() { Despertador.manda(MainActivity.this, "para"); }
        @JavascriptInterface public void testa() { if (painel) startForegroundService(new Intent(MainActivity.this, Despertador.class).setAction("toca").putExtra("al", "{\"teste\":true}")); }
        /** No Moto: religa a Depuracao por Wi-Fi depois de reiniciar. So funciona se ele ja preparou a tela. */
        @JavascriptInterface public void depura() { if (!painel || checkSelfPermission(Manifest.permission.WRITE_SECURE_SETTINGS) != PackageManager.PERMISSION_GRANTED) return; try { if (android.provider.Settings.Global.getInt(getContentResolver(), "adb_wifi_enabled", 0) != 1) android.provider.Settings.Global.putInt(getContentResolver(), "adb_wifi_enabled", 1); } catch (RuntimeException ignored) { } }
        @JavascriptInterface public void vibra() { runOnUiThread(() -> web.performHapticFeedback(android.view.HapticFeedbackConstants.KEYBOARD_TAP)); }
    }
    String versao() { try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionName; } catch (Exception e) { return ""; } }
    private volatile boolean querVer; private boolean pediuCam;
    private boolean temCamera() { return checkSelfPermission(Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED; }
    private void soltaPapo() { if (!papo) return; papo = false; mic.desliga(); if (ouvido != null && querOuvir && naFrente) ouvido.liga(); }
    private boolean liga(String k, boolean p) { return Moto.prefs(this).getBoolean("aj_" + k, p); }
    private void grava(String k, boolean v) { Moto.prefs(this).edit().putBoolean("aj_" + k, v).apply(); }
    @Override public void onRequestPermissionsResult(int c, String[] p, int[] r) { if (c == 10) { js("HDcamera", r.length > 0 && r[0] == PackageManager.PERMISSION_GRANTED); return; } if (c == 9) { js("HDmic", r.length > 0 && r[0] == PackageManager.PERMISSION_GRANTED); return; } if (c == 8) { boolean ok = r.length > 0 && r[0] == PackageManager.PERMISSION_GRANTED; if (ok && ouvido != null && querOuvir && naFrente) ouvido.liga(); js("HDouve", ok ? "pode" : "naopode", 0); return; } if (c == 7) { boolean ok = r.length > 0 && r[0] == PackageManager.PERMISSION_GRANTED; grava("avisos", ok); Vigia.agenda(this); js("HDinfo"); if (!ok) js("HDaviso", "Libera as notificações do HomeDesk nas Configurações do celular"); } }

    // ---------- volume do celular mexe na TV ----------
    @Override public boolean dispatchKeyEvent(KeyEvent e) {
        int q = e.getKeyCode(); boolean vol = q == KeyEvent.KEYCODE_VOLUME_UP || q == KeyEvent.KEYCODE_VOLUME_DOWN; // no painel: soneca, se o alarme toca; senao, troca de tela
        if (vol && Despertador.tocando != null) { if (e.getAction() == KeyEvent.ACTION_DOWN && e.getRepeatCount() == 0) Despertador.manda(this, "soneca"); return true; }
        if (vol && painel) { if (e.getAction() == KeyEvent.ACTION_DOWN && e.getRepeatCount() == 0) js("HDtecla", q == KeyEvent.KEYCODE_VOLUME_UP ? "+" : "-"); return true; }
        int k = e.getKeyCode(); if ((k != KeyEvent.KEYCODE_VOLUME_UP && k != KeyEvent.KEYCODE_VOLUME_DOWN) || travado || painel || !tvAcesa || !Moto.logado(this) || !liga("volume", true)) return super.dispatchKeyEvent(e);
        if (e.getAction() == KeyEvent.ACTION_DOWN && SystemClock.uptimeMillis() - ultTecla > 160) { ultTecla = SystemClock.uptimeMillis(); String t = k == KeyEvent.KEYCODE_VOLUME_UP ? "mais" : "menos";
            teclas.execute(() -> { try { Moto.acao(this, "{\"a\":\"tecla\",\"t\":\"" + t + "\"}", 8000); js("HDvolume"); } catch (IOException x) { js("HDaviso", x.getMessage()); } }); }
        return true;
    }
    @SuppressWarnings("deprecation") @Override public void onBackPressed() { if (painel) return; if (travado) { super.onBackPressed(); return; } web.evaluateJavascript("window.HDvoltar?HDvoltar():false", r -> { if (!"true".equals(r)) moveTaskToBack(true); }); }

    // ---------- digital ----------
    private boolean temDigital() { BiometricManager m = getSystemService(BiometricManager.class); if (m == null) return false; return (Build.VERSION.SDK_INT >= 30 ? m.canAuthenticate(BiometricManager.Authenticators.BIOMETRIC_WEAK | BiometricManager.Authenticators.DEVICE_CREDENTIAL) : m.canAuthenticate()) == BiometricManager.BIOMETRIC_SUCCESS; }
    private boolean trancar() { return liga("digital", false) && Moto.logado(this) && temDigital(); }
    private void pergunta(Runnable sim, Runnable nao) {
        if (pedindo) return; pedindo = true; BiometricPrompt.Builder b = new BiometricPrompt.Builder(this).setTitle("HomeDesk").setSubtitle("Confirma que é você");
        if (Build.VERSION.SDK_INT >= 30) b.setAllowedAuthenticators(BiometricManager.Authenticators.BIOMETRIC_WEAK | BiometricManager.Authenticators.DEVICE_CREDENTIAL); else b.setDeviceCredentialAllowed(true);
        b.build().authenticate(new CancellationSignal(), getMainExecutor(), new BiometricPrompt.AuthenticationCallback() {
            @Override public void onAuthenticationSucceeded(BiometricPrompt.AuthenticationResult r) { pedindo = false; sim.run(); }
            @Override public void onAuthenticationError(int c, CharSequence m) { pedindo = false; nao.run(); } });
    }
    private void montaCadeado() {
        LinearLayout l = new LinearLayout(this); l.setOrientation(LinearLayout.VERTICAL); l.setGravity(Gravity.CENTER); l.setBackgroundColor(getColor(R.color.fundo)); l.setClickable(true);
        android.widget.ImageView i = new android.widget.ImageView(this); i.setImageResource(R.drawable.icone_f); int d = (int) getResources().getDisplayMetrics().density; l.addView(i, new LinearLayout.LayoutParams(150 * d, 150 * d));
        TextView t = new TextView(this); t.setText("HomeDesk travado"); t.setTextSize(22); t.setTextColor(getColor(R.color.texto)); t.setTypeface(null, android.graphics.Typeface.BOLD); l.addView(t);
        Button b = new Button(this); b.setText("Desbloquear"); b.setAllCaps(false); b.setTextSize(16); b.setTextColor(Color.rgb(42, 15, 7)); b.setBackgroundResource(R.drawable.w_coral); b.setStateListAnimator(null); LinearLayout.LayoutParams p = new LinearLayout.LayoutParams(200 * d, 52 * d); p.topMargin = 24 * d; l.addView(b, p); b.setOnClickListener(v -> abreCadeado());
        cadeado = l; raiz.addView(l, new ViewGroup.LayoutParams(-1, -1));
    }
    private void abreCadeado() { pergunta(() -> { travado = false; cadeado.setVisibility(View.GONE); }, () -> { }); }
    @Override protected void onResume() { super.onResume(); naFrente = true; if (sentidos != null) sentidos.liga(); if (ouvido != null && querOuvir) ouvido.liga(); if (!painel) js("HDinfo"); }
    @Override protected void onPause() { super.onPause(); naFrente = false; if (sentidos != null) sentidos.desliga(); if (papo) { js("HDpapo", "saiu"); soltaPapo(); } if (ouvido != null) ouvido.desliga(); saiuFrente = SystemClock.elapsedRealtime(); }
    @Override protected void onStart() { super.onStart(); if (!painel && saiu > 0 && SystemClock.elapsedRealtime() - saiu > 60000 && trancar()) { travado = true; cadeado.setVisibility(View.VISIBLE); } if (travado) cadeado.post(this::abreCadeado); web.onResume(); }
    @Override protected void onStop() { super.onStop(); saiu = SystemClock.elapsedRealtime(); web.onPause(); }
    @Override protected void onDestroy() { super.onDestroy(); mic.desliga(); if (ouvindo) unregisterReceiver(apagou); if (aqui.get() == this) aqui.clear(); fila.shutdown(); teclas.shutdown(); web.destroy(); }
}
