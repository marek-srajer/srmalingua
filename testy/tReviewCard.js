// Opakování na Cestě: karta, odznak u Trezoru, započtení do denního cíle jednou za den
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const base=require('./run3.js.user.json');
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Prague'}).format(new Date());
 const yest=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Prague'}).format(new Date(Date.now()-86400000));
 const guest=!!process.env.LOGGEDOUT;
 const posts=[]; let user={...base};
 global.apiHook=async(u,r)=>{
  if(u.pathname.includes('progress.php')&&r.method()==='POST'){try{posts.push(JSON.parse(r.postData()).user)}catch(e){} return {ok:true};}
  if(u.pathname.includes('auth.php')&&u.search.includes('me')) return guest?null:{ok:true,user:{...user,tourDone:true,tourV:4,seenIntros:[]}};
  return null;};
 const load=async(q)=>{await p.goto(p.url().split('?')[0]+(q||''),{waitUntil:'networkidle0'}); await sleep(1800);};
 const txt=()=>p.evaluate(()=>document.body.innerText);
 const click=re=>p.evaluate(s=>{const re=new RegExp(s);const b=[...document.querySelectorAll('button')].find(x=>re.test(x.textContent.trim())&&x.offsetParent!==null);if(b){b.click();return true}return false},re);
 const ids=n=>p.evaluate(n=>buildFull2000Vocabulary().filter(w=>w.level==='A1').slice(0,n).map(w=>w.id),n);
 const mk=(idl,dueN,extra)=>({...base,masteredWordIds:idl,wordReviews:Object.fromEntries(idl.map((id,i)=>[String(id),[0,i<dueN?today:'2099-01-01']])),...extra});
 const session=async(wrong)=>{
  if(!await click('^ZOPAKOVAT$')) throw new Error('chybí ZOPAKOVAT');
  await sleep(500);
  for(let k=0;k<20;k++){
   const done=await p.evaluate(()=>document.body.innerText.includes('Uložit a zavřít')); if(done) break;
   const ok=await p.evaluate((wrong)=>{const pr=document.querySelector('div.break-words.font-black')?.textContent.trim(); if(!pr) return false;
    const ws=buildFull2000Vocabulary().filter(w=>w.de===pr||w.cz===pr); const good=new Set(ws.map(w=>w.de===pr?w.cz:w.de));
    const g=[...document.querySelectorAll('.grid button')].find(x=>good.has(x.textContent.trim())); const b=wrong&&g?[...g.parentElement.querySelectorAll('button')].find(x=>x!==g):g; if(!b) return false; b.click(); return true;},!!wrong);
   if(!ok) throw new Error('otázku nejde zodpovědět');
   await sleep(150); await click('^Další$'); await sleep(150);
  }
  await click('Uložit a zavřít'); await sleep(2500);
 };
 const last=()=>posts[posts.length-1];
 const R={}; const fail=[];
 const chk=(n,c)=>{R[n]=!!c; if(!c) fail.push(n);};
 await p.setViewport({width:1280,height:900});

 if(guest){
  await load(); const t=await txt();
  chk('guestNoCard',!/Opakování na dnes|Dnešní opakování hotovo/.test(t));
  chk('guestNoBadge',(await p.evaluate(()=>document.querySelectorAll('[data-review-badge]').length))===0);
 } else {
  const I=await ids(25);
  // cardShown + badge
  user=mk(I.slice(0,5),3,{streak:2,lastLessonDate:yest,todayCompletedCount:0}); await load();
  let t=await txt();
  chk('cardShown',/Opakování na dnes/.test(t)&&/3 slovíčka/.test(t));
  chk('badge',await p.evaluate(()=>{const b=[...document.querySelectorAll('[data-review-badge]')];return b.length>=2&&b.every(x=>x.textContent.trim()==='3');}));
  // countsOnce + streakYesterday
  posts.length=0; await session(); let s=last();
  chk('countsOnce',s&&s.todayCompletedCount===1&&s.reviewDoneDate===today&&s.lastLessonDate===today);
  chk('streakYesterday',s&&s.streak===3);
  t=await txt(); chk('doneCard',/Dnešní opakování hotovo/.test(t)&&!/ZOPAKOVAT/.test(t));
  chk('celebration',/Opakování splněno – počítá se do denního cíle/.test(t));
  // druhá relace téhož dne
  user=mk(I.slice(0,6),1,{streak:3,lastLessonDate:today,todayCompletedCount:1,reviewDoneDate:today}); await load();
  {const tt=await txt(); chk('doneStays',/Opakování na dnes/.test(tt)&&/1 slovíčko/.test(tt));}
  posts.length=0; await session(); s=last();
  chk('onlyOnce',s&&s.todayCompletedCount===1&&s.streak===3);
  // over15
  user=mk(I.slice(0,20),20,{streak:2,lastLessonDate:yest,todayCompletedCount:0}); await load();
  posts.length=0; await session(); s=last();
  chk('over15a',!s||!s.reviewDoneDate);
  user=mk(I.slice(0,20),5,{streak:2,lastLessonDate:yest,todayCompletedCount:0}); await load(); posts.length=0; await session(); s=last();
  chk('over15b',s&&s.todayCompletedCount===1&&s.reviewDoneDate===today);
  // streakToday
  user=mk(I.slice(0,3),3,{streak:4,lastLessonDate:today,todayCompletedCount:1}); await load();
  posts.length=0; await session(); s=last();
  chk('streakToday',s&&s.streak===4&&s.todayCompletedCount===2);
  // allWrong: samé chyby se nezapočtou
  user=mk(I.slice(0,3),3,{streak:2,lastLessonDate:yest,todayCompletedCount:0}); await load();
  posts.length=0; await session(true); s=last();
  chk('allWrongNoCredit',s&&!s.reviewDoneDate&&s.todayCompletedCount!==1);
  // perCourse
  user={...base,masteredWordIds:[],wordReviews:{},courses:{de:{xp:10,streak:1,lastLessonDate:today,masteredWordIds:I.slice(0,3),wordReviews:{},reviewDoneDate:today},en:{xp:0}}};
  await load('?kurz=en'); t=await txt();
  chk('perCourse',!/Dnešní opakování hotovo/.test(t));
 }
 console.log('REVIEWCARD',JSON.stringify(R));
 if(fail.length) throw new Error('REVIEWCARD FAIL '+fail.join());
};
