#!/usr/bin/env python3
"""Regenerates public/og.png (1200x630 link preview) and public/apple-touch-icon.png (180x180).
Uses macOS Quick Look (qlmanage) and sips, so it runs on a Mac without extra installs."""
import math, os, subprocess, tempfile, shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC = os.path.join(ROOT, 'public')
EYEBROW = 'AGENTIC AI RESEARCHER · TECHNICAL LEAD'
FOCUS = 'Agentic AI · Enterprise RAG · AI consulting'
URL = 'maryamnajafiai.github.io'

def render(svg_text, size, out_png, crop=None):
    tmp = tempfile.mkdtemp()
    src = os.path.join(tmp, 'img.svg')
    open(src, 'w').write(svg_text)
    subprocess.run(['qlmanage', '-t', '-s', str(size), '-o', tmp, src], check=True, capture_output=True)
    png = src + '.png'
    if crop:
        subprocess.run(['sips', '--cropToHeightWidth', str(crop[0]), str(crop[1]), png, '--out', out_png], check=True, capture_output=True)
    else:
        subprocess.run(['sips', '-z', str(size), str(size), png, '--out', out_png], check=True, capture_output=True)
    shutil.rmtree(tmp)

def og():
    n, r, c, g = 10, 2, 26, 7
    st = c + g
    x0, y0 = 700, 170
    def sh(i, j):
        v = math.sin(i * 12.9898 + j * 78.233) * 43758.5453
        return 0.12 + (v - math.floor(v)) * 0.3
    cells = [f'<rect x="{x0+j*st}" y="{y0+i*st}" width="{c}" height="{c}" rx="5" fill="#202b2c" opacity="{sh(i,j):.2f}"/>' for i in range(n) for j in range(n)]
    bx = x0 + n * st + 40
    cells += [f'<rect x="{bx+j*st}" y="{y0+i*st}" width="{c}" height="{c}" rx="5" fill="#85CED1"/>' for i in range(n) for j in range(r)]
    body = f'''<rect width="1200" height="630" fill="#F7F6F1"/>
<rect x="0" y="0" width="1200" height="10" fill="#85CED1"/>
<text x="70" y="150" font-family="Menlo, monospace" font-size="20" letter-spacing="3" fill="#176B70">{EYEBROW}</text>
<text x="66" y="250" font-family="Georgia, serif" font-size="78" fill="#202B2C">Maryam</text>
<text x="66" y="335" font-family="Georgia, serif" font-size="78" fill="#202B2C">Najafi</text>
<text x="70" y="410" font-family="Georgia, serif" font-style="italic" font-size="30" fill="#202B2C">Learning beyond the first training run.</text>
<text x="70" y="470" font-family="Helvetica, Arial, sans-serif" font-size="22" fill="#5A6A6C">{FOCUS}</text>
<text x="70" y="560" font-family="Menlo, monospace" font-size="20" fill="#176B70">{URL}</text>
{''.join(cells)}
<text x="{x0+n*st+7}" y="{y0+n*st/2+10}" font-family="Georgia, serif" font-size="30" fill="#5A6A6C">+</text>
<text x="{x0}" y="{y0+n*st+50}" font-family="Georgia, serif" font-style="italic" font-size="28" fill="#202B2C">W′ = W + B·A</text>'''
    # Quick Look renders a square; centre the 630-high card in a 1200 square and crop it back.
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200"><g transform="translate(0,285)">{body}</g></svg>'
    render(svg, 1200, os.path.join(PUBLIC, 'og.png'), crop=(630, 1200))

def touch_icon():
    svg = '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 64 64"><rect width="64" height="64" fill="#85CED1"/><text x="32" y="42" font-family="Georgia, serif" font-size="27" font-weight="600" text-anchor="middle" fill="#10292b">MN</text></svg>'
    render(svg, 180, os.path.join(PUBLIC, 'apple-touch-icon.png'))

if __name__ == '__main__':
    og(); touch_icon(); print('wrote public/og.png and public/apple-touch-icon.png')
