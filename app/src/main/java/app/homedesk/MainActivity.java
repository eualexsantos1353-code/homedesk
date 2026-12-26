package app.homedesk;

import android.Manifest;
import android.app.Activity;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.Insets;
import android.hardware.biometrics.BiometricManager;
import android.hardware.biometrics.BiometricPrompt;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.CancellationSignal;
import android.os.SystemClock;
import android.view.Gravity;
import android.view.KeyEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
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
import java.io.IOException;
import java.util.Collections;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class MainActivity extends Activity {
    private static final String BASE = "https://homedesk.app/";
    private WebView web; private View cadeado; private FrameLayout raiz;
    private final ExecutorService fila = Executors.newCachedThreadPool(), teclas = Executors.newSingleThreadExecutor();
    private volatile boolean tvAcesa; private boolean travado, pedindo; private long saiu, ultTecla;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        raiz = new FrameLayout(this); raiz.setBackgroundColor(getColor(R.color.fundo)); setContentView(raiz);
        if (Build.VERSION.SDK_INT >= 30) getWindow().setDecorFitsSystemWindows(false);
        raiz.setOnApplyWindowInsetsListener((v, i) -> {
            if (Build.VERSION.SDK_INT >= 30) { Insets s = i.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout()), t = i.getInsets(WindowInsets.Type.ime()); v.setPadding(s.left, s.top, s.right, Math.max(s.bottom, t.bottom)); return WindowInsets.CONSUMED; }
            v.setPadding(i.getSystemWindowInsetLeft(), i.getSystemWindowInsetTop(), i.getSystemWindowInsetRight(), i.getSystemWindowInsetBottom()); return i.consumeSystemWindowInsets(); });
        web = new WebView(this); web.setBackgroundColor(getColor(R.color.fundo)); web.setOverScrollMode(View.OVER_SCROLL_NEVER); web.setVerticalScrollBarEnabled(false);
        WebSettings s = web.getSettings(); s.setJavaScriptEnabled(true); s.setAllowFileAccess(false); s.setAllowContentAccess(false); s.setTextZoom(100);
        web.addJavascriptInterface(new Ponte(), "HD");
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView w, WebResourceRequest r) { return !r.getUrl().toString().startsWith(BASE); }
            @Override public WebResourceResponse shouldInterceptRequest(WebView w, WebResourceRequest r) { return serve(r.getUrl()); } });
        raiz.addView(web, new FrameLayout.LayoutParams(-1, -1)); montaCadeado(); web.loadUrl(BASE);
        travado = trancar(); cadeado.setVisibility(travado ? View.VISIBLE : View.GONE); Vigia.agenda(this);
    }

    /** So arquivos do proprio app e a imagem da TV. Nada mais carrega. */
    private WebResourceResponse serve(Uri u) {
        String p = u.toString().startsWith(BASE) ? u.getPath() : null;
        try {
            if ("/tela".equals(p)) { Moto.Resposta r = Moto.pede(this, "GET", "/api/tela", null, 20000); if (r.codigo == 200) return new WebResourceResponse("image/png", null, 200, "OK", Collections.singletonMap("Cache-Control", "no-store"), new ByteArrayInputStream(r.dados)); }
            else if ("/".equals(p)) return new WebResourceResponse("text/html", "utf-8", getAssets().open("tela.html"));
            else if ("/app.js".equals(p)) return new WebResourceResponse("text/javascript", "utf-8", getAssets().open("app.js"));
            else if ("/onest.woff2".equals(p) || "/mono.woff2".equals(p)) return new WebResourceResponse("font/woff2", null, getAssets().open(p.substring(1)));
        } catch (IOException ignored) { }
        return new WebResourceResponse("text/plain", "utf-8", 404, "Nao", Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
    }
    void js(String f, Object... a) { StringBuilder s = new StringBuilder("window." + f + "&&window." + f + "("); for (int i = 0; i < a.length; i++) s.append(i > 0 ? "," : "").append(a[i] instanceof String ? JSONObject.quote((String) a[i]) : String.valueOf(a[i])); String t = s.append(")").toString(); runOnUiThread(() -> { if (!isDestroyed()) web.evaluateJavascript(t, null); }); }

    private final class Ponte {
        @JavascriptInterface public void pede(int id, String metodo, String caminho, String corpo, int ms) {
            fila.execute(() -> { int c = 0; String t; try { Moto.Resposta r = Moto.pede(MainActivity.this, metodo, "/api/" + caminho, corpo, ms); c = r.codigo; t = r.texto(); if (caminho.equals("sair") || (c == 401 && !caminho.equals("entrar"))) Moto.sai(MainActivity.this); } catch (Exception e) { t = e instanceof Moto.Sumiu ? e.getMessage() : "O Moto não respondeu"; } js("HDvolta", id, c, t); }); }
        @JavascriptInterface public String info() {
            try { JSONObject j = new JSONObject(); j.put("versao", versao()); j.put("logado", Moto.logado(MainActivity.this)); j.put("ip", Moto.prefs(MainActivity.this).getString("ip", "")); j.put("temDigital", temDigital()); j.put("digital", liga("digital", false)); j.put("volume", liga("volume", true)); j.put("avisos", liga("avisos", false)); return j.toString(); } catch (Exception e) { return "{}"; } }
        @JavascriptInterface public void ajusta(String k, boolean v) { runOnUiThread(() -> {
            if (!k.equals("digital") && !k.equals("volume") && !k.equals("avisos")) return;
            if (k.equals("digital") && v) { pergunta(() -> { grava(k, true); js("HDinfo"); }, () -> js("HDinfo")); return; }
            if (k.equals("avisos") && v && Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) { requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 7); return; }
            grava(k, v); if (k.equals("avisos")) Vigia.agenda(MainActivity.this); js("HDinfo"); }); }
        @JavascriptInterface public void tv(boolean acesa) { tvAcesa = acesa; }
        @JavascriptInterface public void procura(String ip) { fila.execute(() -> { boolean ok = false; String m = ""; try { if (ip.matches("\\d{1,3}(\\.\\d{1,3}){3}")) { ok = Moto.usa(MainActivity.this, ip); m = "Não é o HomeDesk nesse endereço"; } else { Moto.acha(MainActivity.this, true); ok = true; } } catch (IOException e) { m = e.getMessage(); } js("HDachou", ok, m); }); }
        @JavascriptInterface public void novidade() { fila.execute(() -> js("HDnova", String.valueOf(Atualiza.procura(MainActivity.this)))); }
        @JavascriptInterface public void instala() {
            if (!getPackageManager().canRequestPackageInstalls()) { js("HDbaixa", -2, "Permite o HomeDesk instalar e toca de novo"); runOnUiThread(() -> startActivity(new android.content.Intent(android.provider.Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getPackageName())))); return; }
            fila.execute(() -> { try { Atualiza.instala(MainActivity.this, p -> js("HDbaixa", p, "")); js("HDbaixa", 100, ""); } catch (Exception e) { js("HDbaixa", -1, e.getMessage() == null ? "Não consegui atualizar" : e.getMessage()); } }); }
        @JavascriptInterface public void vibra() { runOnUiThread(() -> web.performHapticFeedback(android.view.HapticFeedbackConstants.KEYBOARD_TAP)); }
    }
    String versao() { try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionName; } catch (Exception e) { return ""; } }
    private boolean liga(String k, boolean p) { return Moto.prefs(this).getBoolean("aj_" + k, p); }
    private void grava(String k, boolean v) { Moto.prefs(this).edit().putBoolean("aj_" + k, v).apply(); }
    @Override public void onRequestPermissionsResult(int c, String[] p, int[] r) { if (c == 7) { boolean ok = r.length > 0 && r[0] == PackageManager.PERMISSION_GRANTED; grava("avisos", ok); Vigia.agenda(this); js("HDinfo"); if (!ok) js("HDaviso", "Libera as notificações do HomeDesk nas Configurações do celular"); } }

    // ---------- volume do celular mexe na TV ----------
    @Override public boolean dispatchKeyEvent(KeyEvent e) {
        int k = e.getKeyCode(); if ((k != KeyEvent.KEYCODE_VOLUME_UP && k != KeyEvent.KEYCODE_VOLUME_DOWN) || travado || !tvAcesa || !Moto.logado(this) || !liga("volume", true)) return super.dispatchKeyEvent(e);
        if (e.getAction() == KeyEvent.ACTION_DOWN && SystemClock.uptimeMillis() - ultTecla > 160) { ultTecla = SystemClock.uptimeMillis(); String t = k == KeyEvent.KEYCODE_VOLUME_UP ? "mais" : "menos";
            teclas.execute(() -> { try { Moto.acao(this, "{\"a\":\"tecla\",\"t\":\"" + t + "\"}", 8000); js("HDvolume"); } catch (IOException x) { js("HDaviso", x.getMessage()); } }); }
        return true;
    }
    @SuppressWarnings("deprecation") @Override public void onBackPressed() { if (travado) { super.onBackPressed(); return; } web.evaluateJavascript("window.HDvoltar?HDvoltar():false", r -> { if (!"true".equals(r)) moveTaskToBack(true); }); }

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
    @Override protected void onStart() { super.onStart(); if (saiu > 0 && SystemClock.elapsedRealtime() - saiu > 60000 && trancar()) { travado = true; cadeado.setVisibility(View.VISIBLE); } if (travado) cadeado.post(this::abreCadeado); web.onResume(); }
    @Override protected void onStop() { super.onStop(); saiu = SystemClock.elapsedRealtime(); web.onPause(); }
    @Override protected void onDestroy() { super.onDestroy(); fila.shutdown(); teclas.shutdown(); web.destroy(); }
}
