#!/usr/bin/env python3
"""Vypíše slovíčka kurzu po úrovních přesně tak, jak je skládá buildFull2000Vocabulary (JSON)."""
import re, sys, json
kurz = sys.argv[1]
t = open(f'kurzy/{kurz}.tsx', encoding='utf-8').read()
cs = t.index('const CURATED_CORE_WORDS'); ce = t.index('const VOCAB_DATA')
a, b = sorted([cs, ce])
cur_src = t[cs:] if cs > ce else t[cs:ce]
cur = re.findall(r"\{ de: '((?:[^'\\]|\\.)*)', cz: '(?:[^'\\]|\\.)*', pos: '\w+', level: '(\w\d)'", cur_src[:cur_src.index('];')])
vd = t[ce:]
key = lambda s: re.sub(r"\s*\(.*?\)", "", s).strip().lower()
seen = set(); out = {}
for lv in [l for l in ['A1', 'A2', 'B1', 'B2', 'C1'] if re.search(l + r': `', t[t.index('const VOCAB_DATA'):])]:
    n = 0; lst = []
    for de, l in cur:
        if l == lv and key(de) not in seen:
            seen.add(key(de)); n += 1
    m = re.search(lv + r": `\n?(.*?)`", vd, re.S)
    for line in m.group(1).split('\n'):
        p = line.split('|')
        if len(p) != 4 or n >= 500: continue
        if key(p[0]) in seen: continue
        seen.add(key(p[0])); n += 1; lst.append(p)
    out[lv] = lst
    print(lv, 'kurátorských+seznam =', n, 'bez věty:', len(lst), file=sys.stderr)
json.dump(out, sys.stdout, ensure_ascii=False)
