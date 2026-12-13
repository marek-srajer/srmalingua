// Týdenní ligy (league.php, SQLite stub 127.0.0.1:8765): postup/sestup podle minulého týdne, bez XP nezařazen, jména jen u veřejných profilů
const http=require('http'),cp=require('child_process'),path=require('path');
const DB=path.join(__dirname,'qt','test.db');
const call=(uid)=>new Promise(res=>{http.get({host:'127.0.0.1',port:8765,path:'/api/league.php?action=mine',headers:{'X-Test-User':String(uid)}},x=>{let b='';x.on('data',c=>b+=c);x.on('end',()=>{let j=null;try{j=JSON.parse(b)}catch(e){}res({code:x.statusCode,body:j,raw:b})})}).on('error',e=>res({code:0,raw:e.message}));});
const sql=q=>{for(let i=0;;i++){try{return cp.execFileSync('sqlite3',['-cmd','.timeout 5000',DB,q],{encoding:'utf8'});}catch(e){if(i>4)throw e;}}};
const wk=ts=>{const d=new Date(ts);const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const day=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-day);const y=t.getUTCFullYear();const w=Math.ceil(((t-Date.UTC(y,0,1))/864e5+1)/7);return y+'-W'+String(w).padStart(2,'0');};
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const R={},ok=[];const chk=(n,c)=>{R[n]=!!c;ok.push(!!c);};
 const now=wk(Date.now()),prev=wk(Date.now()-7*864e5);
 sql('CREATE TABLE IF NOT EXISTS league_members (user_id INT NOT NULL, week_key VARCHAR(10) NOT NULL, tier INT NOT NULL DEFAULT 0, grp INT NOT NULL DEFAULT 1, PRIMARY KEY (user_id, week_key)); CREATE TABLE IF NOT EXISTS weekly_activity (user_id INT NOT NULL, course VARCHAR(10) NOT NULL, week_key VARCHAR(10) NOT NULL, lessons INT NOT NULL DEFAULT 0, xp INT NOT NULL DEFAULT 0, stars INT NOT NULL DEFAULT 0, PRIMARY KEY (user_id, course, week_key));');
 const ids=[...Array(14).keys()].map(i=>150+i);
 sql("DELETE FROM league_members WHERE user_id BETWEEN 150 AND 170; DELETE FROM weekly_activity WHERE user_id BETWEEN 150 AND 170; DELETE FROM users WHERE id BETWEEN 150 AND 170;"+
  "INSERT INTO users (id,username,role,data,email,password_hash,created_at) VALUES "+ids.map(id=>`(${id},'Hrac${id}','Uživatel','${id===150?'{"leaderboardPublic":true}':'{}'}','h${id}@t.cz','x','2026-01-01')`).join(',')+";"+
  // minulý týden: 12 hráčů ve Stříbrné (tier 1), XP sestupně
  ids.slice(0,12).map((id,i)=>`INSERT INTO league_members (user_id,week_key,tier,grp) VALUES (${id},'${prev}',1,1); INSERT INTO weekly_activity (user_id,course,week_key,lessons,xp,stars) VALUES (${id},'de','${prev}',1,${(12-i)*10},0);`).join('')+
  // tento týden XP: 150 (1. → Zlatá), 155 (6. → zůstává), 156 (7. → zůstává), 161 (12. → Bronzová), 163 bez minulého týdne (Bronzová); 162 nic
  [150,155,156,161,163].map(id=>`INSERT INTO weekly_activity (user_id,course,week_key,lessons,xp,stars) VALUES (${id},'en','${now}',1,${id===156?30:20},0);`).join('')+
  `INSERT INTO weekly_activity (user_id,course,week_key,lessons,xp,stars) VALUES (162,'deti','${now}',1,0,5);`);
 let r=await call(150); chk('promote',r.body&&r.body.joined&&r.body.tier===2&&r.body.name==='Zlatá');
 r=await call(161); chk('demote',r.body&&r.body.tier===0);
 r=await call(155); chk('stay',r.body&&r.body.tier===1);
 r=await call(156); chk('stay2',r.body&&r.body.tier===1&&r.body.members.length===2&&r.body.members[0].me&&r.body.members[0].xp===30);
 chk('anon',r.body&&r.body.members[1].name===null);
 r=await call(163); chk('newBronze',r.body&&r.body.tier===0&&r.body.members.length===2);
 r=await call(162); chk('noXpNotJoined',r.body&&r.body.joined===false);
 r=await call(150); chk('ownName',r.body&&r.body.members[0].name==='Hrac150');
 // karta v Komunitě → Žebříček
 if(p){
  global.apiHook=async(u)=>u.pathname.includes('league.php')?{ok:true,joined:true,tier:1,name:'Stříbrná',up:5,down:5,members:[{name:'Bara',xp:120,me:false},{name:null,xp:90,me:false},{name:'Tester',xp:40,me:true}]}:null;
  await p.reload({waitUntil:'networkidle0'}); await sleep(1200);
  await p.evaluate(()=>[...document.querySelectorAll('button,a')].find(b=>/^Komunita/.test(b.textContent.trim())&&b.offsetParent)?.click()); await sleep(900);
  const t=await p.evaluate(()=>document.querySelector('[data-league]')?.innerText||'');
  chk('uiCard',/Stříbrná liga/.test(t)&&/Anonymní hráč/.test(t)&&/Tester/.test(t));
  global.apiHook=null;
 }
 console.log('LEAGUE',JSON.stringify(R));
 if(ok.includes(false)) throw new Error('LEAGUE FAIL '+Object.keys(R).filter(k=>!R[k]).join(','));
};
