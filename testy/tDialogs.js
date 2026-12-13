// Dialogy ze života (v Trezoru): data všech jazyků (slovo navíc není ve větě, scéna končí replikou žáka) a jedna scéna v němčině (+10 XP)
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};
 const fail=m=>{throw new Error('DIALOGS FAIL '+m+' '+JSON.stringify(R))};
 const base=require('./run3.js.user.json');const saves=[];
 global.apiHook=async(u,r)=>{
  if(u.pathname.includes('auth.php')&&u.search.includes('me')) return {ok:true,user:{...base,tourDone:true,tourV:4,xp:40,courses:{de:{xp:40,completedLessons:['l1'],masteredWordIds:[]}}}};
  if(u.pathname.includes('progress.php')&&r.method()==='POST'){try{saves.push(JSON.parse(r.postData()).user)}catch(e){}return {ok:true};}
  if(r.method()==='POST') return {ok:true};
  return null;};
 await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('srma_course','de')}catch(e){}});
 await p.setViewport({width:1280,height:900}); await p.goto('http://test.local/?zobrazit=trezor',{waitUntil:'networkidle0'}); await sleep(1500);
 const q=(f,...a)=>p.evaluate(f,...a);
 await q(()=>{window.speechSynthesis.speak=()=>{}});
 R.dataErrors=await q(()=>{const err=[];Object.entries(DIALOGS).forEach(([c,sc])=>sc.forEach(s=>{
   if(s.lines[s.lines.length-1].who!=='y')err.push(c+'/'+s.id+' konec');
   s.lines.forEach(l=>{if(l.who==='y'){const w=dialogWords(l.text);if(!l.x||w.includes(l.x))err.push(c+'/'+s.id+': '+l.text);if(w.length<2)err.push(c+'/'+s.id+' krátká');}});}));return err;});
 if(R.dataErrors.length) fail('data');
 await q(()=>document.querySelector('[data-dialog-open="restaurace"]').click()); await sleep(300);
 const lines=await q(()=>DIALOGS.de[0].lines.filter(l=>l.who==='y').map(l=>dialogWords(l.text)));
 for(const words of lines){
  await sleep(1500); // partner mluví
  for(const w of words){const ok=await q(w=>{const b=[...document.querySelectorAll('[data-dialog-tile]')].find(x=>x.dataset.dialogTile===w);if(!b)return false;b.click();return true;},w);if(!ok)fail('kartička '+w);await sleep(50);}
  await q(()=>[...document.querySelectorAll('[data-dialog] button')].find(b=>b.textContent.trim()==='Zkontrolovat').click()); await sleep(200);
  if(!await q(()=>/Výborně/.test(document.querySelector('[data-dialog]').innerText))) fail('replika '+words.join(' '));
  await q(()=>[...document.querySelectorAll('[data-dialog] button')].find(b=>b.textContent.trim()==='Pokračovat').click()); await sleep(200);
 }
 await sleep(1500);
 R.doneMark=await q(()=>/V restauraci ✓/.test(document.querySelector('[data-dialogs]').innerText));
 const last=saves[saves.length-1];R.xp=last&&last.courses&&last.courses.de&&last.courses.de.xp;
 if(!R.doneMark||R.xp!==50) fail('dokončení');
 console.log('DIALOGS',JSON.stringify(R));
};
