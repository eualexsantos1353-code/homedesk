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
python3 teste/toca.py --ver "Tudo certo?" || morreu
sleep 5; foto 3-casa
python3 teste/toca.py "TV" || morreu
sleep 4; foto 4-tv; adb shell input keyevent 24; sleep 2; grep -a "KEY input keyevent 24" /tmp/hd/adb.log || { echo "volume nao chegou"; morreu; }
adb shell input keyevent 4; sleep 2; foto 5-voltou
python3 teste/toca.py "Moto" || morreu
sleep 2; adb shell input swipe 500 1500 500 300; adb shell input swipe 500 1500 500 200; sleep 1; foto 6-ajustes
adb shell am force-stop app.homedesk; adb shell am start -n app.homedesk/.MainActivity; python3 teste/toca.py --ver "Tudo certo?" || morreu
# agora o celular virtual e o proprio Moto: o servidor responde em 127.0.0.1
adb shell pm clear app.homedesk; sleep 3; adb reverse tcp:8899 tcp:8899; adb shell am start -n app.homedesk/.MainActivity; python3 teste/toca.py --ver "Moto encontrado" || morreu
adb shell input tap 540 1250; sleep 2; adb shell input text abc123; adb shell input keyevent 66; python3 teste/toca.py --ver "Tudo certo?" || morreu
sleep 2; adb shell input swipe 500 1700 500 700; sleep 1; foto 7-sou-o-moto; python3 teste/toca.py "Virar painel" || morreu
sleep 9; foto 8-painel
K=$(mktemp); q(){ curl -s -b $K -c $K -H 'x-homedesk: 1' -H 'content-type: application/json' "http://127.0.0.1:8899/api/$1" -d "$2"; }
q entrar '{"senha":"abc123"}'; q acao '{"a":"painel","muda":{"noite":false,"ponto":{"x":0.3,"y":0.5,"r":0.08}}}'; sleep 7; foto 9-ponto
sleep 25; foto 10-x; q acao '{"a":"testalance","tipo":"gol"}'; sleep 7; foto 10-gol; sleep 25; foto 11-y; sleep 15; foto 11-z; adb logcat -d | grep -E "INFO:CONSOLE" | cut -c1-500 | tail -20 | sed 's/^/DIAG /'
echo PASSOU
