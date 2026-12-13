import re,sys,pickle
lang=sys.argv[1]
W=set()
for f in (['de.pkl'] if lang=='de' else ['gb.pkl','us.pkl']): W|=pickle.load(open(f,'rb'))
WL={w.lower() for w in W}
t=open(f'/home/claude/b/kurzy/{lang}.tsx',encoding='utf-8').read()
s=t[t.index('function genRng'):t.index('const LESSONS_DATA')]
toks=set(re.findall(r"[A-Za-zÄÖÜäöüß]{3,}",' '.join(re.findall(r"'[^']*'|`[^`]*`",s))))
cz=set('áčďéěíňóřšťúůýž')
def ok(w):
    if w in W or w.lower() in WL or w.capitalize() in W: return True
    lw=w.lower()
    if lang=='de':
        for i in range(3,len(lw)-2):
            a,b=lw[:i],lw[i:]
            for a2 in (a,a[:-1] if a[-1] in 'sn' else None):
                if a2 and len(a2)>=3 and a2 in WL and b in WL: return True
    return False
out=sorted(x for x in toks if not ok(x))
print(len(toks),len(out)); print(' '.join(out))
