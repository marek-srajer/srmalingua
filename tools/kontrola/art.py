import re,json
D=json.load(open('deu_ces.json'))
t=open('/home/claude/b/kurzy/de.tsx',encoding='utf-8').read()
G={'der':'masc','die':'fem','das':'neut'}
items=[]
for m in re.finditer(r"\b(der|die|das) ([A-ZÄÖÜ][\wäöüß-]+)",t): items.append((m.group(1),m.group(2),t[max(0,m.start()-40):m.end()+20].replace('\n',' ')))
for m in re.finditer(r"\['([A-ZÄÖÜ][\wäöüß]+)', '([mfn])',",t): items.append(({'m':'der','f':'die','n':'das'}[m.group(2)],m.group(1),'GEN_THINGS'))
seen=set(); out=[]
for art,n,ctx in items:
    if (art,n) in seen: continue
    seen.add((art,n))
    e=D.get(n)
    if not e: continue
    gens={g for x in e for g in x['gen']}
    if not gens: continue
    if G[art] not in gens:
        out.append((art,n,sorted(gens),ctx))
for o in out: print(o[0],o[1],o[2],'|',o[3][:90])
print(len(seen),'párů,',len(out),'nesouhlasí')
