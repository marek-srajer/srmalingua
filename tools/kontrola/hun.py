import re,sys,pickle
def load(aff,dic):
    enc='utf-8'
    A=open(aff,'rb').read()
    m=re.search(rb'^SET\s+(\S+)',A,re.M)
    if m: enc=m.group(1).decode()
    A=A.decode(enc,'replace').split('\n')
    rules={}  # flag -> (kind,cross,[(strip,add,cond_re,addflags)])
    i=0
    while i<len(A):
        p=A[i].split()
        if len(p)>=4 and p[0] in('PFX','SFX') and p[2] in('Y','N') and p[3].isdigit():
            kind,flag,cross,n=p[0],p[1],p[2]=='Y',int(p[3]); lst=[]
            for j in range(1,n+1):
                q=A[i+j].split()
                strip='' if q[2]=='0' else q[2]
                add=q[3]; af=''
                if '/' in add: add,af=add.split('/',1)
                if add=='0': add=''
                cond=q[4] if len(q)>4 else '.'
                rx=re.compile(('^'+cond) if kind=='PFX' else (cond+'$'))
                lst.append((strip,add,rx,af))
            rules[flag]=(kind,cross,lst); i+=n+1
        else: i+=1
    words=set()
    D=open(dic,'rb').read().decode(enc,'replace').split('\n')
    def apply(w,flag):
        kind,cross,lst=rules[flag]; out=[]
        for strip,add,rx,af in lst:
            if kind=='SFX':
                if rx.search(w) and w.endswith(strip):
                    out.append((w[:len(w)-len(strip)]+add,af,cross))
            else:
                if rx.search(w) and w.startswith(strip):
                    out.append((add+w[len(strip):],af,cross))
        return out
    for line in D[1:]:
        line=line.strip()
        if not line or line.startswith('#') : continue
        line=line.split('\t')[0].split(' ')[0]
        if '/' in line: w,f=line.split('/',1)
        else: w,f=line,''
        flags=list(f)
        words.add(w)
        sfx=[x for x in flags if x in rules and rules[x][0]=='SFX']
        pfx=[x for x in flags if x in rules and rules[x][0]=='PFX']
        forms=[w]
        for s in sfx:
            for nw,af,cr in apply(w,s):
                words.add(nw); forms.append(nw)
                for a2 in af:
                    if a2 in rules and rules[a2][0]=='SFX':
                        for nw2,_,_ in apply(nw,a2): words.add(nw2)
        for p_ in pfx:
            for fw in forms:
                for nw,_,_ in apply(fw,p_): words.add(nw)
    return words
if __name__=='__main__':
    W=load(sys.argv[1],sys.argv[2]); print(len(W)); pickle.dump(W,open(sys.argv[3],'wb'))
