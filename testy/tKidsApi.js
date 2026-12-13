// API dětských profilů kids.php (kvízový PHP server 127.0.0.1:8765 se SQLite stubem)
const http=require('http'),cp=require('child_process'),path=require('path');
const DB=path.join(__dirname,'qt','test.db');
const jar=()=>({c:{}});
const call=(J,method,action,body,hdr={},file='kids.php')=>new Promise(res=>{
 const data=body?JSON.stringify(body):null;
 const cookie=Object.entries(J.c).map(([k,v])=>k+'='+v).join('; ');
 const h=Object.assign({},cookie?{Cookie:cookie}:{},data?{'Content-Type':'application/json','X-SRMA-Request':'1'}:{},hdr);
 const r=http.request({host:'127.0.0.1',port:8765,path:'/api/'+file+'?action='+action,method,headers:h},x=>{let b='';x.on('data',c=>b+=c);x.on('end',()=>{
  (x.headers['set-cookie']||[]).forEach(s=>{const [kv]=s.split(';');const i=kv.indexOf('=');J.c[kv.slice(0,i)]=kv.slice(i+1);});
  let j=null;try{j=JSON.parse(b)}catch(e){}res({code:x.statusCode,body:j,raw:b})})});
 r.on('error',e=>res({code:0,body:null,raw:e.message}));if(data)r.write(data);r.end();});
const sql=q=>{for(let i=0;;i++){try{return cp.execFileSync('sqlite3',['-cmd','.timeout 5000',DB,q],{encoding:'utf8'});}catch(e){if(i>4)throw e;}}};
module.exports=async(p)=>{
 const PW='Heslo1234!';
 const hash=cp.execFileSync('php',['-r',"echo password_hash('"+PW+"',PASSWORD_DEFAULT);"],{encoding:'utf8'});
 // jen test: založíme sloupce a dva rodiče přímo v testovací DB (run-all.sh DB po testech vrátí)
 await new Promise(r=>http.get({host:'127.0.0.1',port:8765,path:'/api/quiz.php?action=teacher_stats'},x=>{x.resume();x.on('end',r)}).on('error',r)); // jen aby stub doplnil sloupce
 sql("DELETE FROM users WHERE id IN (10,11); INSERT INTO users (id,username,role,data,email,password_hash,created_at) VALUES (10,'Rodic','Uživatel','{}','rodic@test.cz','"+hash+"','2026-01-01'),(11,'Rodic2','Uživatel','{}','rodic2@test.cz','"+hash+"','2026-01-01');");
 const R={};const ok=[];const chk=(n,c)=>{R[n]=!!c;ok.push(!!c);};
 const A={'X-Test-User':'10'};
 const add=(o,h=A)=>call(jar(),'POST','add',Object.assign({name:'Anička',pin:'1234',grade:'3. třída',consentAdult:true,password:PW},o),h);
 let r=await add({consentAdult:false}); chk('noConsent',r.code===400);
 r=await add({password:'spatne'}); chk('badPw',r.code===403);
 r=await add({pin:'12a4'}); chk('badPin',r.code===400);
 r=await add({name:''}); chk('badName',r.code===400);
 r=await add({}); chk('add1',r.code===200&&r.body.ok&&r.body.kid&&r.body.kid.name==='Anička');
 const kid1=r.body&&r.body.kid&&r.body.kid.id;
 r=await add({name:'Béda'}); chk('samePin',r.code===400);
 for(const [i,pin] of ['2222','3333','4444','5555'].entries()){ r=await add({name:'K'+i,pin}); if(r.code!==200) chk('add'+i,false); }
 r=await add({name:'Šestý',pin:'6666'}); chk('sixth',r.code===400&&/nejvýš 5/.test(r.body.error));
 r=await call(jar(),'GET','list',null,A); chk('list',r.code===200&&r.body.kids.length===5&&r.body.kids[0].avatar===null&&!JSON.stringify(r.body).includes('pin'));
 const row=JSON.parse(sql("SELECT json_object('e',email,'u',username,'r',role,'p',parent_id,'h',password_hash,'d',data) FROM users WHERE id="+kid1));
 chk('row',/^dite-[0-9a-f]{16}@deti\.invalid$/.test(row.e)&&row.u==='dite_10_1'&&row.r==='Dítě'&&row.p===10&&row.h!=='1234'&&JSON.parse(row.d).consentAdult===true&&JSON.parse(row.d).kidName==='Anička');
 // přehled pro rodiče v seznamu (K0, ne kid1 – ten se níž přihlašuje PINem)
 const kidK0=+sql("SELECT id FROM users WHERE parent_id=10 AND data LIKE '%\"kidName\":\"K0\"%'").trim();
 sql("UPDATE users SET data=json_set(data,'$.kids',json('{\"course\":\"en\",\"topics\":{\"zviratka\":{\"lessons\":3,\"stars\":8},\"protiklady\":{\"lessons\":1,\"stars\":2},\"barvy\":{\"lessons\":0,\"stars\":0}},\"stickers\":[\"dog\"],\"stars\":10,\"review\":{\"zviratka|dog\":2}}')) WHERE id="+kidK0);
 r=await call(jar(),'GET','list',null,A); const k1=r.body&&r.body.kids.find(k=>k.id===kidK0);const k2=r.body&&r.body.kids.find(k=>k.id!==kidK0);
 chk('summary',k1&&k1.stars===10&&k1.stickers===1&&JSON.stringify(k1.topics)==='{"zviratka":3,"protiklady":1}'&&JSON.stringify(k1.review)==='["zviratka|dog"]'&&k2.stars===0&&JSON.stringify(k2.topics)==='{}'&&k2.review.length===0);
 // update
 r=await call(jar(),'POST','update',{kidId:kid1,pin:'2222'},A); chk('updSamePin',r.code===400);
 r=await call(jar(),'POST','update',{kidId:kid1,pin:'1234',grade:'4. třída'},A); chk('updOwnPin',r.code===200);
 r=await call(jar(),'POST','update',{kidId:kid1,name:'Admin'},A); chk('updBadName',r.code===422||r.code===400);
 // dítě nesmí nic z rodičovského
 const kidH={'X-Test-User':String(kid1)};
 r=await add({name:'Zlý',pin:'9999'},kidH); chk('kidAdd403',r.code===403);
 r=await call(jar(),'GET','list',null,kidH); chk('kidList403',r.code===403);
 r=await add({name:'Zlý',pin:'9999'},Object.assign({'X-Test-Imp':'1'},A)); chk('imp403',r.code===403);
 // switch
 const J=jar();
 r=await call(J,'POST','switch',{kidId:kid1},A); chk('switch',r.code===200&&r.body.user.role==='Dítě');
 const other=JSON.parse(sql("SELECT json_object('id',id) FROM users WHERE id=10 LIMIT 1")).id; // jen aby DB žila
 r=await call(jar(),'POST','add',{name:'Cizí',pin:'1111',consentAdult:true,password:PW},{'X-Test-User':'11'}); const foreign=r.body&&r.body.kid&&r.body.kid.id;
 r=await call(jar(),'POST','switch',{kidId:foreign},A); chk('switchForeign404',r.code===404);
 r=await call(jar(),'POST','delete',{kidId:foreign,password:PW},A); chk('deleteForeign404',r.code===404);
 // back: relace dítěte (J) po špatném hesle zůstane dítětem
 r=await call(J,'POST','back',{password:'spatne'}); chk('backBad',r.code===403);
 r=await call(J,'GET','list'); chk('stillChild',r.code===403);
 r=await call(jar(),'POST','back',{password:PW}); chk('backNoParent',r.code===400||r.code===401);
 r=await call(J,'POST','back',{password:PW}); chk('backOk',r.code===200&&r.body.user.role==='Uživatel'&&r.body.user.email==='rodic@test.cz');
 r=await call(J,'GET','list'); chk('parentAgain',r.code===200);
 // back: 5 chyb → 429
 const J2=jar(); await call(J2,'POST','switch',{kidId:kid1},A);
 for(let i=0;i<5;i++) await call(J2,'POST','back',{password:'x'+i});
 r=await call(J2,'POST','back',{password:PW}); chk('back429',r.code===429);
 // login PINem
 const L=jar();
 r=await call(L,'POST','login',{email:'rodic@test.cz',pin:'0000'}); const m1=r.body&&r.body.error; chk('loginBadPin',r.code===401);
 r=await call(jar(),'POST','login',{email:'nikdo@test.cz',pin:'0000'}); chk('loginUnknownSame',r.code===401&&r.body.error===m1&&m1==='Neplatný e-mail nebo PIN.');
 r=await call(L,'POST','login',{email:'RODIC@test.cz',pin:'1234'}); chk('loginOk',r.code===200&&r.body.user.role==='Dítě'&&!r.raw.includes('kids"'));
 r=await call(L,'GET','list'); chk('loginIsChild',r.code===403);
 // back po přihlášení PINem (v relaci není 'parent'): rodič se vezme z parent_id dítěte
 sql("DELETE FROM security_log WHERE event='kid_back_fail'");
 r=await call(L,'POST','back',{password:'spatne'}); chk('loginBackBad403',r.code===403);
 r=await call(L,'GET','list'); chk('loginBackBadStillChild',r.code===403);
 r=await call(L,'POST','back',{password:PW}); chk('loginBackOk',r.code===200&&r.body.user.role==='Uživatel'&&r.body.user.email==='rodic@test.cz');
 r=await call(L,'GET','list'); chk('loginBackParent',r.code===200);
 sql("DELETE FROM security_log WHERE event='kid_login_fail' AND ip='1.2.3.4'"); // limit z IP je sdílený s paralelními testy
 const X=jar(); let last;
 const codes=[]; for(let i=0;i<5;i++){ last=await call(X,'POST','login',{email:'rodic2@test.cz',pin:'0000'}); codes.push(last.code+(last.code>=500?':'+last.raw.slice(0,120):'')); }
 r=await call(X,'POST','login',{email:'rodic2@test.cz',pin:'1111'}); chk('login429',last.code===401&&r.code===429); if(!(last.code===401&&r.code===429)) throw new Error('login429 codes '+JSON.stringify(codes)+' then '+r.code+' '+r.raw.slice(0,120)+' ROWS '+sql("SELECT id,parent_id,role,email,substr(password_hash,1,12) FROM users WHERE parent_id=11 OR id=11 OR email='rodic2@test.cz'").replace(/\n/g,';')+' FOREIGN '+foreign);
 // auth.php: dítě se přes běžné přihlášení dostat nesmí a nesmí měnit účet
 const au=(a,b,h)=>call(jar(),'POST',a,b,h||{},'auth.php');
 r=await au('login',{identifier:'dite_10_1',password:'1234'}); chk('authLoginKidName',r.code===401);
 const kemail=sql("SELECT email FROM users WHERE id="+kid1).trim();
 r=await au('login',{identifier:kemail,password:'1234'}); chk('authLoginKidEmail',r.code===401);
 r=await au('login',{identifier:'dite_10_1',password:'zzzz'}); chk('authLoginSameMsg',r.code===401&&r.body.error===(await au('login',{identifier:'neexistuje_x',password:'zzzz'})).body.error);
 r=await au('login',{identifier:'rodic@test.cz',password:PW}); chk('authLoginParentOk',r.code===200&&r.body.user.role==='Uživatel');
 for(const [a,b] of [['email_change_request',{email:'x@y.cz',password:'1234'}],['delete_account',{password:'1234'}],['email_change_confirm',{code:'123456'}]]){ r=await au(a,b,kidH); chk('kid403 '+a,r.code===403); }
 r=await call(jar(),'GET','export',null,kidH,'auth.php'); chk('kid403 export',r.code===403);
 r=await au('reset_request',{email:kemail}); chk('resetKidNeutral',r.code===200&&sql("SELECT COUNT(*) FROM users WHERE id="+kid1).trim()==='1');
 // denní strop chybných PINů: 15 chyb dnes (mimo 15min okno) → 429 i se správným PINem
 for(let i=0;i<15;i++) sql("INSERT INTO security_log (event,ip,subject,detail,created_at) VALUES ('kid_login_fail','9.9.9.9','rodic@test.cz','','"+new Date(Date.now()-2*3600*1000).toISOString().slice(0,19).replace('T',' ')+"')");
 r=await call(jar(),'POST','login',{email:'rodic@test.cz',pin:'1234'}); chk('loginDaily429',r.code===429);
 sql("DELETE FROM security_log WHERE ip='9.9.9.9'");
 r=await call(jar(),'POST','login',{email:'rodic@test.cz',pin:'1234'}); chk('loginAfterClear',r.code===200);
 // předpona dite_ je rezervovaná a dítě nejde najít přes přátele
 r=await add({name:'Dite_x',pin:'7777'}); chk('diteNamePrefix',r.code===422&&r.body.error==='Tohle jméno nejde použít.');
 r=await call(jar(),'POST','friend_request',{username:'DITE_10_1'},A,'social.php'); chk('friendKid404',r.code===404&&/nenašli/.test(r.body.error));
 // delete
 r=await call(jar(),'POST','delete',{kidId:kid1,password:'spatne'},A); chk('delBadPw',r.code===403);
 r=await call(jar(),'POST','delete',{kidId:kid1,password:PW},A); chk('delete',r.code===200&&sql("SELECT COUNT(*) FROM users WHERE id="+kid1).trim()==='0');
 console.log('KIDSAPI',JSON.stringify(R));
 if(ok.includes(false)) throw new Error('KIDSAPI FAIL '+Object.keys(R).filter(k=>!R[k]).join(','));
};
