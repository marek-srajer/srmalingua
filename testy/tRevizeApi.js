// Opravy z revize 4. 12. 2026 přímo na serveru (SQLite stub na 127.0.0.1:8765):
// kvíz na doma dává pevné body (čas posílá prohlížeč), učitele schvaluje jen Admin/Editor, žebříček bere jen skutečné kurzy
const http=require('http'),cp=require('child_process'),path=require('path');
const DB=path.join(__dirname,'qt','test.db');
const sql=q=>{for(let i=0;;i++){try{return cp.execFileSync('sqlite3',['-cmd','.timeout 5000',DB,q],{encoding:'utf8'});}catch(e){if(i>4)throw e;}}};
const call=(method,url,body,uid)=>new Promise(res=>{
 const data=body?JSON.stringify(body):'';
 const h={'Content-Type':'application/json','X-SRMA-Request':'1'}; if(uid) h['X-Test-User']=String(uid);
 const r=http.request({host:'127.0.0.1',port:8765,path:'/api/'+url,method,headers:h},x=>{let b='';x.on('data',c=>b+=c);x.on('end',()=>{let j=null;try{j=JSON.parse(b)}catch(e){}res({code:x.statusCode,j,raw:b});});});
 r.on('error',e=>res({code:0,raw:e.message}));if(data)r.write(data);r.end();});
module.exports=async()=>{
 const R={};
 const agree=JSON.stringify({teamAgreement:{v:9,at:'2026-11-19'}});
 sql("DELETE FROM users WHERE id IN (46,47,48); INSERT INTO users (id,username,role,data,email,password_hash,created_at) VALUES "
  +"(46,'HelferR','Helfer','"+agree+"','h46@test.cz','x','2026-01-01'),(47,'EditorR','Editor','"+agree+"','e47@test.cz','x','2026-01-01'),"
  +"(48,'Zak48','Uživatel','{}','z48@test.cz','x','2026-01-01');");
 // 1) kvíz na doma: správná odpověď těsně před koncem času dá plných 1000 bodů (dřív ~500 podle času z prohlížeče)
 const Q=[{p:'Jak se řekne pes?',o:['der Hund','die Katze'],c:0,t:10},{p:'Jak se řekne dům?',o:['der Hund','das Haus'],c:1,t:10}];
 const s=await call('POST','quiz.php?action=save',{title:'Revize doma',course:'de',level:'A1',questions:Q},1);
 const g=await call('POST','quiz.php?action=start',{quizId:s.j&&s.j.id,mode:'self'},1);
 const e=await call('POST','quiz.php?action=enter',{code:g.j&&g.j.code,nick:'Revizor'});
 const a1=await call('POST','quiz.php?action=answer',{token:e.j&&e.j.token,q:0,choice:0,ms:9999});
 const a2=await call('POST','quiz.php?action=answer',{token:e.j&&e.j.token,q:1,choice:0,ms:0});
 R.selfFixed=a1.code===200&&a1.j.points===1000;
 R.selfWrong=a2.code===200&&a2.j.points===0;
 // 2) žádosti o učitelský účet: Helfer ne, Editor a Admin ano
 const h=await call('GET','quiz.php?action=teacher_requests',null,46);
 const ed=await call('GET','quiz.php?action=teacher_requests',null,47);
 const ad=await call('GET','quiz.php?action=teacher_requests',null,1);
 R.helferNo=h.code===403&&/Jen pro tým/.test(h.raw);
 R.editorYes=ed.code===200&&ed.j&&ed.j.ok===true;
 R.adminYes=ad.code===200&&ad.j&&ad.j.ok===true;
 // 3) postup: vymyšlený kurz se zahodí, den poslední lekce nesmí být v budoucnu
 const p=await call('POST','progress.php',{user:{xp:10,courses:{de:{xp:10,streak:1,lastLessonDate:'2999-01-01'},aa:{xp:0,streak:1,lastLessonDate:'2026-12-01'}}}},48);
 const d=JSON.parse(sql("SELECT data FROM users WHERE id=48"));
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Prague'}).format(new Date());
 R.noFakeCourse=p.code===200&&d.courses&&!('aa' in d.courses)&&!!d.courses.de;
 R.noFutureDay=!!(d.courses&&d.courses.de)&&d.courses.de.lastLessonDate<=today;
 // 4) POST bez ochranné hlavičky server odmítne
 const noHdr=await new Promise(res=>{const r=http.request({host:'127.0.0.1',port:8765,path:'/api/progress.php',method:'POST',headers:{'Content-Type':'application/json','X-Test-User':'48'}},x=>{x.resume();x.on('end',()=>res(x.statusCode));});r.on('error',()=>res(0));r.end('{}');});
 R.csrf=noHdr===403;
 // 5) drobnosti z 5. 12.: limit přihlášení je jeden na účet (jméno i e-mail), hvězdičky dítěte nejvýš 600 denně, úpravy slovíček mají daný tvar
 sql("DELETE FROM security_log WHERE event IN ('login_fail','login_blocked') AND subject IN ('zak48','z48@test.cz');");
 for(let i=0;i<5;i++) await call('POST','auth.php?action=login',{identifier:i%2?'Zak48':'z48@test.cz',password:'spatneheslo'});
 const blocked=await call('POST','auth.php?action=login',{identifier:'z48@test.cz',password:'spatneheslo'});
 R.loginOneKey=blocked.code===429;
 sql("DELETE FROM security_log WHERE event IN ('login_fail','login_blocked') AND subject IN ('zak48','z48@test.cz');");
 sql("DELETE FROM users WHERE id=49; INSERT INTO users (id,username,role,data,email,password_hash,created_at) VALUES (49,'Dite49','Dítě','{}','','x','2026-01-01');");
 const st=await call('POST','progress.php',{user:{kids:{course:'en',topics:{},stickers:[],stars:5000}}},49);
 const kd=JSON.parse(sql("SELECT data FROM users WHERE id=49"));
 R.starsCap=st.code===200&&kd.kids&&kd.kids.stars===600;
 sql("CREATE TABLE IF NOT EXISTS app_content (name TEXT PRIMARY KEY, value TEXT);");
 const vBad=await call('POST','content.php',{name:'vocab',value:{'5':{de:['pole','ne']}}},1);
 const vOk=await call('POST','content.php',{name:'vocab',value:{'5':{de:'der Hund',cz:'pes',rank:5}}},1);
 // správný tvar projde kontrolou (uložení samo náhrada DB neumí – historii verzí SQLite nezaloží)
 R.vocabShape=vBad.code===400&&/neplatný tvar/.test(vBad.raw)&&!/neplatný tvar/.test(vOk.raw);
 sql("DELETE FROM app_content WHERE name='vocab';");
 sql("DELETE FROM users WHERE id IN (46,47,48,49);");
 console.log('REVIZE',JSON.stringify(R),JSON.stringify({s:s.code,g:g.code,e:e.code,a1:a1.raw.slice(0,120),p:p.raw.slice(0,120),st:st.raw.slice(0,120),vBad:vBad.raw.slice(0,80),vOk:vOk.raw.slice(0,80),bl:blocked.code}));
 if(Object.values(R).some(v=>!v)) throw new Error('REVIZE FAIL '+JSON.stringify(R));
};
