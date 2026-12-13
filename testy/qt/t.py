import json,urllib.request,time
B='http://127.0.0.1:8765/api/quiz.php?action='
def call(a,body=None,user=0,q=''):
    req=urllib.request.Request(B+a+q,data=None if body is None else json.dumps(body).encode(),method='GET' if body is None else 'POST')
    req.add_header('Content-Type','application/json')
    if user: req.add_header('X-Test-User',str(user))
    try:
        r=urllib.request.urlopen(req); return r.status,json.loads(r.read())
    except urllib.error.HTTPError as e:
        t=e.read(); 
        try: return e.code,json.loads(t)
        except: return e.code,t[:300]
Q=[{'p':'Jak se řekne „sestra“?','o':['la hermana','la madre','el hermano','la tía'],'c':0,'t':10,'s':'la hermana'},
   {'p':'Co znamená „perro“?','o':['kočka','pes'],'c':1,'t':20}]
print('nonteacher save', call('save',{'title':'X','course':'es','level':'A1','questions':Q},user=2))
print('bad q', call('save',{'title':'Test','course':'es','level':'A1','questions':[{'p':'a','o':['x','x'],'c':0}]},user=1))
s,r=call('save',{'title':'Rodina A1','course':'es','level':'A1','questions':Q},user=1); print('save',s,r); qid=r['id']
s,r=call('start',{'quizId':qid,'mode':'self','days':3},user=1); print('start self',s,r); code=r['code']; gid=r['id']
print('join', call('join',q='&code='+code))
print('join bad', call('join',q='&code=000001'))
s,r=call('enter',{'code':code,'nick':'Lucka'}); print('enter guest',s,r); tok=r['token']
s,r2=call('enter',{'code':code,'nick':'Lucka'}); print('dup nick',r2.get('nick'))
print('vulgar nick', call('enter',{'code':code,'nick':'kokot'}))
print('admin nick', call('enter',{'code':code,'nick':'Admin'}))
s,r=call('enter',{'code':code},user=2); print('enter user',r); tokU=r['token']
s,r=call('enter',{'code':code},user=2); print('rejoin same token', r['token']==tokU)
s,p=call('play',q='&token='+tok); print('play has correct?', any('c' in x for x in p['questions']), p['count'])
print('ans1', call('answer',{'token':tok,'q':0,'choice':0,'ms':2000}))
print('ans1 again', call('answer',{'token':tok,'q':0,'choice':0,'ms':2000}))
print('ans2 wrong', call('answer',{'token':tok,'q':1,'choice':0,'ms':5000}))
print('finish', call('finish',{'token':tok}))
print('ans after finish', call('answer',{'token':tokU,'q':0,'choice':1,'ms':100}))
s,p=call('play',q='&token='+tok); print('play done', p['me'], p.get('rank'), p.get('players'), [b['nick'] for b in p.get('board',[])])
s,h=call('host',user=1,q='&id=%d'%gid); print('host', h['game']['status'], [(b['nick'],b['score']) for b in h['players']], h['stats'])
print('host by other', call('host',user=2,q='&id=%d'%gid)[0])
# live
s,r=call('start',{'quizId':qid,'mode':'live'},user=1); lcode=r['code']; lid=r['id']
t1=call('enter',{'code':lcode,'nick':'Ema'})[1]['token']; t2=call('enter',{'code':lcode,'nick':'Kuba'})[1]['token']
print('live lobby', call('play',q='&token='+t1)[1]['phase'])
print('answer in lobby', call('answer',{'token':t1,'q':0,'choice':0}))
print('next', call('host_next',{'id':lid},user=1))
print('late join', call('enter',{'code':lcode,'nick':'Late'}))
p=call('play',q='&token='+t1)[1]; print('live q', p['phase'], p['q'], 'correct' in p, p['leftMs']>9000)
time.sleep(1.6)
print('a1', call('answer',{'token':t1,'q':0,'choice':0})); 
p=call('play',q='&token='+t1)[1]; print('after my answer still question', p['phase'], p.get('myAnswer'))
print('a2', call('answer',{'token':t2,'q':0,'choice':2}))
p=call('play',q='&token='+t2)[1]; print('reveal when all answered', p['phase'], p.get('correct'), p.get('myAnswer'), [(b['nick'],b['score']) for b in p['board']])
h=call('host',user=1,q='&id=%d'%lid)[1]; print('host phase', h['phase'], h['stats'])
call('host_next',{'id':lid},user=1); time.sleep(1.6)
p=call('play',q='&token='+t1)[1]; print('q2', p['phase'], p['q'])
print('wrong q index', call('answer',{'token':t1,'q':0,'choice':0}))
call('host_next',{'id':lid},user=1)
p=call('play',q='&token='+t1)[1]; print('done', p['status'], p['phase'], p.get('rank'), p.get('players'))
# teacher requests
print('req', call('teacher_request',{'school':'ZŠ Komenského','subjects':['de','es','xx'],'note':'7.A'},user=3))
print('req dup', call('teacher_request',{'school':'ZŠ Komenského','subjects':['de']},user=3))
print('mine', call('teacher_request_mine',user=3))
print('list nonadmin', call('teacher_requests',user=2)[0])
L=call('teacher_requests',user=1)[1]['requests']; print('list', L)
print('decide', call('teacher_decide',{'id':L[0]['id'],'approve':True},user=1))
print('mine after', call('teacher_request_mine',user=3)[1])
import sqlite3; print('role', sqlite3.connect('test.db').execute('select role from users where id=3').fetchone())
print('teacher save in preview (should be 403)', call('save',{'title':'Xy','course':'de','level':'A1','questions':Q},user=3)[0])
print('mine list', [ (x['title'],len(x['questions'])) for x in call('mine',user=1)[1]['quizzes']], [(g['code'],g['mode'],g['status'],g['players']) for g in call('mine',user=1)[1]['games']])
print('close', call('close',{'id':gid},user=1), call('join',q='&code='+code)[0])
print('delete', call('delete',{'id':qid},user=1), len(call('mine',user=1)[1]['quizzes']))
