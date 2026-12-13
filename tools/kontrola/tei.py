from lxml import etree
import json,collections
ns={'t':'http://www.tei-c.org/ns/1.0'}
T=etree.parse('/mnt/user-data/uploads/srmadeu/zdroje/nemcina/slovnik-de-cs/deu-ces/deu-ces.tei')
D=collections.defaultdict(list)
for e in T.iterfind('.//t:entry',ns):
    orth=e.findtext('.//t:orth',namespaces=ns)
    if not orth: continue
    pos=[x.text for x in e.iterfind('.//t:gramGrp/t:pos',ns)]
    gen=[x.text for x in e.iterfind('.//t:gramGrp/t:gen',ns)]
    pron=e.findtext('.//t:pron',namespaces=ns)
    tr=[q.text for q in e.iterfind('.//t:cit[@type="trans"]/t:quote',ns) if q.text]
    D[orth].append({'pos':pos,'gen':gen,'pron':pron,'tr':tr})
json.dump(D,open('deu_ces.json','w'),ensure_ascii=False)
print(len(D)); 
c=collections.Counter(g for v in D.values() for x in v for g in x['gen']); print(c)
for w in ['Haus','Küche','Kaffee','Joghurt','Teller','gehen']: print(w,D.get(w))
