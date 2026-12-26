#!/bin/bash
# instala o APK no emulador e usa de verdade, com um Moto e uma TV simulados
set -x; F=fotos; mkdir -p $F; foto(){ adb exec-out screencap -p > $F/$1.png; }
morreu(){ foto erro; adb logcat -d | grep -E "AndroidRuntime|chromium|homedesk" | tail -60; exit 1; }
adb install -r homedesk.apk || exit 1
adb root; sleep 3; adb wait-for-device
adb shell am start -W -n app.homedesk/.MainActivity; sleep 6; foto 1-entrada
python3 teste/toca.py "Digitar o IP" || morreu
sleep 1; python3 teste/toca.py "IP do Moto"; adb shell input text 10.0.2.2; sleep 1; python3 teste/toca.py "Usar esse" || morreu
python3 teste/toca.py --ver "Moto encontrado" || morreu
python3 teste/toca.py "Senha" || morreu
adb shell input text abc123; sleep 1; foto 2-senha; adb shell input keyevent 66
python3 teste/toca.py --ver "Tudo certo?" || morreu
sleep 5; foto 3-casa
python3 teste/toca.py "TV" || morreu
sleep 4; foto 4-tv; adb shell input keyevent 24; sleep 2; grep -a "KEY input keyevent 24" /tmp/hd/adb.log || { echo "volume nao chegou"; morreu; }
adb shell input keyevent 4; sleep 2; foto 5-voltou
python3 teste/toca.py "Moto" || morreu
sleep 2; adb shell input swipe 500 1500 500 300; adb shell input swipe 500 1500 500 200; sleep 1; foto 6-ajustes
adb shell am force-stop app.homedesk; adb shell am start -W -n app.homedesk/.MainActivity; python3 teste/toca.py --ver "Tudo certo?" || morreu
adb logcat -d | grep -A12 "FATAL EXCEPTION" | grep -A12 homedesk && morreu
echo PASSOU
