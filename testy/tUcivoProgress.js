// progress.php: data.ucivo se slučuje (sjednocení lekcí, max testu), neplatné se zahodí, nejvýš 50 témat – SQLite stub na 127.0.0.1:8765
const http=require('http'),cp=require('child_process'),path=require('path');
const DB=path.join(__dirname,'qt','test.db');
const call=(body,uid)=>new Promise(res=>{
 const data=JSON.stringify(body);
 const r=http.request({host:'127.0.0.1',port:8765,path:'/api/progress.php',method:'POST',headers:{'Content-Type':'application/json','X-SRMA-Request':'1','X-Test-User':String(uid)}},x=>{let b='';x.on('data',c=>b+=c);x.on('end',()=>res({code:x.statusCode,raw:b}))});
 r.on('error',e=>res({code:0,raw:e.message}));r.write(data);r.end();});
const sql=q=>{for(let i=0;;i++){try{return cp.execFileSync('sqlite3',['-cmd','.timeout 5000',DB,q],{encoding:'utf8'});}catch(e){if(i>4)throw e;}}};
module.exports=async()=>{
 await new Promise(r=>http.get({host:'127.0.0.1',port:8765,path:'/api/quiz.php?action=teacher_stats'},x=>{x.resume();x.on('end',r)}).on('error',r));
 sql("DELETE FROM users WHERE id=44; INSERT INTO users (id,username,role,data,email,password_hash,created_at) VALUES (44,'UcivoT','Uživatel','"+JSON.stringify({ucivo:{en:{'past-simple':{l:[1,2],t:1}}}})+"','uc44@test.cz','x','2026-01-01');");
 sql("CREATE TABLE IF NOT EXISTS weekly_activity (user_id INT NOT NULL, course VARCHAR(10) NOT NULL, week_key VARCHAR(10) NOT NULL, lessons INT NOT NULL DEFAULT 0, xp INT NOT NULL DEFAULT 0, stars INT NOT NULL DEFAULT 0, PRIMARY KEY (user_id, course, week_key)); DELETE FROM weekly_activity WHERE user_id=44;");
 const weekLessons=()=>Number(sql("SELECT COALESCE(SUM(lessons),0) FROM weekly_activity WHERE user_id=44 AND course='en'").trim());
 const get=()=>JSON.parse(sql("SELECT data FROM users WHERE id=44")).ucivo;
 const R={};
 let r=await call({user:{ucivo:{en:{'past-simple':{l:[1],t:0},will:{l:[3,1,1,9,'x'],t:0},'BAD KEY':{l:[1],t:0}},EN:{a:{l:[1],t:0}}}}},44);
 let u=get();
 R.merge=r.code===200&&JSON.stringify(u.en['past-simple'])==='{"l":[1,2],"t":1}'&&JSON.stringify(u.en.will)==='{"l":[1,3],"t":0}';
 R.invalidDropped=!u.en['BAD KEY']&&!u.EN;
 // týdenní přehled učitele: nové lekce tématu (will 1 a 3) = +2, stará past-simple se znovu nepočítá
 R.weekly=weekLessons(); R.weeklyOk=R.weekly===2;
 r=await call({user:{ucivo:{en:{will:{l:[1,3],t:0}}}}},44);
 R.weeklyNoRepeat=weekLessons()===2;
 r=await call({user:{ucivo:'x'}},44);
 R.stringKeeps=r.code===200&&JSON.stringify(get())===JSON.stringify(u);
 r=await call({user:{xp:1}},44);
 R.omitKeeps=r.code===200&&JSON.stringify(get())===JSON.stringify(u);
 const many={};for(let i=0;i<60;i++)many['t'+i]={l:[1],t:0};
 sql("DELETE FROM users WHERE id=44; INSERT INTO users (id,username,role,data,email,password_hash,created_at) VALUES (44,'UcivoT','Uživatel','{}','uc44@test.cz','x','2026-01-01');");
 r=await call({user:{ucivo:{en:many}}},44);
 R.cap50=r.code===200&&Object.keys(get().en).length===50;
 console.log('UCIVOPROG',JSON.stringify(R),r.raw.slice(0,200));
 if(Object.entries(R).some(([k,v])=>k!=='weekly'&&!v)) throw new Error('UCIVOPROG selhal');
};
