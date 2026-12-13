// progress.php: starý snímek z jiného zařízení nesmí snížit XP, sérii ani hotové lekce; odhlášení tipů pro učitele přežije uložení – SQLite stub na 127.0.0.1:8765
const http=require('http'),cp=require('child_process'),path=require('path');
const DB=path.join(__dirname,'qt','test.db');
const call=(body,uid)=>new Promise(res=>{
 const data=JSON.stringify(body);
 const r=http.request({host:'127.0.0.1',port:8765,path:'/api/progress.php',method:'POST',headers:{'Content-Type':'application/json','X-SRMA-Request':'1','X-Test-User':String(uid)}},x=>{let b='';x.on('data',c=>b+=c);x.on('end',()=>{let j=null;try{j=JSON.parse(b)}catch(e){}res({code:x.statusCode,body:j,raw:b})})});
 r.on('error',e=>res({code:0,raw:e.message}));r.write(data);r.end();});
const sql=q=>{for(let i=0;;i++){try{return cp.execFileSync('sqlite3',['-cmd','.timeout 5000',DB,q],{encoding:'utf8'});}catch(e){if(i>4)throw e;}}};
module.exports=async()=>{
 await new Promise(r=>http.get({host:'127.0.0.1',port:8765,path:'/api/quiz.php?action=teacher_stats'},x=>{x.resume();x.on('end',r)}).on('error',r));
 const stored={teacherTips:false,xp:1000,streak:5,lastLessonDate:'2026-11-30',completedLessons:['l1','l2'],masteredWordIds:[1,2],
  courses:{de:{xp:1000,streak:5,lastLessonDate:'2026-11-30',completedLessons:['l1','l2'],masteredWordIds:[1,2]},en:{xp:300,streak:1,lastLessonDate:'2026-11-29',completedLessons:['en1']}}};
 sql("DELETE FROM users WHERE id=40; INSERT INTO users (id,username,role,data,email,password_hash,created_at) VALUES (40,'Stary','Uživatel','"+JSON.stringify(stored)+"','stary@test.cz','x','2026-01-01');");
 const R={};
 // starý snímek němčiny (z 25. 11.)
 const old={xp:200,streak:2,lastLessonDate:'2026-11-25',completedLessons:['l1'],masteredWordIds:[1,3]};
 let r=await call({user:{...old,courses:{de:old}}},40);
 let d=JSON.parse(sql("SELECT data FROM users WHERE id=40"));
 R.ok=r.code===200;
 R.deKept=d.courses.de.xp===1000&&d.courses.de.streak===5&&d.courses.de.lastLessonDate==='2026-11-30';
 R.deUnion=['l1','l2'].every(x=>d.courses.de.completedLessons.includes(x))&&[1,2,3].every(x=>d.courses.de.masteredWordIds.includes(x));
 R.enUntouched=d.courses.en&&d.courses.en.xp===300;
 R.tipsOff=d.teacherTips===false;
 // čerstvý zápis stejného dne projde normálně
 const fresh={xp:1050,streak:5,lastLessonDate:'2026-11-30',completedLessons:['l1','l2','l3'],masteredWordIds:[1,2]};
 r=await call({user:{...fresh,courses:{de:fresh}}},40);
 d=JSON.parse(sql("SELECT data FROM users WHERE id=40"));
 R.freshSaved=r.code===200&&d.courses.de.xp===1050&&d.courses.de.completedLessons.includes('l3');
 // Admin: změna platí pro jazyk (data.courses), vypnutí odemčení nemaže hotové lekce
 sql("DELETE FROM users WHERE id=41; INSERT INTO users (id,username,role,data,email,password_hash,created_at) VALUES (41,'AdminT','Admin','{}','adm@test.cz','x','2026-01-01');");
 const up=(changes)=>new Promise(res=>{const data=JSON.stringify({id:'u40',role:'Uživatel',changes});const q=http.request({host:'127.0.0.1',port:8765,path:'/api/users.php?action=update',method:'POST',headers:{'Content-Type':'application/json','X-SRMA-Request':'1','X-Test-User':'41'}},x=>{let b='';x.on('data',c=>b+=c);x.on('end',()=>res({code:x.statusCode,raw:b}))});q.write(data);q.end();});
 r=await up({xpAdd:100,streakAdd:1,unlockedAll:true,course:'de'}); d=JSON.parse(sql("SELECT data FROM users WHERE id=40"));
 R.adminCourse=r.code===200&&d.courses.de.xp===1150&&d.courses.de.streak===6&&d.courses.de.unlockedAll===true&&d.courses.en.xp===300;
 r=await up({unlockedAll:false,course:'de'}); d=JSON.parse(sql("SELECT data FROM users WHERE id=40"));
 R.adminLockKeepsLessons=r.code===200&&d.courses.de.unlockedAll===false&&d.courses.de.completedLessons.length===3;
 r=await up({reset:true,xpAdd:-1150,course:'de'}); d=JSON.parse(sql("SELECT data FROM users WHERE id=40"));
 R.adminResetAll=r.code===200&&d.courses.de.xp===0&&d.courses.en.xp===0&&d.xp===0;
 // dítě: starší zařízení nesmí ubrat hvězdičky ani nálepky
 sql("DELETE FROM users WHERE id=43; INSERT INTO users (id,username,role,data,email,password_hash,created_at) VALUES (43,'DiteT','Dítě','"+JSON.stringify({kidName:'Dite',kids:{course:'en',topics:{zviratka:{lessons:3,stars:9}},stickers:['cat','dog'],stars:10}})+"','dite43@kids.local','x','2026-01-01');");
 r=await call({user:{kids:{course:'en',topics:{barvy:{lessons:1,stars:2}},stickers:['cat'],stars:5}}},43);
 d=JSON.parse(sql("SELECT data FROM users WHERE id=43"));
 R.kidMonotonic=r.code===200&&d.kids.stars===10&&d.kids.topics.zviratka.stars===9&&d.kids.topics.barvy.lessons===1&&d.kids.stickers.includes('dog');
 console.log('PROGSTALE',JSON.stringify(R),r.raw.slice(0,200));
 if(Object.values(R).some(v=>!v)) throw new Error('PROGSTALE selhal');
};
