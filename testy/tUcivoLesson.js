// Učivo ze školy: lekce 1 tématu uloží ucivo.en[téma].l=[1] (cesta beze změny), dlaždice ★; test se 3 chybami nesplní téma
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};
 const fail=m=>{throw new Error('UCIVOLESSON FAIL '+m+' '+JSON.stringify(R))};
 const base=require('./run3.js.user.json');const saves=[];
 global.apiHook=async(u,r)=>{
  if(u.pathname.includes('auth.php')&&u.search.includes('me')) return {ok:true,user:{...base,tourDone:true,tourV:9,courses:{en:{xp:0,completedLessons:['en1'],masteredWordIds:[]}}}};
  if(u.pathname.includes('progress.php')&&r.method()==='POST'){try{saves.push(JSON.parse(r.postData()).user)}catch(e){}return {ok:true};}
  if(r.method()==='POST') return {ok:true};
  return null;};
 await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('srma_course','en');localStorage.setItem('srma_mode','ucivo')}catch(e){}});
 await p.goto('http://test.local/?ucivo=past-simple',{waitUntil:'networkidle0'}); await sleep(1500);
 const q=(f,...a)=>p.evaluate(f,...a);
 const click=re=>q(s=>{const re=new RegExp(s);const b=[...document.querySelectorAll('button')].find(x=>re.test(x.textContent.trim()));if(b){b.click();return true}return false},re);
 const tap=async words=>{for(const w of words){await q(w=>{const b=[...document.querySelectorAll('.min-h-\\[104px\\] button')].find(x=>x.textContent.trim()===w);b&&b.click();},w);await sleep(60);}};
 const play=async(id,wrong)=>{
  await q(id=>document.querySelector(`[data-ucivo-lesson="${id.split('-').pop()}"]`).click(),id); await sleep(800);
  for(let k=0;k<20;k++){
   const words=await q(id=>{const m=document.body.innerText.match(/Věta (\d+)\/(\d+)/);return m?buildSchoolLesson(id).exercises[Number(m[1])-1].correctGerman:null;},id);
   if(!words) break;
   if(k<wrong){await tap([...words].reverse());await click('^Zkontrolovat$');await sleep(400);if(!await click('^Opravit větu$'))fail('chyba se neuznala '+k);await sleep(300);}
   await tap(words);
   await click('^Zkontrolovat$'); await sleep(400);
   await click('^Pokračovat$'); await sleep(500);
  }
  await sleep(1500);
  const cel=await q(()=>{const t=document.body.innerText;return /lekce dokončena/i.test(t)?'lekce':/test zatím nevyšel/i.test(t)?'nevyšel':/test splněn/i.test(t)?'splněn':'nic';});
  await q(()=>document.querySelector('button[aria-label="Zavřít"]')?.click()); await sleep(1500);
  return cel;
 };
 await q(()=>{window.speechSynthesis.speak=()=>{}});
 R.cel1=await play('ucivo-en-past-simple-1',0);
 if(R.cel1!=='lekce') fail('po lekci chybí karta Lekce dokončena');
 const last=saves[saves.length-1];
 if(!last) fail('nic se neuložilo');
 R.ucivo=last.ucivo; R.completed=last.completedLessons;
 if(JSON.stringify((last.ucivo||{}).en?.['past-simple']?.l)!=='[1]') fail('ucivo.l');
 if(JSON.stringify(last.completedLessons)!=='["en1"]') fail('completedLessons se změnily');
 R.xp=last.courses?.en?.xp; if(!(R.xp>0)) fail('XP');
 // zpět na mřížku: dlaždice má hvězdičku
 await click('^← Témata$'); await sleep(500);
 R.stars=await q(()=>document.querySelector('[data-ucivo-topic="past-simple"]')?.getAttribute('data-stars'));
 if(R.stars!=='1') fail('hvězdičky na dlaždici');
 // test se 3 chybami → t zůstane 0
 await q(()=>document.querySelector('[data-ucivo-topic="past-simple"]').click()); await sleep(500);
 const n=saves.length;
 R.celBad=await play('ucivo-en-past-simple-test',3);
 if(R.celBad!=='nevyšel') fail('po neúspěšném testu chybí vysvětlení');
 const t=saves[saves.length-1];
 if(saves.length===n) fail('test se neuložil');
 R.afterTest=t.ucivo?.en?.['past-simple'];
 if(R.afterTest?.t===1) fail('test se 3 chybami splněn');
 if(JSON.stringify(R.afterTest?.l)!=='[1]') fail('test změnil lekce');
 if(await q(()=>document.querySelector('[data-ucivo-topic-view]') && document.body.innerText.includes('Procvičit znovu'))) fail('Procvičit znovu bez splněného testu');
 // test bez chyby → t:1, dlaždice „Hotovo“
 R.celOk=await play('ucivo-en-past-simple-test',0);
 if(R.celOk!=='splněn') fail('po testu chybí Test splněn');
 R.okTest=saves[saves.length-1].ucivo?.en?.['past-simple'];
 if(R.okTest?.t!==1) fail('test bez chyby nesplněn');
 await click('^← Témata$'); await sleep(500);
 if(await q(()=>document.querySelector('[data-ucivo-topic="past-simple"]')?.getAttribute('data-done'))!=='1') fail('dlaždice není hotová');
 // Profil: karta Moje témata
 R.tiles=await q(()=>document.querySelectorAll('[data-ucivo-topic]').length);
 await q(()=>[...document.querySelectorAll('[data-ucivo-nav="profil"]')].find(x=>x.offsetParent)?.click()); await sleep(600);
 R.card=await q(()=>document.querySelector('[data-ucivo-done-card]')?.innerText.replace(/\s+/g,' '));
 if(!R.card||!R.card.includes('Moje témata')||!R.card.includes(`1 z ${R.tiles}`)||!R.card.includes('nejlíp: Minulý čas prostý')||!R.card.includes('★☆☆')) fail('karta Moje témata');
 console.log('UCIVOLESSON',JSON.stringify(R));
};
