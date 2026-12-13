// Vlastní věty od učitele: classes.php assign_custom (SQLite stub 127.0.0.1:8765) + UI učitele a žáka (apiHook)
const http=require('http'),cp=require('child_process'),path=require('path');
const DB=path.join(__dirname,'qt','test.db');
const call=(method,action,body,hdr={})=>new Promise(res=>{
 const data=body?JSON.stringify(body):null;
 const h=Object.assign({},data?{'Content-Type':'application/json','X-SRMA-Request':'1'}:{},hdr);
 const r=http.request({host:'127.0.0.1',port:8765,path:'/api/classes.php?action='+action,method,headers:h},x=>{let b='';x.on('data',c=>b+=c);x.on('end',()=>{let j=null;try{j=JSON.parse(b)}catch(e){}res({code:x.statusCode,body:j,raw:b})})});
 r.on('error',e=>res({code:0,body:null,raw:e.message}));if(data)r.write(data);r.end();});
const sql=q=>{for(let i=0;;i++){try{return cp.execFileSync('sqlite3',['-cmd','.timeout 5000',DB,q],{encoding:'utf8'});}catch(e){if(i>4)throw e;}}};
const U=id=>({'X-Test-User':String(id)});
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const R={},ok=[];const chk=(n,c)=>{R[n]=!!c;ok.push(!!c);};
 // --- server
 await new Promise(r=>http.get({host:'127.0.0.1',port:8765,path:'/api/classes.php?action=overview',headers:U(140)},x=>{x.resume();x.on('end',r)}).on('error',r));
 try{sql("ALTER TABLE school_classes ADD custom_sentences TEXT");}catch(e){}
 sql("DELETE FROM school_members WHERE user_id IN (140,141); DELETE FROM school_classes WHERE teacher_id IN (140,142); DELETE FROM users WHERE id IN (140,141,142);"+
  "INSERT INTO users (id,username,role,data,email,password_hash,created_at) VALUES (140,'UcitelV','Učitel','{}','uv@test.cz','x','2026-01-01'),(141,'ZakV','Uživatel','{}','zv@test.cz','x','2026-01-01'),(142,'Jiny','Učitel','{}','ji@test.cz','x','2026-01-01');");
 let r=await call('POST','create',{name:'8.A',course:'de'},U(140)); chk('create',r.code===200);
 const cls=JSON.parse(sql("SELECT json_object('id',id,'code',code) FROM school_classes WHERE teacher_id=140"));
 const S=[{cz:'Ráno piju kávu.',target:'Ich trinke morgens Kaffee.'},{cz:'Bydlím v Praze.',target:'Ich wohne in Prag.'}];
 r=await call('POST','assign_custom',{classId:cls.id,sentences:S,title:'Lekce 5',due:'2026-12-10'},U(140));
 chk('assign',r.code===200&&/^tc-\d+-[a-z0-9]+$/.test(r.body.lessonId));
 const lessonId=r.body&&r.body.lessonId;
 r=await call('POST','assign_custom',{classId:cls.id,sentences:[{cz:'x',target:'Ich'}]},U(140)); chk('tooShort400',r.code===400);
 r=await call('POST','assign_custom',{classId:cls.id,sentences:Array(16).fill(S[0])},U(140)); chk('tooMany400',r.code===400);
 r=await call('POST','assign_custom',{classId:cls.id,sentences:[{cz:'<b>',target:'Ich bin da'}]},U(140)); chk('html400',r.code===400);
 r=await call('POST','assign_custom',{classId:cls.id,sentences:S},U(142)); chk('foreign404',r.code===404);
 r=await call('POST','join',{code:cls.code,consent:true},U(141));
 r=await call('GET','overview',null,U(141));
 chk('memberSees',r.code===200&&r.body.member&&r.body.member.task&&r.body.member.task.lessonId===lessonId&&r.body.member.custom.length===2&&r.body.member.custom[0].target==='Ich trinke morgens Kaffee.');
 // splnění: lekce tc-… v completedLessons žáka
 sql("UPDATE users SET data='"+JSON.stringify({courses:{de:{completedLessons:['l1',lessonId]}}})+"' WHERE id=141");
 r=await call('GET','students&id='+cls.id,null,U(140));
 const st=r.body&&r.body.students&&r.body.students.find(s=>s.id===141);
 chk('taskDone',st&&st.taskDone===true&&st.lessons===1);
 // --- UI žáka: úkol s vlastními větami spustí lekci 2 vět
 const member={id:cls.id,name:'8.A',course:'de',students:1,teacher:'UcitelV',task:{lessonId,title:'Lekce 5',due:'2026-12-10'},quiz:null,custom:S};
 global.apiHook=async(u,rq)=>{if(u.pathname.includes('classes.php')&&u.search.includes('overview'))return {ok:true,owned:[],member};if(rq.method()==='POST')return {ok:true};return null;};
 await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('srma_course','de')}catch(e){}});
 await p.setViewport({width:1280,height:900}); await p.reload({waitUntil:'networkidle0'}); await sleep(1800);
 await p.evaluate(()=>{window.speechSynthesis.speak=()=>{}});
 R.card=await p.evaluate(()=>/Lekce 5/.test(document.body.innerText));
 await p.evaluate(()=>[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Spustit lekci')?.click()); await sleep(800);
 const t=await p.evaluate(()=>document.body.innerText);
 R.head=(t.match(/Věta \d+\/\d+/)||[])[0];
 R.tiles=await p.evaluate(()=>[...document.querySelectorAll('.min-h-\\[104px\\] button')].map(b=>b.textContent.trim()));
 chk('uiLesson',R.head==='Věta 1/2'&&/Ráno piju kávu/.test(t)&&['Ich','trinke','morgens','Kaffee'].every(w=>R.tiles.includes(w))&&R.tiles.length===5);
 // --- UI učitele: formulář pošle věty rozdělené podle „=“
 const owned=[{id:cls.id,name:'8.A',course:'de',code:cls.code,students:1,task:null,quiz:null}];const posts=[];
 global.apiHook=async(u,rq)=>{
  if(u.pathname.includes('classes.php')&&u.search.includes('overview'))return {ok:true,owned,member:null};
  if(u.pathname.includes('classes.php')&&u.search.includes('students'))return {ok:true,class:owned[0],students:[]};
  if(u.pathname.includes('quiz.php'))return {ok:true,games:[]};
  if(rq.method()==='POST'){if(u.pathname.includes('classes.php'))posts.push({a:u.search,b:JSON.parse(rq.postData())});return {ok:true};}
  return null;};
 await p.reload({waitUntil:'networkidle0'}); await sleep(1500);
 await p.evaluate(()=>[...document.querySelectorAll('button,a')].find(b=>/^Komunita/.test(b.textContent.trim())&&b.offsetParent)?.click()); await sleep(600);
 await p.evaluate(()=>[...document.querySelectorAll('button')].find(b=>/Třída/.test(b.textContent.trim())&&b.offsetParent)?.click()); await sleep(800);
 await p.evaluate(()=>[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Žáci a úkol')?.click()); await sleep(800);
 const ta=await p.$('[data-custom-sentences] textarea');
 if(ta){await ta.type('Ráno piju kávu. = Ich trinke morgens Kaffee.\nBydlím v Praze. = Ich wohne in Prag.');
  await p.evaluate(()=>[...document.querySelectorAll('[data-custom-sentences] button')].find(b=>/Zadat věty/.test(b.textContent))?.click()); await sleep(600);}
 const sent=posts.find(x=>/assign_custom/.test(x.a));
 R.teacherPost=sent&&sent.b.sentences;
 chk('teacherForm',!!sent&&sent.b.sentences.length===2&&sent.b.sentences[1].target==='Ich wohne in Prag.'&&sent.b.sentences[0].cz==='Ráno piju kávu.');
 global.apiHook=null;
 console.log('CUSTOM',JSON.stringify(R));
 if(ok.includes(false)) throw new Error('CUSTOM FAIL '+Object.keys(R).filter(k=>R[k]===false).join(','));
};
