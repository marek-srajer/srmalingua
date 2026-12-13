// Adventní kalendář: dnešek 9. 12., zamčené dny, zmeškané jde otevřít, +10 XP jen poprvé, kvíz a věta.
// Spouští se dvakrát: dospělý (ROLE=Uživatel) a dítě (ROLE=Dítě) – větev podle toho, co je na stránce.
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};
 const fail=m=>{throw new Error('ADVENT FAIL '+m+' '+JSON.stringify(R))};
 const saves=[];
 const base=require('./run3.js.user.json');const adult=process.env.ROLE!=='Dítě';
 global.apiHook=async(u,r)=>{if(u.pathname.includes('progress.php')&&r.method()==='POST'){try{saves.push(JSON.parse(r.postData()).user)}catch(e){}return {ok:true};}
  if(adult&&u.pathname.includes('auth.php')&&u.search.includes('me')) return {ok:true,user:{...base,xp:100,courses:{de:{xp:100,completedLessons:[],masteredWordIds:[]}},tourDone:true,tourV:99,advent:undefined}};
  return null;};
 const setDate=async d=>{await p.evaluateOnNewDocument(d=>{window.__SRMA_ADVENT_DATE=d},d);};
 const q=(f,...a)=>p.evaluate(f,...a);
 // mimo advent karta není
 await setDate('2026-11-28'); await p.reload({waitUntil:'networkidle0'}); await sleep(1500);
 if(await q(()=>!!document.querySelector('[data-advent],[data-kid-advent]'))) fail('karta mimo advent');
 await setDate('2026-12-11'); await p.reload({waitUntil:'networkidle0'}); await sleep(1500);
 await q(()=>{window.speechSynthesis.speak=()=>{}});
 const kid=await q(()=>!!document.querySelector('[data-kid-home]'));
 if(kid){
  const st=await q(()=>[...document.querySelectorAll('[data-kid-adv-day]')].map(b=>b.className.split(' ')[1]));
  R.kidStates=st.join(',');
  if(st.length!==24||st[10]!=='today'||st[11]!=='lock'||st[0]!=='missed') fail('stavy dítěte');
  const stars0=await q(()=>+document.querySelector('[data-kid-stars]').textContent.trim());
  await q(()=>document.querySelector('[data-kid-adv-day="11"]').click()); await sleep(400);
  R.kidWin=await q(()=>document.querySelector('[data-kid-adv-win]')?.innerText.replace(/\s+/g,' '));
  await q(()=>document.querySelector('[data-kid-adv-day="11"]').click()); await sleep(300);
  const stars1=await q(()=>+document.querySelector('[data-kid-stars]').textContent.trim());
  await sleep(1500);
  const last=saves[saves.length-1];
  R.kidSave=last&&JSON.stringify(last.kids&&last.kids.advent);
  if(!/cold/.test(R.kidWin||'')||!/\+1/.test(R.kidWin)) fail('okénko dítěte');
  if(stars1!==stars0+1) fail('hvězdička '+stars0+'→'+stars1);
  if(!last||!last.kids.advent||last.kids.advent.d.join()!=='11'||last.kids.advent.y!==2026) fail('uložení dítěte');
  console.log('ADVENT KID',JSON.stringify(R));return;
 }
 const states=()=>q(()=>[...document.querySelectorAll('[data-advent] [data-adv-day]')].slice(0,24).map(b=>b.dataset.advState));
 const st=await states(); R.states=st.join(',');
 if(st.length!==24||st[10]!=='today'||st[11]!=='lock'||st[23]!=='lock'||st[0]!=='missed') fail('stavy');
 if(!/11 okének čeká/.test(await q(()=>document.querySelector('[data-advent]').innerText))) fail('počítadlo');
 // dnešní okénko (9 = minikvíz): +10 XP, správná odpověď
 const open=async d=>{await q(d=>document.querySelector(`[data-advent] [data-adv-day="${d}"]`).click(),d);await sleep(400);};
 const close=async()=>{await q(()=>[...document.querySelectorAll('.adv-win button')].find(b=>b.textContent==='Zavřít').click());await sleep(200);};
 await open(11);
 R.win11=await q(()=>document.querySelector('[data-adv-win]')?.innerText.replace(/\s+/g,' '));
 if(!/Minikvíz/.test(R.win11)||!/\+10 XP/.test(R.win11)) fail('okénko 11');
 await q(()=>document.querySelector('[data-adv-opt="0"]').click()); await sleep(200);
 if(!/Správně/.test(await q(()=>document.querySelector('[data-adv-win]').innerText))) fail('kvíz');
 await close();
 await open(11);
 if(!/už máš otevřené/.test(await q(()=>document.querySelector('[data-adv-win]').innerText))) fail('podruhé');
 await close();
 // zmeškané okénko 3 = věta (de): obě pořadí jsou správně
 await open(3);
 const words=await q(()=>[...document.querySelectorAll('[data-adv-tile]')].map(b=>b.dataset.advTile));
 const order=['Wir','backen','heute','Plätzchen'].filter(w=>words.includes(w)).length===4?['Wir','backen','heute','Plätzchen']:null;
 if(!order) fail('kartičky věty '+words);
 for(const w of order){await q(w=>document.querySelector(`[data-adv-tile="${w}"]`).click(),w);await sleep(80);}
 if(!/Správně/.test(await q(()=>document.querySelector('[data-adv-win]').innerText))) fail('věta');
 await close();
 // volba jazyka: angličtina → okénko 3 je anglická věta, volba se pamatuje
 await q(()=>document.querySelector('[data-adv-lang="en"]').click()); await sleep(200);
 await open(3);
 R.en3=await q(()=>[...document.querySelectorAll('[data-adv-tile]')].map(b=>b.dataset.advTile).join(' '));
 if(!/decorate/.test(R.en3)) fail('angličtina');
 if(!/už máš otevřené/.test(await q(()=>document.querySelector('[data-adv-win]').innerText))) fail('jazyk nedá XP znovu');
 await close();
 R.langSaved=await q(()=>localStorage.getItem('srma_advent_lang'));
 if(R.langSaved!=='en') fail('pamatování jazyka');
 await q(()=>localStorage.removeItem('srma_advent_lang'));
 if(await q(()=>!document.querySelector('[data-advent] [data-adv-day="12"]').disabled)) fail('12 není zamčené');
 await sleep(1500);
 const last=saves[saves.length-1];
 R.save=last&&JSON.stringify({advent:last.advent});
 if(!last||!last.advent||last.advent.d.slice().sort().join()!=='11,3') fail('uložení');
 // XP: dvě okénka = +20 (začátek 100)
 R.xp=last.courses&&last.courses.de&&last.courses.de.xp;
 if(R.xp!==120) fail('XP');
 // mobil: dnešní okénko samo vyskočí, jednou za den
 await p.evaluate(()=>localStorage.removeItem('srma_advent_pop'));
 await p.setViewport({width:390,height:844}); await p.reload({waitUntil:'networkidle0'}); await sleep(2500);
 R.pop=await q(()=>!!document.querySelector('[data-adv-ask]'));
 if(!R.pop) fail('mobil bez vyskočení');
 await q(()=>[...document.querySelectorAll('[data-adv-ask] button')].find(b=>b.textContent==='Později').click()); await sleep(200);
 await p.reload({waitUntil:'networkidle0'}); await sleep(2500);
 if(await q(()=>!!document.querySelector('[data-adv-ask]'))) fail('vyskočilo podruhé');
 await p.setViewport({width:1280,height:900});
 console.log('ADVENT',JSON.stringify(R));
};
