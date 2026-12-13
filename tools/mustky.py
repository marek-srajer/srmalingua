#!/usr/bin/env python3
"""Vloží schválené oslí můstky z kurzy/mustky/<kurz>-*.txt do kurzy/<kurz>.tsx
mezi značky // <MUSTKY> a // </MUSTKY>.

Řádek souboru: slovo|věta|česky podobně znějící slovo z věty
(slovo, které ve slovníku kurzu není, má navíc 4. pole s českým překladem).
Řádky začínající # jsou komentáře. Kurz bez souborů dostane prázdný blok."""
import glob, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

for kurz in ('de', 'en'):
    path = f'{ROOT}/kurzy/{kurz}.tsx'
    t = open(path, encoding='utf-8').read()
    if '// <MUSTKY>' not in t:
        sys.exit(f'V {path} chybí značky // <MUSTKY>')
    lines, keys = [], set()
    for f in sorted(glob.glob(f'{ROOT}/kurzy/mustky/{kurz}-*.txt')):
        for l in open(f, encoding='utf-8').read().split('\n'):
            if not l.strip() or l.startswith('#'):
                continue
            p = l.split('|')
            if len(p) not in (3, 4) or not p[0] or not p[1] or '`' in l or '${' in l or '\\' in l:
                sys.exit(f'Chybný řádek v {f}: {l}')
            w, veta, zvuk = p[0], p[1], p[2]
            if w in keys:
                sys.exit(f'Duplicitní slovo v {f}: {w}')
            if zvuk and zvuk.lower() not in veta.lower():
                sys.exit(f'Podobné slovo „{zvuk}“ není ve větě u {w}')
            if len(p) == 3 and not (re.search(r'^' + re.escape(w) + r'\|', t, re.M) or f"de: '{w}'" in t):
                sys.exit(f'Slovo {w} ze souboru {f} není ve slovníku kurzu (doplň 4. pole s překladem)')
            keys.add(w)
            lines.append(l)
    block = '// <MUSTKY>\nconst VOCAB_MNEMO_RAW = `\n' + '\n'.join(lines) + '\n`;\n// </MUSTKY>'
    open(path, 'w', encoding='utf-8').write(re.sub(r'// <MUSTKY>.*?// </MUSTKY>', lambda m: block, t, flags=re.S))
    print(kurz, len(lines), 'oslích můstků')
