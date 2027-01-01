#!/bin/bash
# instala o APK no emulador e usa de verdade, com um Moto e uma TV simulados
set -x; F=fotos; mkdir -p $F; foto(){ adb exec-out screencap -p > $F/$1.png; }
mostra(){ set +x; pip install -q pillow; python3 -c "import glob,base64,io;from PIL import Image
for f in sorted(glob.glob('$F/*.png')):
  i=Image.open(f).convert('RGB');i.thumbnail((360,800));o=io.BytesIO();i.save(o,'JPEG',quality=60);print('FOTO',f,base64.b64encode(o.getvalue()).decode())"; }
trap mostra EXIT
morreu(){ timeout 20 adb get-state >/dev/null 2>&1 || { echo '##[error]o celular virtual caiu, nao foi o app'; exit 1; }; foto erro; timeout 30 adb logcat -d -b crash | tail -60; timeout 30 adb logcat -d | grep -iE "app.homedesk|FATAL|am_crash|has died|Force finishing|lowmemory|tombstone" | grep -vE "AndroidRuntime: (Using|Calling|Leaving)" | tail -40; exit 1; }
adb install -r homedesk.apk || exit 1
adb root; sleep 3; adb wait-for-device; adb shell settings put global hide_error_dialogs 1; adb shell settings put secure immersive_mode_confirmations confirmed; sleep 30
adb shell svc wifi enable; for i in $(seq 1 20); do adb shell ip -4 addr show wlan0 2>/dev/null | grep -q "inet " && break; sleep 3; done
adb shell am start -n app.homedesk/.MainActivity; sleep 6; foto 1-entrada
# o emulador esta na rede 10.0.2.x e o Moto simulado responde em 10.0.2.2: ele tem que achar sozinho
acha(){ python3 teste/toca.py --ver "Moto encontrado" && return 0; for i in 1 2 3; do adb shell svc wifi disable; sleep 4; adb shell svc wifi enable; for j in $(seq 1 20); do adb shell ip -4 addr show wlan0 2>/dev/null | grep -q "inet " && break; sleep 3; done; sleep 8; python3 teste/toca.py "Procurar de novo"; python3 teste/toca.py --ver "Moto encontrado" && return 0; done; return 1; }
acha || morreu
adb shell input tap 540 1250; sleep 2 # o campo de senha nao aparece por nome no leitor de tela do teste
adb shell input text abc123; sleep 1; foto 2-senha; adb shell input keyevent 66
python3 teste/toca.py --ver "Ver tudo" || morreu
sleep 5; foto 3-casa
python3 teste/toca.py "Ver tudo" || morreu; sleep 2; foto 3b-tudo; python3 teste/toca.py "TV" || morreu
sleep 4; foto 4-tv; adb shell input keyevent 24; sleep 2; grep -a "KEY input keyevent 24" /tmp/hd/adb.log || { echo "volume nao chegou"; morreu; }
adb shell input keyevent 4; sleep 2; foto 5-voltou
python3 teste/toca.py "Ver tudo" || morreu; sleep 2; python3 teste/toca.py "Moto e ajustes" || morreu
sleep 2; adb shell input swipe 500 1500 500 300; adb shell input swipe 500 1500 500 200; sleep 1; foto 6-ajustes
adb shell input swipe 500 500 500 1800; adb shell input swipe 500 500 500 1800; sleep 1; python3 teste/toca.py "Painel"; sleep 14; foto 6b-previa
adb shell am force-stop app.homedesk; adb shell am start -n app.homedesk/.MainActivity; python3 teste/toca.py --ver "Ver tudo" || morreu
# agora o celular virtual e o proprio Moto: o servidor responde em 127.0.0.1
adb shell pm clear app.homedesk; sleep 3; adb reverse tcp:8899 tcp:8899; adb shell am start -n app.homedesk/.MainActivity; python3 teste/toca.py --ver "Moto encontrado" || morreu
adb shell input tap 540 1250; sleep 2; adb shell input text abc123; adb shell input keyevent 66; python3 teste/toca.py --ver "Ver tudo" || morreu
sleep 12; adb shell input swipe 500 1700 500 700 500; sleep 2; foto 7-sou-o-moto; python3 teste/toca.py "Virar painel" || morreu
sleep 9; foto 8-painel
K=$(mktemp); q(){ curl -s -b $K -c $K -H 'x-homedesk: 1' -H 'content-type: application/json' "http://127.0.0.1:8899/api/$1" -d "$2"; }
q entrar '{"senha":"abc123"}'; q acao '{"a":"painel","muda":{"noite":false,"ponto":{"x":0.3,"y":0.5,"r":0.08}}}'; sleep 7; foto 9-ponto
q acao '{"a":"testalance","tipo":"gol"}'; sleep 7; foto 10-gol; echo "KEY PLACAR $(curl -s -b $K -H 'x-homedesk: 1' http://127.0.0.1:8899/api/painel | jq -c .jogo) $(curl -s -o /dev/null -w '%{http_code} %{size_download}' -b $K -H 'x-homedesk: 1' 'http://127.0.0.1:8899/api/escudo?874')"; sleep 6
curl -s -b $K -H 'x-homedesk: 1' http://127.0.0.1:8899/api/estado | grep -q '"ligado":true' || morreu
# botoes do Moto: volume troca de tela, o de ligar pausa a TV e a tela volta sozinha
sleep 4; adb shell input keyevent 24; sleep 2; foto 10b-volume; adb shell input keyevent 25; sleep 1; N0=$(grep -ac "keyevent 85" /tmp/hd/adb.log); adb shell input keyevent 26; sleep 4
adb shell dumpsys power | grep -m1 "mWakefulness=" | sed 's/^/KEY /'; adb shell dumpsys power | grep -q "mWakefulness=Awake" || { echo 'KEY a tela nao voltou'; morreu; }; echo "KEY pausas $(( $(grep -ac "keyevent 85" /tmp/hd/adb.log) - N0 ))"; foto 10c-ligar
# sentidos: luz da sala, balanco, inclinacao e a mao passando na frente
S="adb emu sensor set"; $S light 200; $S acceleration 9.7:0.2:0.9; sleep 4; $S light 1; sleep 4; foto 10d-escuro; $S light 400; sleep 3; foto 10e-luz
N1=$(grep -ac "keyevent 85" /tmp/hd/adb.log); $S proximity 0; sleep 0.4; $S proximity 5; sleep 3; echo "KEY mao pausou $(( $(grep -ac "keyevent 85" /tmp/hd/adb.log) - N1 ))"
sleep 12; $S acceleration 7.5:6.2:0.9; sleep 2; foto 10f-inclina; $S acceleration 9.7:0.2:0.9; sleep 2; for i in 1 2 3 4 5 6; do $S acceleration 9.7:4:0.9; $S acceleration 9.7:-4:0.9; done; $S acceleration 9.7:0.2:0.9; sleep 1; foto 10g-mexe
# o ouvido: liga nos ajustes, baixa o dicionario e tem que comecar a escutar de verdade
adb shell pm grant app.homedesk android.permission.RECORD_AUDIO; q acao '{"a":"painel","muda":{"ouvir":true}}' >/dev/null; O=; for i in $(seq 1 30); do sleep 3; adb shell dumpsys audio | grep -iE "pack:app.homedesk.*(VOICE_RECOGNITION|src)|VOICE_RECOGNITION.*app.homedesk" && { O=1; break; }; done; echo "KEY ouvido ${O:-NAO} em $((i*3)) s"; foto 10h-ouvido; adb shell dumpsys audio | grep -iA6 "recording activity" | head -12 | sed 's/^/KEY rec /'; [ -n "$O" ] || adb logcat -d | grep -iE "vosk|jna|UnsatisfiedLink|homedesk" | tail -15 | sed 's/^/KEY log /'; q acao '{"a":"painel","muda":{"ouvir":false}}' >/dev/null; sleep 5
# o olho: com a camera do emulador, tem que abrir, carregar o reconhecimento e fechar quando desliga
adb shell pm grant app.homedesk android.permission.CAMERA; q acao '{"a":"painel","muda":{"camera":true}}' >/dev/null; O=; for i in $(seq 1 30); do sleep 3; adb logcat -d | grep -q "olho pronto" && { O=1; break; }; done; echo "KEY olho ${O:-NAO} em $((i*3)) s"; sleep 4; foto 10i-olho; adb logcat -d | grep -iE "olho|camera.*homedesk|PermissionRequest" | tail -12 | cut -c1-260 | sed 's/^/KEY cam /'; [ -n "$O" ] || morreu
q acao '{"a":"painel","muda":{"camera":false}}' >/dev/null; sleep 6; adb shell dumpsys media.camera | grep -iA6 "active camera clients" | head -8 | sed 's/^/KEY cam /'
# alarme de verdade, daqui a uns 2 minutos, com a TV desligada
echo Asleep > /tmp/hd/ac; HA=$(date -u -d '+130 seconds' +%H:%M); q acao "{\"a\":\"alarme\",\"op\":\"salva\",\"fuso\":0,\"al\":{\"h\":\"$HA\",\"dias\":[],\"son\":5,\"som\":\"amanhecer\"}}" | cut -c1-300; sleep 7
echo "KEY alarme $HA $(curl -s -b $K -H 'x-homedesk: 1' http://127.0.0.1:8899/api/estado | jq -c .alarmes)"; adb shell dumpsys alarm | grep -iA3 "alarm clock" | head -8 | sed 's/^/KEY /'
toca(){ adb shell dumpsys activity services app.homedesk | grep -q "isForeground=true"; }
for i in $(seq 1 45); do toca && break; sleep 4; done; toca && echo "KEY tocou em $((i*4)) s" || { echo 'KEY o alarme nao tocou'; morreu; }; sleep 4; foto 12-alarme; adb shell dumpsys audio | grep -m2 -i "USAGE_ALARM" | cut -c1-200 | sed 's/^/KEY /'
adb shell input keyevent 24; sleep 3; toca && { echo 'KEY a soneca nao parou'; morreu; }; adb shell dumpsys alarm | grep -iA2 "alarm clock" | head -4 | sed 's/^/KEY soneca /'
q acao '{"a":"alarme","op":"testa"}'; sleep 8; toca || { echo 'KEY o teste nao tocou'; morreu; }; adb shell input keyevent 26; sleep 4; toca && { echo 'KEY o botao de ligar nao parou'; morreu; }; adb shell dumpsys power | grep -q "mWakefulness=Awake" || morreu; echo 'KEY alarme ok'; foto 13-depois; echo Awake > /tmp/hd/ac
# com o painel fechado, o app busca o alarme quando o servidor avisa
sleep 25; q acao '{"a":"fechapainel"}'; sleep 8; python3 teste/toca.py --ver "Ver tudo" || morreu
q acao '{"a":"alarme","op":"salva","fuso":0,"al":{"h":"05:55","dias":[1,2,3,4,5,6,0],"son":10,"som":"sino"}}' > /dev/null; adb shell am broadcast -n app.homedesk/.Ligou -a app.homedesk.ALARMES; sleep 5; echo "KEY painel fechado $(curl -s -b $K -H 'x-homedesk: 1' http://127.0.0.1:8899/api/estado | jq -c .alarmes.noMoto)"
# abrir de longe: o servidor do Moto manda este aviso para o app
adb shell appops set app.homedesk SYSTEM_ALERT_WINDOW allow; adb shell input keyevent 3; sleep 4; T0=$(date +%s); adb shell am broadcast -n app.homedesk/.Ligou -a app.homedesk.PAINEL; sleep 12; foto 11-de-longe
curl -s -b $K -H 'x-homedesk: 1' http://127.0.0.1:8899/api/estado | grep -q '"ligado":true' || { echo 'nao abriu de longe'; morreu; }
# o corpo de gel do Moto tem que sair certo na placa de video, e nao virar uma bola
adb logcat -d | grep -q "gel: a placa nao fez a conta" && { echo "##[error]o corpo do Moto saiu quebrado"; morreu; }
adb logcat -d | grep -A12 "FATAL EXCEPTION" | grep -A12 homedesk && morreu
echo PASSOU
