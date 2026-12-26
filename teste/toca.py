# acha um texto na tela do emulador e toca nele:  toca.py "Entrar" | --ver "Desligar TV"
import subprocess, sys, re, time
def sh(*a): return subprocess.run(['adb', *a], capture_output=True, text=True).stdout
ver = sys.argv[1] == '--ver'; alvo = sys.argv[2 if ver else 1]
def campo(n, c): m = re.search(r' %s="([^"]*)"' % c, n); return m.group(1).strip() if m else ''
for i in range(20):
    sh('shell', 'uiautomator', 'dump', '/sdcard/u.xml'); x = sh('shell', 'cat', '/sdcard/u.xml')
    for n in re.findall(r'<node [^>]*>', x):
        t = [campo(n, c) for c in ('text', 'content-desc', 'hint')]
        if alvo in t or (ver and any(alvo in y for y in t)):
            a, b, c, e = map(int, re.search(r'bounds="\[(-?\d+),(-?\d+)\]\[(-?\d+),(-?\d+)\]"', n).groups())
            if not ver: sh('shell', 'input', 'tap', str((a + c) // 2), str((b + e) // 2))
            print('achei', alvo, (a, b, c, e)); sys.exit(0)
    time.sleep(1.5)
print('NAO ACHEI', alvo); print(re.findall(r'(?:text|content-desc|hint)="([^"]+)"', x)); sys.exit(1)
