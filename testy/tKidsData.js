// Postup dítěte (progress.php), výmaz a export rodiče (auth.php), správa adminem (users.php) – SQLite stub na 127.0.0.1:8765
const http=require('http'),cp=require('child_process'),path=require('path');
const DB=path.join(__dirname,'qt','test.db');
const jar=()=>({c:{}});
const call=(J,method,action,body,hdr={},file='kids.php')=>new Promise(res=>{
 const data=body?JSON.stringify(body):null;
 const cookie=Object.entries(J.c).map(([k,v])=>k+'='+v).join('; ');
 const h=Object.assign({},cookie?{Cookie:cookie}:{},data?{'Content-Type':'application/json','X-SRMA-Request':'1'}:{},hdr);
 const r=http.request({host:'127.0.0.1',port:8765,path:'/api/'+file+'?action='+action,method,headers:h},x=>{let b='';x.on('data',c=>b+=c);x.on('end',()=>{
  let j=null;try{j=JSON.parse(b)}catch(e){}res({code:x.statusCode,body:j,raw:b})})});
 r.on('error',e=>res({code:0,body:null,raw:e.message}));if(data)r.write(data);r.end();});
const sql=q=>{for(let i=0;;i++){try{return cp.execFileSync('sqlite3',['-cmd','.timeout 5000',DB,q],{encoding:'utf8'});}catch(e){if(i>4)throw e;}}};
module.exports=async(p)=>{
 const PW='Heslo1234!';
 const hash=cp.execFileSync('php',['-r',"echo password_hash('"+PW+"',PASSWORD_DEFAULT);"],{encoding:'utf8'});
 await new Promise(r=>http.get({host:'127.0.0.1',port:8765,path:'/api/quiz.php?action=teacher_stats'},x=>{x.resume();x.on('end',r)}).on('error',r));
 sql("DELETE FROM users WHERE id IN (20,21,22) OR parent_id IN (20,21); INSERT INTO users (id,username,role,data,email,password_hash,created_at) VALUES (20,'RodicA','Uživatel','{}','a@test.cz','"+hash+"','2026-01-01'),(21,'RodicB','Uživatel','{}','b@test.cz','"+hash+"','2026-01-01'),(22,'SpravceX','Admin','{}','s@test.cz','"+hash+"','2026-01-01');");
 const R={};const ok=[];const chk=(n,c)=>{R[n]=!!c;ok.push(!!c);};
 const add=async(pid,name,pin)=>{const r=await call(jar(),'POST','add',{name,pin,grade:'3. třída',consentAdult:true,password:PW},{'X-Test-User':String(pid)});return r.body&&r.body.kid&&r.body.kid.id;};
 const a1=await add(20,'Anička','1111'),a2=await add(20,'Béda','2222'),b1=await add(21,'Cyril','3333'),b2=await add(21,'Dana','4444');
 chk('seed',a1&&a2&&b1&&b2);
 // --- progress.php jako dítě
 const K={'X-Test-User':String(a1)};
 const prog=(user,h=K)=>call(jar(),'POST','x',{user},h,'progress.php');
 const kids={course:'en',topics:{'animals':{lessons:2,stars:5}},stickers:['cat','dog'],stars:5};
 let r=await prog({xp:999,leaderboardPublic:true,courses:{en:{xp:500}},streak:9,kidName:'Hacker',kids});
 chk('progOk',r.code===200&&r.body.ok);
 let d=JSON.parse(sql("SELECT data FROM users WHERE id="+a1));
 chk('onlyKids',JSON.stringify(d.kids)===JSON.stringify(kids)&&d.xp===undefined&&d.courses===undefined&&d.streak===undefined&&d.leaderboardPublic===false&&d.kidName==='Anička'&&d.consentAdult===true&&d.kidGrade==='3. třída'&&!d._guard);
 for(const [n,k] of [['badStars',{...kids,stars:'x'}],['badTopicId',{...kids,topics:{'BAD ID':{lessons:1,stars:1}}}],['badLessons',{...kids,topics:{a:{lessons:100,stars:1}}}],['badSticker',{...kids,stickers:'cat'}],['badCourse',{...kids,course:'engl-x'}],['manyStickers',{...kids,stickers:Array(201).fill('a')}],['noKids',null]]){
  r=await prog({kids:k}); chk(n,r.code===400&&r.body.error==='Neplatná data.'); }
 d=JSON.parse(sql("SELECT data FROM users WHERE id="+a1)); chk('unchangedAfterBad',JSON.stringify(d.kids)===JSON.stringify(kids));
 r=await prog({kids:{...kids,stars:6}}); d=JSON.parse(sql("SELECT data FROM users WHERE id="+a1)); chk('update',r.code===200&&d.kids.stars===6);
 r=await prog({kids:{...kids,stars:6,quizzes:[5,7]}}); d=JSON.parse(sql("SELECT data FROM users WHERE id="+a1)); chk('kidsQuizzesSaved',r.code===200&&JSON.stringify(d.kids.quizzes)===JSON.stringify([5,7]));
 r=await prog({kids:{...kids,stars:6,quizzes:['x',-1,0,5,5,1.5,...Array.from({length:35},(_,i)=>i+10)]}}); d=JSON.parse(sql("SELECT data FROM users WHERE id="+a1));
 chk('kidsQuizzesClean',r.code===200&&JSON.stringify(d.kids.quizzes)===JSON.stringify(Array.from({length:30},(_,i)=>i+15)));
 r=await prog({kids:{...kids,stars:6}}); d=JSON.parse(sql("SELECT data FROM users WHERE id="+a1)); chk('kidsQuizzesKept',r.code===200&&d.kids.quizzes.length===30);
 sql("UPDATE users SET data=json_remove(data,'$.kids.quizzes') WHERE id="+a1);
 // chybovníček: platná slova se uloží, neplatná odmítnou, bez pole zůstane uložený
 r=await prog({kids:{...kids,stars:6,review:{'zviratka|dog':2,'protiklady|small':1,'zima|Christmas tree':2}}}); d=JSON.parse(sql("SELECT data FROM users WHERE id="+a1));
 chk('reviewSaved',r.code===200&&JSON.stringify(d.kids.review)==='{"zviratka|dog":2,"protiklady|small":1,"zima|Christmas tree":2}');
 r=await prog({kids:{...kids,stars:6,review:{'zviratka|<b>':2}}}); chk('reviewBadKey',r.code===400);
 r=await prog({kids:{...kids,stars:6,review:{'zviratka|dog':5}}}); chk('reviewBadNum',r.code===400);
 r=await prog({kids:{...kids,stars:6,review:Object.fromEntries(Array.from({length:31},(_,i)=>['t|w'+String.fromCharCode(97+i%26)+String.fromCharCode(97+Math.floor(i/26)),1]))}}); chk('reviewMax30',r.code===400);
 r=await prog({kids:{...kids,stars:6}}); d=JSON.parse(sql("SELECT data FROM users WHERE id="+a1)); chk('reviewKept',r.code===200&&Object.keys(d.kids.review||{}).length===3);
 r=await prog({kids:{...kids,stars:6,review:{}}}); d=JSON.parse(sql("SELECT data FROM users WHERE id="+a1)); chk('reviewCleared',r.code===200&&!d.kids.review);
 // adventní kalendář: platné dny se uloží, když chybí, zůstanou; nesmysly 400
 r=await prog({kids:{...kids,stars:6,advent:{y:2026,d:[1,11]}}}); d=JSON.parse(sql("SELECT data FROM users WHERE id="+a1)); chk('adventSaved',r.code===200&&JSON.stringify(d.kids.advent)==='{"y":2026,"d":[1,11]}');
 r=await prog({kids:{...kids,stars:6}}); d=JSON.parse(sql("SELECT data FROM users WHERE id="+a1)); chk('adventKept',r.code===200&&d.kids.advent&&d.kids.advent.d.length===2);
 r=await prog({kids:{...kids,stars:6,advent:{y:2026,d:[25]}}}); chk('adventBadDay',r.code===400);
 r=await prog({kids:{...kids,stars:6,advent:{y:2026,d:[3,3]}}}); chk('adventDup',r.code===400);
 r=await prog({kids:{...kids,stars:6,advent:{y:'x',d:[1]}}}); chk('adventBadYear',r.code===400);
 // rodič si progress.php dál ukládá normálně
 r=await prog({xp:5},{'X-Test-User':'20'}); d=JSON.parse(sql("SELECT data FROM users WHERE id=20")); chk('parentProgress',r.code===200&&d.xp===5);
 // ochrana série za pozvánku: server ji vrátí jednou, prohlížeč ji nastavit nesmí
 sql("UPDATE users SET data=json_set(data,'$._freezeBonus',1) WHERE id=20");
 r=await prog({xp:5,_freezeBonus:3},{'X-Test-User':'20'}); d=JSON.parse(sql("SELECT data FROM users WHERE id=20"));
 chk('freezeBonusOnce',r.code===200&&r.body.freezeBonus===1&&d._freezeBonus===undefined&&d.xp===5);
 r=await prog({xp:5,_freezeBonus:3},{'X-Test-User':'20'}); chk('freezeBonusGone',r.code===200&&r.body.freezeBonus===undefined);
 // e-mailové volby: mění je jen {prefs}, běžné ukládání je nepřepíše (odhlášení z e-mailu platí i při otevřené aplikaci)
 r=await call(jar(),'POST','x',{prefs:{parentWeekly:false,inactiveEmail:false,xp:999}},{'X-Test-User':'20'},'progress.php'); d=JSON.parse(sql("SELECT data FROM users WHERE id=20"));
 chk('prefsSaved',r.code===200&&d.parentWeekly===false&&d.inactiveEmail===false&&d.xp===5);
 r=await prog({xp:6,parentWeekly:true,inactiveEmail:true},{'X-Test-User':'20'}); d=JSON.parse(sql("SELECT data FROM users WHERE id=20"));
 chk('prefsKept',r.code===200&&d.xp===6&&d.parentWeekly===false&&d.inactiveEmail===false);
 r=await call(jar(),'POST','x',{prefs:{parentWeekly:true}},{'X-Test-User':'20'},'progress.php'); d=JSON.parse(sql("SELECT data FROM users WHERE id=20")); chk('prefsBack',d.parentWeekly===true);
 r=await call(jar(),'POST','x',{prefs:{parentWeekly:false}},{'X-Test-User':String(a1)},'progress.php'); chk('prefsKid403',r.code===403);
 // export: záznamy zabezpečení podle přezdívky jen u přihlášení (ne cizí „anon“ nebo dětské události)
 try{sql("DELETE FROM security_log WHERE subject IN ('rodica','u20'); INSERT INTO security_log (event,subject,ip,detail,created_at) VALUES ('login_ok','rodica','1.1.1.1','','2026-01-01'),('kid_add','rodica','6.6.6.6','','2026-01-01'),('progress','u20','2.2.2.2','','2026-01-01');");}catch(e){}
 // --- export rodiče
 sql("DELETE FROM school_classes WHERE code='EXPT01'; DELETE FROM school_members WHERE user_id="+a1+"; INSERT INTO school_classes (id,teacher_id,name,course,code,created) VALUES (9901,22,'Malí 3.A','en-deti','EXPT01','2026-01-01'); INSERT INTO school_members (class_id,user_id,joined) VALUES (9901,"+a1+",'2026-01-02');");
 r=await call(jar(),'GET','export',null,{'X-Test-User':'20'},'auth.php');
 chk('exportChildren',r.code===200&&Array.isArray(r.body.children)&&r.body.children.length===2&&r.body.children[0].name==='Anička'&&r.body.children[0].grade==='3. třída'&&r.body.children[0].kids.stars===6&&!!r.body.children[0].consentAt);
 {const c0=r.body&&r.body.children&&r.body.children[0]; chk('exportClasses',!!c0&&JSON.stringify(c0.classes)===JSON.stringify([{name:'Malí 3.A',teacher:'SpravceX'}])&&Array.isArray(r.body.children[1].classes)&&r.body.children[1].classes.length===0);}
 sql("DELETE FROM school_classes WHERE code='EXPT01'; DELETE FROM school_members WHERE user_id="+a1+";");
 chk('exportLog',/1\.1\.1\.1/.test(r.raw)&&/2\.2\.2\.2/.test(r.raw)&&!/6\.6\.6\.6/.test(r.raw));
 chk('exportNoInternals',!/deti\.invalid|dite_20|password_hash|\$2y\$/.test(r.raw));
 // --- admin: seznam
 const AH={'X-Test-User':'22'};
 r=await call(jar(),'GET','list',null,AH,'users.php');
 const kid=r.body&&r.body.users.find(u=>u.id==='u'+a1);
 chk('adminList',r.code===200&&kid&&kid.role==='Dítě'&&kid.parentName==='RodicA'&&kid.email===''&&!/deti\.invalid/.test(r.raw));
 const before=sql("SELECT data FROM users WHERE id="+a2);
 r=await call(jar(),'POST','update',{id:'u'+a2,role:'Dítě',changes:{xpAdd:50}},AH,'users.php');
 chk('adminXpKid400',r.code===400&&r.body.error==='U dětského profilu se postup nemění.'&&sql("SELECT data FROM users WHERE id="+a2)===before);
 // admin smaže dítě → jen ono
 r=await call(jar(),'POST','delete',{id:'u'+a2},AH,'users.php');
 chk('adminDelKid',r.code===200&&sql("SELECT COUNT(*) FROM users WHERE id="+a2).trim()==='0'&&sql("SELECT COUNT(*) FROM users WHERE id IN (20,"+a1+")").trim()==='2');
 // admin smaže rodiče → děti zmizí
 r=await call(jar(),'POST','delete',{id:'u21'},AH,'users.php');
 chk('adminDelParent',r.code===200&&sql("SELECT COUNT(*) FROM users WHERE id=21 OR parent_id=21").trim()==='0');
 // --- delete_account rodiče
 r=await call(jar(),'POST','delete_account',{password:PW},{'X-Test-User':'20'},'auth.php');
 chk('delAccount',r.code===200&&sql("SELECT COUNT(*) FROM users WHERE id=20 OR parent_id=20").trim()==='0');
 console.log('KIDSDATA',JSON.stringify(R));
 if(ok.includes(false)) throw new Error('KIDSDATA FAIL '+Object.keys(R).filter(k=>!R[k]).join(','));
};
