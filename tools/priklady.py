#!/usr/bin/env python3
"""Vloží příkladové věty z kurzy/priklady/<kurz>-<úroveň>.txt (řádek: slovo|věta|překlad)
do kurzy/<kurz>.tsx mezi značky // <PRIKLADY> a // </PRIKLADY>."""
import glob, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for kurz in ('de', 'en'):
    files = sorted(glob.glob(f'{ROOT}/kurzy/priklady/{kurz}-*.txt'))
    if not files:
        continue
    lines = []
    for f in files:
        for l in open(f, encoding='utf-8').read().strip().split('\n'):
            if l.count('|') != 2 or '`' in l or '${' in l or '\\' in l:
                sys.exit(f'Chybný řádek v {f}: {l}')
            lines.append(l)
    block = '// <PRIKLADY>\nconst VOCAB_EXAMPLES_RAW = `\n' + '\n'.join(lines) + '\n`;\n// </PRIKLADY>'
    path = f'{ROOT}/kurzy/{kurz}.tsx'
    t = open(path, encoding='utf-8').read()
    new = re.sub(r'// <PRIKLADY>.*?// </PRIKLADY>', lambda m: block, t, flags=re.S)
    if new == t and '// <PRIKLADY>' not in t:
        sys.exit(f'V {path} chybí značky // <PRIKLADY>')
    open(path, 'w', encoding='utf-8').write(new)
    print(kurz, len(lines), 'vět')
