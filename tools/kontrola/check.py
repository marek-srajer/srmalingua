import re,sys,pickle,collections,json
lang=sys.argv[1]
B='/home/claude/b/kurzy/'
W=set()
for f in (['de.pkl'] if lang=='de' else ['gb.pkl','us.pkl']): W|=pickle.load(open('/home/claude/sp/'+f,'rb'))
WL={w.lower() for w in W}
t=open(B+lang+'.tsx',encoding='utf-8').read()
texts=[]
lit=r"'((?:[^'\\]|\\.)*)'"
for fld in ['text','noun','de','exampleDe','word','extraWord','correct']:
    for m in re.finditer(r'\b'+fld+r":\s*"+lit,t): texts.append((fld,m.group(1).replace("\\'","'")))
# VOCAB_DATA + priklady
vd=t[t.index('const VOCAB_DATA'):]
for lv in ['A1','A2','B1','B2']:
    m=re.search(lv+r": `\n?(.*?)`",vd,re.S)
    for line in m.group(1).split('\n'):
        p=line.split('|')
        if len(p)==4: texts.append(('vocab',p[0]))
ex=re.search(r'VOCAB_EXAMPLES_RAW = `(.*?)`',t,re.S).group(1)
for line in ex.strip().split('\n'):
    p=line.split('|')
    if len(p)==3: texts.append(('priklad',p[1]))
def ok(w):
    if w in W or w.lower() in WL or w.capitalize() in W: return True
    if lang=='de':
        lw=w.lower()
        for i in range(3,len(lw)-2):
            a,b=lw[:i],lw[i:]
            for a2 in (a, a[:-1] if a.endswith('s') else None, a[:-1] if a.endswith('n') else None):
                if a2 and len(a2)>=3 and (a2 in WL) and (b in WL or b.capitalize() in W): return True
    return False
bad=collections.defaultdict(list)
for fld,s in texts:
    s2=re.sub(r'\(.*?\)','',s)
    for tok in re.findall(r"[A-Za-zÄÖÜäöüßéèàç'’-]+",s2):
        tok=tok.strip("-'’")
        if len(tok)<2: continue
        parts=tok.split('-')
        for p in parts:
            if lang=='en': p=re.sub(r"['’](s|t|re|ve|ll|d|m)$","",p)
            if p and not ok(p): bad[p].append(s)
print(len(texts),'textů,',len(bad),'neznámých tvarů')
for k,v in sorted(bad.items(),key=lambda x:-len(x[1])):
    print(f"{k}\t{len(v)}\t{v[0][:70]}")
