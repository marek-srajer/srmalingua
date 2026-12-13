"""Najde třídy Tailwindu použité v TSX, které v public/tailwind.css nejsou (styly se negenerují znovu)."""
import re, sys, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
css = open(os.path.join(ROOT, 'public', 'tailwind.css'), encoding='utf-8').read()
sel = set()
for m in re.finditer(r'\.((?:\\.|[A-Za-z0-9_-])+)', css):
    sel.add(re.sub(r'\\(.)', r'\1', m.group(1)))
APP = os.path.join(ROOT, 'app')
src = open(os.path.join(ROOT, sys.argv[1]), encoding='utf-8').read() if len(sys.argv) > 1 else ''.join(
    open(os.path.join(APP, f), encoding='utf-8').read() for f in sorted(os.listdir(APP)) if f.endswith('.tsx'))
pref = re.compile(r'^(?:[a-z]+:)*-?(bg|text|border|from|via|to|fill|stroke|ring|divide|shadow|rounded|p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|w|h|min|max|gap|space|grid|col|row|flex|items|justify|self|top|left|right|bottom|inset|z|opacity|font|leading|tracking|translate|rotate|scale|order|basis|grow|shrink|overflow|whitespace|break|object|aspect|line|underline|decoration|animate|transition|duration|ease|cursor|select|pointer|sticky|fixed|absolute|relative|hidden|block|inline|truncate|uppercase|lowercase|italic|sr|outline|backdrop|blur|selection|placeholder|accent|caret|order)(-|$)')
bad = {}
for m in re.finditer(r'className=(?:"([^"]*)"|\{`([^`]*)`\}|\{\'([^\']*)\'\})', src):
    s = m.group(1) or m.group(2) or m.group(3) or ''
    s = re.sub(r'\$\{[^}]*\}', ' ', s)
    for tok in s.split():
        if pref.match(tok) and tok not in sel:
            bad.setdefault(tok, 0); bad[tok] += 1
for q in re.findall(r"'([a-z0-9:/\[\]#\.\- ]{6,})'", src):
    for tok in q.split():
        if pref.match(tok) and ('-' in tok) and tok not in sel and ':' not in tok[:1]:
            bad.setdefault(tok, 0)
print(len(bad)); print(' '.join(sorted(bad)))
