package app.homedesk;

import android.annotation.SuppressLint;
import android.media.AudioFormat;
import android.media.AudioRecord;
import android.media.MediaRecorder;
import android.media.audiofx.AcousticEchoCanceler;
import android.media.audiofx.NoiseSuppressor;
import android.util.Base64;

/** So na conversa: depois que alguem chama "Moto!", entrega a fala para a tela mandar ao Google. Nada e gravado, e para junto com a conversa. */
final class Microfone {
    interface Som { void som(String pcm); }
    private static final int TAXA = 16000, BLOCO = 1600; // um decimo de segundo
    private volatile Thread fio;

    void liga(Som s, Runnable erro) { desliga(); Thread t = new Thread(() -> vive(s, erro), "conversa"); fio = t; t.start(); }
    void desliga() { fio = null; }

    @SuppressLint("MissingPermission") private void vive(Som s, Runnable erro) {
        Thread eu = Thread.currentThread(); AudioRecord a = null; AcousticEchoCanceler eco = null; NoiseSuppressor chiado = null;
        try {
            int min = AudioRecord.getMinBufferSize(TAXA, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT);
            for (int k = 0; k < 10 && fio == eu; k++) { // o ouvido ainda pode estar soltando o microfone
                a = new AudioRecord(MediaRecorder.AudioSource.VOICE_COMMUNICATION, TAXA, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT, Math.max(min, BLOCO * 8));
                if (a.getState() == AudioRecord.STATE_INITIALIZED) { a.startRecording(); if (a.getRecordingState() == AudioRecord.RECORDSTATE_RECORDING) break; }
                a.release(); a = null; Thread.sleep(150);
            }
            if (a == null) { if (fio == eu) erro.run(); return; }
            if (AcousticEchoCanceler.isAvailable() && (eco = AcousticEchoCanceler.create(a.getAudioSessionId())) != null) eco.setEnabled(true);
            if (NoiseSuppressor.isAvailable() && (chiado = NoiseSuppressor.create(a.getAudioSessionId())) != null) chiado.setEnabled(true);
            short[] b = new short[BLOCO];
            while (fio == eu) { int l = a.read(b, 0, BLOCO); if (l < 0) { if (fio == eu) erro.run(); return; } if (l > 0 && fio == eu) s.som(texto(b, l)); }
        } catch (Exception e) { if (fio == eu) erro.run(); }
        finally { try { if (eco != null) eco.release(); if (chiado != null) chiado.release(); if (a != null) { a.stop(); a.release(); } } catch (Exception ignored) { } if (fio == eu) fio = null; }
    }
    static String texto(short[] b, int l) { byte[] o = new byte[l * 2]; for (int i = 0; i < l; i++) { o[i * 2] = (byte) b[i]; o[i * 2 + 1] = (byte) (b[i] >> 8); } return Base64.encodeToString(o, Base64.NO_WRAP); }
}
