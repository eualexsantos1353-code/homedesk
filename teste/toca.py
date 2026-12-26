# acha um texto na tela do emulador e toca nele:  toca.py "Entrar" | --ver "Desligar TV"
import subprocess, sys, re, time
def sh(*a):
    try: return subprocess.run(['adb', *a], capture_output=True, text=True, timeout=40).stdout
    except subprocess.TimeoutExpired: return ''
ver = sys.argv[1] == '--ver'; alvo = sys.argv[2 if ver else 1]
def campo(n, c): m = re.search(r' %s="([^"]*)"' % c, n); return m.group(1).strip() if m else ''
for i in range(12):
    sh('shell', 'uiautomator', 'dump', '/sdcard/u.xml'); x = sh('shell', 'cat', '/sdcard/u.xml')
    if "isn't responding" in x: # travou o proprio Android do emulador
        m = re.search(r'text="Wait"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"', x)
        if m: a, b, c, e = map(int, m.groups()); sh('shell', 'input', 'tap', str((a + c) // 2), str((b + e) // 2))
        time.sleep(3); continue
    if x and 'package="app.homedesk"' not in x: sh('shell', 'am', 'start', '-n', 'app.homedesk/.MainActivity'); time.sleep(3); continue # o emulador voltou para o inicio sozinho
    for n in re.findall(r'<node [^>]*>', x):
        t = [campo(n, c) for c in ('text', 'content-desc', 'hint')]
        if alvo in t or (ver and any(alvo in y for y in t)):
            a, b, c, e = map(int, re.search(r'bounds="\[(-?\d+),(-?\d+)\]\[(-?\d+),(-?\d+)\]"', n).groups())
            if not ver: sh('shell', 'input', 'tap', str((a + c) // 2), str((b + e) // 2))
            print('achei', alvo, (a, b, c, e)); sys.exit(0)
    time.sleep(1.5)
print('NAO ACHEI', alvo); print(re.findall(r'(?:text|content-desc|hint)="([^"]+)"', x)); sys.exit(1)
