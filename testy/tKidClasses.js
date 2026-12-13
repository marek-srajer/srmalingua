// Dětské třídy: classes.php + kids.php (kvízový PHP server 127.0.0.1:8765 se SQLite stubem) a UI (apiHook)
const http=require('http'),cp=require('child_process'),path=require('path');
const DB=path.join(__dirname,'qt','test.db');
const call=(method,action,body,hdr={},file='classes.php',qs='')=>new Promise(res=>{
 const data=body?JSON.stringify(body):null;
 const h=Object.assign({},data?{'Content-Type':'application/json','X-SRMA-Request':'1'}:{},hdr);
 const r=http.request({host:'127.0.0.1',port:8765,path:'/api/'+file+'?action='+action+qs,method,headers:h},x=>{let b='';x.on('data',c=>b+=c);x.on('end',()=>{let j=null;try{j=JSON.parse(b)}catch(e){}res({code:x.statusCode,body:j,raw:b})})});
 r.on('error',e=>res({code:0,body:null,raw:e.message}));if(data)r.write(data);r.end();});
const sql=q=>{for(let i=0;;i++){try{return cp.execFileSync('sqlite3',['-cmd','.timeout 5000',DB,q],{encoding:'utf8'});}catch(e){if(i>4)throw e;}}};
const U=id=>({'X-Test-User':String(id)});
module.exports=async(p)=>{
 const R={},ok=[];const chk=(n,c)=>{R[n]=!!c;ok.push(!!c);};
 if(process.env.ROLE==='Uživatel'){ await parentUi(p,R,chk); console.log('KIDCLASSES',JSON.stringify(R)); if(ok.includes(false)) throw new Error('KIDCLASSES FAIL '+Object.keys(R).filter(k=>!R[k]).join(',')); return; }
 if(process.env.ROLE==='Dítě'){ await ui(p,R,chk); console.log('KIDCLASSES',JSON.stringify(R)); if(ok.includes(false)) throw new Error('KIDCLASSES FAIL '+Object.keys(R).filter(k=>!R[k]).join(',')); return; }
 await new Promise(r=>http.get({host:'127.0.0.1',port:8765,path:'/api/classes.php?action=overview',headers:U(120)},x=>{x.resume();x.on('end',r)}).on('error',r));
 const kd=JSON.stringify({kidName:'Anička',kidGrade:'3. třída',kids:{course:'en',topics:{zviratka:{lessons:2,stars:5},barvy:{lessons:1,stars:2}},stickers:[],stars:7}}).replace(/'/g,"''");
 sql("DELETE FROM school_members WHERE user_id>=120; DELETE FROM school_classes WHERE teacher_id=120; DELETE FROM mail_log WHERE rcpt IN ('rodic3@test.cz'); DELETE FROM users WHERE id IN (120,121,130,131,132,133);"+
  "INSERT INTO users (id,username,role,data,email,password_hash,created_at,parent_id,updated_at) VALUES "+
  "(120,'Paní Nováková','Učitel','{}','uc@test.cz','x','2026-01-01',NULL,NULL),"+
  "(121,'Dospely','Uživatel','{}','dosp@test.cz','x','2026-01-01',NULL,NULL),"+
  "(130,'RodicTri','Uživatel','{}','rodic3@test.cz','x','2026-01-01',NULL,NULL),"+
  "(131,'dite_130_1','Dítě','"+kd+"','dite-aaaaaaaaaaaaaaaa@deti.invalid','x','2026-01-01',130,'2026-11-20 10:00:00'),"+
  "(132,'RodicCtyri','Uživatel','{}','rodic4@test.cz','x','2026-01-01',NULL,NULL),"+
  "(133,'dite_132_1','Dítě','{\"kidName\":\"Cizí\"}','dite-bbbbbbbbbbbbbbbb@deti.invalid','x','2026-01-01',132,NULL);");
 let r=await call('POST','create',{name:'Malí 3.A',course:'en-deti'},U(120)); chk('createKidsClass',r.code===200);
 r=await call('POST','create',{name:'Zlá',course:'de-deti'},U(120)); chk('createDeDeti400',r.code===400);
 r=await call('POST','create',{name:'Dospělí',course:'en'},U(120)); chk('createAdult',r.code===200);
 const kidsCls=JSON.parse(sql("SELECT json_object('id',id,'code',code) FROM school_classes WHERE course='en-deti'"));
 const adultCls=JSON.parse(sql("SELECT json_object('id',id,'code',code) FROM school_classes WHERE course='en'"));
 r=await call('POST','join',{code:kidsCls.code},U(121)); chk('adultJoinKids400',r.code===400&&/pro děti/.test(r.body.error));
 r=await call('POST','join',{code:adultCls.code},U(131)); chk('kidJoinAdult400',r.code===400&&/pro dospělé/.test(r.body.error));
 r=await call('POST','join',{code:kidsCls.code},U(131)); chk('kidJoinKids',r.code===200&&r.body.ok);
 const mails=JSON.parse(sql("SELECT json_group_array(json_object('to',rcpt,'subject',subject,'body',body)) FROM mail_log"));
 const body=mails[0]?Buffer.from(mails[0].body.replace(/\s/g,''),'base64').toString():'';
 chk('parentMail',mails.length===1&&mails[0].to==='rodic3@test.cz'&&/Anička/.test(body)&&/Malí 3\.A/.test(body)&&/Moje děti/.test(body));
 r=await call('POST','join',{code:kidsCls.code},U(131)); chk('doubleJoinOk',r.code===200);
 chk('doubleJoinOneMail',sql("SELECT COUNT(*) FROM mail_log WHERE rcpt='rodic3@test.cz'").trim()==='1'&&!/odebráno/.test(body));
 r=await call('GET','overview',null,U(131)); chk('kidOverview',r.code===200&&r.body.member&&r.body.member.name==='Malí 3.A'&&r.body.member.topic==='');
 r=await call('GET','students',null,U(120),'classes.php','&id='+kidsCls.id);
 const s0=r.body&&r.body.students&&r.body.students[0];
 chk('studentsShape',r.code===200&&r.body.students.length===1&&s0.name==='Anička'&&s0.grade==='3. třída'&&s0.stars===7&&s0.topics.zviratka===2&&s0.topics.barvy===1);
 chk('studentsNoXp',s0&&!('xp' in s0)&&!('lastActive' in s0)&&!('streak' in s0)&&!/dite_130|invalid|username|email/.test(r.raw));
 r=await call('POST','assign_topic',{classId:kidsCls.id,topicId:'../x'},U(120)); chk('assignBad400',r.code===400);
 r=await call('POST','assign_topic',{classId:kidsCls.id,topicId:'zviratka'},U(121)); chk('assignNotTeacher404',r.code===404);
 r=await call('POST','assign_topic',{classId:kidsCls.id,topicId:'zviratka'},U(120)); chk('assignOk',r.code===200&&sql("SELECT task_lesson FROM school_classes WHERE id="+kidsCls.id).trim()==='topic:zviratka');
 r=await call('POST','assign_quiz',{classId:kidsCls.id,code:'123456'},U(120)); chk('assignQuizKids404',r.code===404);
 r=await call('POST','assign',{classId:kidsCls.id,lessonId:'l1',title:'x'},U(120)); chk('assignAdultOnKids400',r.code===400);
 r=await call('POST','assign_topic',{classId:adultCls.id,topicId:'zviratka'},U(120)); chk('assignTopicAdultClass400',r.code===400);
 r=await call('GET','overview',null,U(131)); chk('kidOverviewTopic',r.body.member&&r.body.member.topic==='zviratka'&&r.body.member.task===null);
 // rodič
 r=await call('GET','classes',null,U(130),'kids.php','&kidId=131'); chk('parentClasses',r.code===200&&r.body.classes.length===1&&r.body.classes[0].classId===kidsCls.id&&r.body.classes[0].name==='Malí 3.A'&&r.body.classes[0].teacher==='Paní Nováková');
 r=await call('GET','classes',null,U(132),'kids.php','&kidId=131'); chk('classesForeign404',r.code===404);
 r=await call('POST','leave_class',{kidId:131,classId:kidsCls.id},U(132),'kids.php'); chk('leaveForeign404',r.code===404);
 chk('stillMember',sql("SELECT COUNT(*) FROM school_members WHERE user_id=131").trim()==='1');
 r=await call('POST','leave_class',{kidId:131,classId:kidsCls.id},U(130),'kids.php'); chk('leaveOwn',r.code===200&&sql("SELECT COUNT(*) FROM school_members WHERE user_id=131").trim()==='0');
 // přesun z jiné třídy: věta v e-mailu
 await call('POST','create',{name:'Malí 3.C',course:'en-deti'},U(120));
 const c2=JSON.parse(sql("SELECT json_object('code',code) FROM school_classes WHERE name='Malí 3.C' ORDER BY id DESC LIMIT 1"));
 await call('POST','join',{code:kidsCls.code},U(131)); // zpět do první (po leaveOwn je mimo třídu)
 r=await call('POST','join',{code:c2.code},U(131)); chk('moveJoin',r.code===200);
 const m2=JSON.parse(sql("SELECT json_group_array(body) FROM mail_log WHERE rcpt='rodic3@test.cz' ORDER BY id"));
 chk('movedSentence',/odebráno/.test(Buffer.from(m2[m2.length-1].replace(/\s/g,''),'base64').toString()));
 // strop 5 e-mailů za den na rodiče
 for(let i=0;i<8;i++){ await call('POST','join',{code:i%2?kidsCls.code:c2.code},U(131)); }
 chk('mailCap5',sql("SELECT COUNT(*) FROM mail_log WHERE rcpt='rodic3@test.cz'").trim()==='5');
 // dítě nesmí do kvízu
 r=await call('POST','enter',{code:'123456',name:'x'},U(131),'quiz.php'); chk('quizEnterKid403',r.code===403||r.code===400||r.code===404);
 // host s kódem dětské třídy (bez přihlášení)
 r=await call('GET','kid_guest',null,{},'classes.php','&code='+kidsCls.code.toLowerCase());
 chk('guestKids200',r.code===200&&r.body.ok&&r.body.course==='en'&&!('className' in r.body)&&Object.keys(r.body).sort().join()==='course,ok,topicId'&&r.body.topicId==='zviratka');
 chk('guestNoLeak',!/Nováková|Anička|teacher|students|uc@test|dite_/.test(r.raw));
 r=await call('GET','kid_guest',null,{},'classes.php','&code='+adultCls.code); chk('guestAdult404',r.code===404);
 r=await call('GET','kid_guest',null,{},'classes.php','&code=ZZZZZZ'); chk('guestUnknown404',r.code===404&&/neexistuje/.test(r.body.error));
 r=await call('GET','kid_guest',null,{},'classes.php','&code='); chk('guestEmpty404',r.code===404);
 // UI
 await ui(p,R,chk);
 console.log('KIDCLASSES',JSON.stringify(R));
 if(ok.includes(false)) throw new Error('KIDCLASSES FAIL '+Object.keys(R).filter(k=>!R[k]).join(','));
};
async function ui(p,R,chk){
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));const posts=[];
 const kidsOwned={id:7,name:'Malí 3.A',course:'en-deti',code:'K7PQ2M',students:1,task:null,quiz:null,topic:'barvy'};
 let joined=false;
 global.apiHook=async(u,r)=>{
  if(r.method()==='POST'&&u.pathname.includes('classes.php')){posts.push(u.search+' '+r.postData());if(u.search.includes('join'))joined=true;return {ok:true};}
  if(u.pathname.includes('classes.php')&&u.search.includes('overview')) return {ok:true,owned:process.env.ROLE==='Učitel'?[kidsOwned]:[],member:process.env.ROLE==='Dítě'&&joined?{id:7,name:'Malí 3.A',course:'en-deti',students:1,task:null,quiz:null,topic:'barvy',teacher:'Paní'}:null};
  if(u.pathname.includes('classes.php')&&u.search.includes('students')) return {ok:true,class:kidsOwned,students:[{id:31,name:'Anička',grade:'3. třída',stars:7,topics:{zviratka:2,barvy:1}}]};
  if(u.pathname.includes('quiz.php')) return {ok:true,games:[]};
  return null;};
 await p.reload({waitUntil:'networkidle0'}); await sleep(1500);
 if(process.env.ROLE==='Dítě'){
  chk('uiCardPresent',await p.evaluate(()=>!!document.querySelector('[data-kid-join]')));
  chk('uiNoBadgeBefore',await p.evaluate(()=>!document.querySelector('[data-kid-task-badge]')));
  await p.type('[data-kid-join-code]','k7pq2m'); await sleep(100);
  chk('uiUpper',await p.evaluate(()=>document.querySelector('[data-kid-join-code]').value==='K7PQ2M'));
  await p.evaluate(()=>document.querySelector('[data-kid-join-btn]').click()); await sleep(600);
  chk('uiJoinPost',posts.some(x=>x.includes('action=join')&&x.includes('"code":"K7PQ2M"')));
  chk('uiJoinMsg',await p.evaluate(()=>(document.querySelector('[data-kid-join-msg]')||{}).textContent==='Jsi ve třídě Malí 3.A!'));
  chk('uiTaskUnlocked',await p.evaluate(()=>{const t=document.querySelector('[data-kid-topic="barvy"]');return !!t&&!t.disabled;}));
  chk('uiBadge',await p.evaluate(()=>{const t=document.querySelector('[data-kid-task-topic="1"]');return !!t&&t.dataset.kidTopic==='barvy'&&t.textContent.includes('Úkol od učitele');}));
 } else {
  const click=async(t)=>p.evaluate((t)=>{const b=[...document.querySelectorAll('button')].filter(x=>x.textContent.trim().includes(t)&&!x.disabled&&x.offsetParent);if(b[0]){b[0].click();return true}return false},t);
  await click('Komunita');await sleep(600);await click('🏫 Třída');await sleep(800);
  chk('uiCourseOption',await p.evaluate(()=>[...document.querySelectorAll('select option')].some(o=>o.textContent==='Angličtina pro malé'&&o.value==='en-deti')));
  await p.select('select[aria-label="Jazyk třídy"]','en-deti');
  await p.type('input[placeholder^="Název třídy"]','Malí 3.B');await click('Založit');await sleep(500);
  chk('uiCreatePost',posts.some(x=>x.includes('action=create')&&x.includes('"course":"en-deti"')));
  await click('Žáci a úkol');await sleep(800);
  const t=await p.evaluate(()=>document.querySelector('[data-kid-student]')?document.querySelector('[data-kid-student]').innerText:'');
  chk('uiStudentRow',/Anička/.test(t)&&/3\. třída/.test(t)&&/7/.test(t)&&/2\/3/.test(t));
  chk('uiNoXpColumn',await p.evaluate(()=>!/\bXP\b/.test(document.body.innerText.split('Moje třídy')[1]||'')));
  await p.select('select[aria-label="Téma pro třídu"]','zviratka'); await click('Uložit téma'); await sleep(400);
  chk('uiAssignTopic',posts.some(x=>x.includes('action=assign_topic')&&x.includes('"topicId":"zviratka"')));
 }
}

async function parentUi(p,R,chk){
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));const posts=[];let inClass=true;
 global.apiHook=async(u,r)=>{
  if(u.pathname.includes('kids.php')){
   if(r.method()==='GET') return u.search.includes('action=classes')?{ok:true,classes:inClass?[{classId:7,name:'Malí 3.A',teacher:'Paní Nováková'}]:[]}:{ok:true,kids:[{id:5,name:'Anička',grade:'3. třída',avatar:null}]};
   posts.push(u.search+' '+r.postData()); if(u.search.includes('leave_class')) inClass=false; return {ok:true};
  }
  return null;};
 await p.reload({waitUntil:'networkidle0'}); await sleep(1500);
 await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/^Profil/.test(x.textContent.trim()));if(b)b.click();}); await sleep(900);
 chk('uiParentClass',await p.evaluate(()=>{const l=document.querySelector('[data-kid-classes]');return !!l&&l.innerText.includes('Malí 3.A')&&l.innerText.includes('Paní Nováková');}));
 await p.evaluate(()=>document.querySelector('[data-kid-class-leave]').click()); await sleep(400);
 await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].filter(x=>x.textContent.trim()==='Potvrdit');(b[b.length-1]||{click(){}}).click();}); await sleep(600);
 chk('uiLeavePost',posts.some(x=>x.includes('leave_class')&&x.includes('"kidId":5')&&x.includes('"classId":7')));
 chk('uiClassGone',await p.evaluate(()=>!document.querySelector('[data-kid-classes]')));
}
