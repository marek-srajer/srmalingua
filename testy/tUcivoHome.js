// Učivo ze školy: přepínač v Profilu zapne režim (pamatuje se), mřížka témat, vlastní lišta, ?ucivo=<téma>, návrat na cestu
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};
 const fail=m=>{throw new Error('UCIVOHOME FAIL '+m+' '+JSON.stringify(R))};
 const base=require('./run3.js.user.json');
 global.apiHook=async(u,r)=>{
  if(u.pathname.includes('auth.php')&&u.search.includes('me')) return {ok:true,user:{...base,tourDone:true,tourV:9}};
  if(r.method()==='POST') return {ok:true};
  return null;};
 await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('srma_course','en')}catch(e){}});
 await p.evaluate(()=>{try{localStorage.removeItem('srma_mode')}catch(e){}});
 const q=(f,...a)=>p.evaluate(f,...a);
 const go=async(path)=>{await p.goto('http://test.local/'+path,{waitUntil:'networkidle0'});await sleep(1500);};
 const vis=sel=>q(s=>{const b=[...document.querySelectorAll(s)].find(x=>x.offsetParent);if(b){b.click();return true}return false},sel);
 const side=()=>q(()=>document.querySelector('aside nav')?.innerText||'');
 await go('');
 R.pathFirst=!!(await q(()=>!document.querySelector('[data-ucivo-home]')))&&/Cesta/.test(await side());
 if(!R.pathFirst) fail('bez režimu má být cesta');
 // Profil → přepínač
 await q(()=>[...document.querySelectorAll('aside button')].find(x=>/Profil/.test(x.textContent))?.click()); await sleep(500);
 R.switchText=await q(()=>[...document.querySelectorAll('[data-ucivo-switch]')].map(x=>x.textContent).join('|'));
 if(!/Celý kurz/.test(R.switchText)||!/Učivo ze školy/.test(R.switchText)) fail('texty přepínače');
 if(!await vis('[data-ucivo-switch="ucivo"]')) fail('přepínač');
 await sleep(600);
 R.mode=await q(()=>localStorage.getItem('srma_mode'));
 if(R.mode!=='ucivo') fail('srma_mode');
 R.tiles=await q(()=>document.querySelectorAll('[data-ucivo-home] [data-ucivo-topic]').length);
 if(R.tiles<11) fail('málo dlaždic');
 R.nav=await side();
 if(/Cesta|Trezor|Komunita|Pevnost/.test(R.nav)) fail('stará lišta');
 if(!/Témata/.test(R.nav)||!/Opakování/.test(R.nav)||!/Třída/.test(R.nav)) fail('lišta režimu');
 if(!/Učivo ze školy/.test(await q(()=>document.body.innerText))) fail('nadpis režimu');
 // po reloadu pořád zapnuto
 await go('');
 if(!await q(()=>!!document.querySelector('[data-ucivo-home] [data-ucivo-topic]'))) fail('po reloadu');
 // Třída
 if(!await vis('[data-ucivo-nav="trida"]')) fail('nav třída'); await sleep(500);
 if(await q(()=>!!document.querySelector('[data-ucivo-home]'))) fail('třída ukazuje mřížku');
 // ?ucivo=past-simple otevře téma
 await go('?ucivo=past-simple');
 R.topic=await q(()=>document.querySelector('[data-ucivo-topic-view]')?.getAttribute('data-ucivo-topic-view'));
 if(R.topic!=='past-simple') fail('téma z odkazu');
 R.search=await q(()=>location.search);
 if(/ucivo/.test(R.search)) fail('?ucivo zůstalo v adrese');
 R.lessons=await q(()=>[...document.querySelectorAll('[data-ucivo-lesson]')].map(x=>x.getAttribute('data-ucivo-lesson')).join(','));
 if(R.lessons!=='1,2,3,test') fail('lekce tématu');
 // neověřené téma na test.local → mřížka
 R.hidden=await q(()=>(SCHOOL_TOPICS.find(t=>!t.overeno)||{}).id);
 if(R.hidden){ // od 3. 12. 2026 jsou všechna ověřená; skrývání hlídá i tUcivoData
 await go('?ucivo='+R.hidden);
 if(await q(()=>!!document.querySelector('[data-ucivo-topic-view]'))) fail('neověřené téma se otevřelo');
 if(!await q(()=>!!document.querySelector('[data-ucivo-home] [data-ucivo-topic]'))) fail('neověřené téma: chybí mřížka');
 if(await q(s=>!!document.querySelector(`[data-ucivo-topic="${s}"]`),R.hidden)) fail('neověřené téma v mřížce');}
 // zpět na celý kurz
 if(!await vis('[data-ucivo-nav="profil"]')) fail('nav profil'); await sleep(500);
 if(!await vis('[data-ucivo-switch="kurz"]')) fail('přepínač zpět'); await sleep(800);
 R.modeOff=await q(()=>localStorage.getItem('srma_mode'));
 if(R.modeOff) fail('režim zůstal');
 if(!/Cesta/.test(await side())||await q(()=>!!document.querySelector('[data-ucivo-home]'))) fail('návrat na cestu');
 await go('');
 if(!/Cesta/.test(await side())||await q(()=>!!document.querySelector('[data-ucivo-home]'))) fail('po reloadu se režim zapnul');
 // němčina: přepínač je v Profilu taky a přepne na angličtinu s Učivem
 await q(()=>{localStorage.setItem('srma_course','de');localStorage.removeItem('srma_mode')});
 await p.evaluateOnNewDocument(()=>{try{if(!sessionStorage.getItem('deDone')){sessionStorage.setItem('deDone','1');localStorage.setItem('srma_course','de')}}catch(e){}});
 await go('');
 if(await q(()=>ACTIVE_COURSE)!=='de') fail('nepřepnuto na de');
 await q(()=>[...document.querySelectorAll('aside button')].find(x=>/Profil/.test(x.textContent))?.click()); await sleep(500);
 if(!await vis('[data-ucivo-switch="ucivo"]')) fail('v němčině chybí přepínač');
 await p.waitForNavigation({waitUntil:'networkidle0',timeout:8000}).catch(()=>{}); await sleep(1500);
 R.deTo=await q(()=>ACTIVE_COURSE+'/'+localStorage.getItem('srma_mode'));
 if(R.deTo!=='en/ucivo') fail('z němčiny na Učivo');
 if(!await q(()=>!!document.querySelector('[data-ucivo-home] [data-ucivo-topic]'))) fail('po přepnutí z němčiny chybí mřížka');
 console.log('UCIVOHOME',JSON.stringify(R));
};
