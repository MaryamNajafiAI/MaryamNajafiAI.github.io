#!/usr/bin/env python3
"""WCAG contrast of the site's main colour pairs (light and dark themes)."""
def lum(h):
    h = h.lstrip('#'); r, g, b = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    f = lambda c: c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
def blend(fg, bg, a):
    fg = fg.lstrip('#'); bg = bg.lstrip('#')
    return '#' + ''.join(f'{round(int(fg[i:i+2],16)*a + int(bg[i:i+2],16)*(1-a)):02x}' for i in (0, 2, 4))
def cr(a, b):
    la, lb = sorted([lum(a), lum(b)], reverse=True); return (la + 0.05) / (lb + 0.05)
import sys
L = dict(bg='#f7f6f1', surface='#ffffff', bg2='#efeee7', ink='#202b2c', ink2='#34413f', muted='#5a6a6c', accent='#176b70', gold_ink='#85601c', aqua='#85ced1', coral='#a44f3a')
D = dict(bg='#111b1d', surface='#1b292b', bg2='#142225', ink='#e8f0ec', ink2='#c9d6d2', muted='#a1b3b2', accent='#70d0d0', gold_ink='#e2bd72', aqua='#85ced1', coral='#e58b70')
if len(sys.argv) > 1:  # override with file of NAME=#hex lines
    pass
pairs = [
 ('body text', 'ink', 'bg', 4.5), ('secondary text', 'ink2', 'bg', 4.5), ('muted text on page', 'muted', 'bg', 4.5),
 ('muted text on card', 'muted', 'surface', 4.5), ('muted text on grey panel', 'muted', 'bg2', 4.5),
 ('links / buttons', 'accent', 'bg', 4.5), ('links on card', 'accent', 'surface', 4.5),
 ('award text on gold chip', 'gold_ink', 'gold_chip', 4.5), ('error text', 'coral', 'surface', 4.5),
 ('primary button text', 'btn_text', 'accent', 4.5), ('chat button text', 'chat_text', 'aqua', 4.5),
]
fails = 0
for name, T in (('LIGHT', L), ('DARK', D)):
    T = dict(T); T['gold_chip'] = blend('#b8872f' if name == 'LIGHT' else '#e2bd72', T['surface'], 0.12)
    T['btn_text'] = '#ffffff' if name == 'LIGHT' else '#0e1a1b'; T['chat_text'] = '#10292b'
    print(f'--- {name}')
    for label, f, b, need in pairs:
        r = cr(T[f], T[b]); ok = r >= need; fails += (not ok)
        print(f"  {'OK  ' if ok else 'FAIL'} {r:5.2f}  {label}")
print(f'CONTRAST FAILURES: {fails}')
