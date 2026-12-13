// Dnešní mix: tlačítko „Uč se 10 minut“ spustí procvičování (chyby, opakování, kousek další lekce), nejvýš 10 vět, +25 XP
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};
 const fail=m=>{throw new Error('MIX FAIL '+m+' '+JSON.stringify(R))};
 const base=require('./run3.js.user.json');const saves=[];
 global.apiHook=async(u,r)=>{
  if(u.pathname.includes('auth.php')&&u.search.includes('me')) return {ok:true,user:{...base,tourDone:true,tourV:4,completedLessons:['l1'],courses:{de:{xp:40,completedLessons:['l1'],masteredWordIds:[],mistakeExerciseIds:[]}},xp:40}};
  if(u.pathname.includes('progress.php')&&r.method()==='POST'){try{saves.push(JSON.parse(r.postData()).user)}catch(e){}return {ok:true};}
  if(r.method()==='POST') return {ok:true};
  return null;};
 await p.setViewport({width:1280,height:900}); await p.reload({waitUntil:'networkidle0'}); await sleep(1500);
 const q=(f,...a)=>p.evaluate(f,...a);
 await q(()=>{window.speechSynthesis.speak=()=>{}});
 if(!await q(()=>!!document.querySelector('[data-mix]'))) fail('tlačítko');
 await q(()=>document.querySelector('[data-mix]').click()); await sleep(800);
 const txt=()=>q(()=>document.body.innerText);

 const m=(await txt()).match(/Věta 1\/(\d+)/); R.n=m&&+m[1];
 if(!R.n||R.n>10) fail('mix');
 // složit všechny věty
 for(let k=0;k<R.n;k++){
  const words=await q(()=>{const m=document.body.innerText.match(/Věta (\d+)\/(\d+)/);if(!m)return null;
   const tiles=[...document.querySelectorAll('.min-h-\\[104px\\] button')].map(b=>b.textContent.trim());
   const all=[];Object.values({...LESSONS_DATA}).forEach(l=>l.exercises.forEach(e=>all.push(e)));
   const ex=all.find(e=>e.correctGerman.every(w=>tiles.includes(w))&&e.tiles.length===tiles.length);return ex?ex.correctGerman:null;});
  if(!words) break;
  for(const w of words){await q(w=>{const b=[...document.querySelectorAll('.min-h-\\[104px\\] button')].find(x=>x.textContent.trim()===w);b&&b.click();},w);await sleep(50);}
  await q(()=>[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Zkontrolovat')?.click()); await sleep(300);
  await q(()=>[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Pokračovat')?.click()); await sleep(400);
 }
 await sleep(1800);
 const last=saves[saves.length-1];
 R.xp=last&&last.courses&&last.courses.de&&last.courses.de.xp;
 if(R.xp!==65) fail('XP');
 console.log('MIX',JSON.stringify(R));
};
