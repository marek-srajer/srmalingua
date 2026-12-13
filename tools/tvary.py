#!/usr/bin/env python3
"""Vloží tvary slov a další významy z kurzy/tvary/<kurz>-*.txt (řádek: slovo|tvary|další významy)
do kurzy/<kurz>.tsx mezi značky // <TVARY> a // </TVARY>. Klíč = pole de u slovíčka."""
import glob, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for kurz in ('de', 'en'):
    files = sorted(glob.glob(f'{ROOT}/kurzy/tvary/{kurz}-*.txt'))
    if not files:
        continue
    lines, keys = [], set()
    for f in files:
        for l in open(f, encoding='utf-8').read().strip().split('\n'):
            if l.count('|') != 2 or '`' in l or '${' in l or '\\' in l:
                sys.exit(f'Chybný řádek v {f}: {l}')
            k = l.split('|')[0]
            if k in keys:
                sys.exit(f'Duplicitní slovo v {f}: {k}')
            keys.add(k)
            lines.append(l)
    block = '// <TVARY>\nconst VOCAB_FORMS_RAW = `\n' + '\n'.join(lines) + '\n`;\n// </TVARY>'
    path = f'{ROOT}/kurzy/{kurz}.tsx'
    t = open(path, encoding='utf-8').read()
    if '// <TVARY>' not in t:
        sys.exit(f'V {path} chybí značky // <TVARY>')
    open(path, 'w', encoding='utf-8').write(re.sub(r'// <TVARY>.*?// </TVARY>', lambda m: block, t, flags=re.S))
    print(kurz, len(lines), 'záznamů')
