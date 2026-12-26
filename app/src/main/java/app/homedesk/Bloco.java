package app.homedesk;

import android.service.quicksettings.Tile;
import android.service.quicksettings.TileService;

import org.json.JSONObject;

/** Botao da TV na barra de atalhos do celular. */
public class Bloco extends TileService {
    private void pinta(boolean on, String s) { Tile t = getQsTile(); if (t == null) return; t.setState(on ? Tile.STATE_ACTIVE : Tile.STATE_INACTIVE); t.setLabel("TV"); t.setSubtitle(s); t.updateTile(); }
    @Override public void onStartListening() { boolean on = Moto.prefs(this).getBoolean("acesa", false); pinta(on, on ? "Ligada" : "Desligada");
        new Thread(() -> { try { Moto.Resposta r = Moto.pede(this, "GET", "/api/avisos", null, 12000); if (r.codigo == 200) { boolean a = r.json().optBoolean("acesa"); Widget.guarda(this, a); getMainExecutor().execute(() -> pinta(a, a ? "Ligada" : "Desligada")); } } catch (Exception ignored) { } }).start(); }
    @Override public void onClick() { if (isLocked()) { unlockAndRun(this::troca); } else troca(); }
    private void troca() { pinta(Moto.prefs(this).getBoolean("acesa", false), "Um instante...");
        new Thread(() -> { String s; boolean a = Moto.prefs(this).getBoolean("acesa", false); try { JSONObject j = Moto.acao(this, "{\"a\":\"energia\",\"liga\":\"troca\"" + (Ir.tem(this) && !Ir.sinal(this).isEmpty() ? ",\"ir\":true}" : "}"), 25000); if (j.optBoolean("ir")) { s = Ir.manda(this, Ir.sinal(this)) ? "Sinal enviado" : "Falhou"; } else { a = j.optBoolean("acesa"); Widget.guarda(this, a); s = a ? "Ligada" : "Desligada"; } } catch (Exception e) { s = "Não respondeu"; }
            boolean f = a; String g = s; getMainExecutor().execute(() -> pinta(f, g)); }).start(); }
}
