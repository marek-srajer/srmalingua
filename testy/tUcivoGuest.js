// Učivo ze školy bez účtu (spouštět s LOGGEDOUT=1): karta na úvodní stránce → host v režimu (přepne na jazyk s tématy),
// lekce 1 jde, lekce 2 → výzva k registraci, nic se neukládá, funnel ucivo-…
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};
 const fail=m=>{throw new Error('UCIVOGUEST FAIL '+m+' '+JSON.stringify(R))};
 const posts=[],funnel=[];
 global.apiHook=async(u,r)=>{
  if(r.method()==='POST'){posts.push(u.pathname);if(u.pathname.includes('stats.php')){try{funnel.push(JSON.parse(r.postData()).funnel)}catch(e){}}}
  return null;};
 const q=(f,...a)=>p.evaluate(f,...a);
 const click=re=>q(s=>{const re=new RegExp(s);const b=[...document.querySelectorAll('button')].find(x=>re.test(x.textContent.trim()));if(b){b.click();return true}return false},re);
 const tap=async words=>{for(const w of words){await q(w=>{const b=[...document.querySelectorAll('.min-h-\\[104px\\] button')].find(x=>x.textContent.trim()===w);b&&b.click();},w);await sleep(60);}};
 // začínáme v němčině (bez témat) a bez režimu
 await q(()=>{try{localStorage.setItem('srma_course','de');localStorage.removeItem('srma_mode')}catch(e){}});
 await p.goto('http://test.local/',{waitUntil:'networkidle0'}); await sleep(1500);
 // odkaz z e-mailu: ?ucivo=<téma> v jazyce bez témat přepne jazyk a rovnou otevře téma jako host
 await p.goto('http://test.local/?ucivo=past-simple',{waitUntil:'networkidle0'}); await sleep(2500);
 R.linkCourse=await q(()=>ACTIVE_COURSE+'|'+location.search);
 if(!/^en\|/.test(R.linkCourse)||/ucivo|host/.test(R.linkCourse)) fail('?ucivo=<téma>: jazyk/adresa');
 R.linkTopic=await q(()=>document.querySelector('[data-ucivo-topic-view]')?.getAttribute('data-ucivo-topic-view'));
 if(R.linkTopic!=='past-simple') fail('?ucivo=<téma> neotevřel téma');
 if(!/Jak se tvoří/.test(await q(()=>document.body.innerText))) fail('?ucivo=<téma>: vysvětlení');
 // ?ucivo bez tématu → mřížka hosta
 await p.goto('http://test.local/?ucivo',{waitUntil:'networkidle0'}); await sleep(2000);
 if(!(await q(()=>document.querySelectorAll('[data-ucivo-home] [data-ucivo-topic]').length)>0)) fail('?ucivo: mřížka hosta');
 await q(()=>{try{localStorage.setItem('srma_course','de');localStorage.removeItem('srma_mode')}catch(e){}});
 await p.goto('http://test.local/',{waitUntil:'networkidle0'}); await sleep(1500);
 R.card=await q(()=>document.querySelector('[data-ucivo-landing]')?.innerText.replace(/\s+/g,' '));
 if(!R.card||!R.card.includes('Procvič si učivo ze školy')||!R.card.includes('bez registrace')) fail('karta na úvodní stránce');
 await Promise.all([p.waitForNavigation({waitUntil:'networkidle0'}),q(()=>document.querySelector('[data-ucivo-landing]').click())]); await sleep(1500);
 R.course=await q(()=>ACTIVE_COURSE);
 if(R.course!=='en') fail('nepřepnul na jazyk s tématy');
 R.tiles=await q(()=>document.querySelectorAll('[data-ucivo-home] [data-ucivo-topic]').length);
 if(!(R.tiles>0)) fail('host nevidí mřížku');
 // téma: vysvětlení a lekce 1
 await q(()=>document.querySelector('[data-ucivo-topic="past-simple"]').click()); await sleep(500);
 if(!/Jak se tvoří/.test(await q(()=>document.body.innerText))) fail('vysvětlení');
 await q(()=>{window.speechSynthesis.speak=()=>{}});
 await q(()=>document.querySelector('[data-ucivo-lesson="1"]').click()); await sleep(800);
 R.started=await q(()=>/Věta 1\//.test(document.body.innerText));
 if(!R.started) fail('lekce 1 se nespustila');
 for(let k=0;k<20;k++){
  const words=await q(()=>{const m=document.body.innerText.match(/Věta (\d+)\/(\d+)/);return m?buildSchoolLesson('ucivo-en-past-simple-1').exercises[Number(m[1])-1].correctGerman:null;});
  if(!words) break;
  await tap(words); await click('^Zkontrolovat$'); await sleep(400); await click('^Pokračovat$'); await sleep(500);
 }
 await sleep(2500);
 R.saveOffer=await q(()=>!!document.querySelector('[aria-label="Ulož si postup"]'));
 if(!R.saveOffer) fail('po lekci 1 chybí výzva k registraci');
 await click('^Později$'); await sleep(300);
 // lekce 2 → výzva k registraci, lekce se nespustí
 if(!await q(()=>!!document.querySelector('[data-ucivo-lesson="2"]'))) fail('téma po lekci');
 await q(()=>document.querySelector('[data-ucivo-lesson="2"]').click()); await sleep(500);
 R.gate=await q(()=>document.querySelector('[aria-label="Jen pro registrované"]')?.innerText.replace(/\s+/g,' '));
 if(!R.gate||!/Založit účet/.test(R.gate)) fail('lekce 2 bez výzvy');
 if(await q(()=>/Věta 1\//.test(document.body.innerText))) fail('lekce 2 se spustila');
 await click('^Teď ne$'); await sleep(300);
 await q(()=>document.querySelector('[data-ucivo-lesson="test"]').click()); await sleep(500);
 if(!await q(()=>!!document.querySelector('[aria-label="Jen pro registrované"]'))) fail('test bez výzvy');
 R.progressPosts=posts.filter(x=>x.includes('progress.php')).length;
 if(R.progressPosts) fail('host ukládal postup');
 R.funnel=funnel;
 if(!funnel.includes('ucivo-guest')||!funnel.includes('ucivo-done')) fail('funnel ucivo-');
 console.log('UCIVOGUEST',JSON.stringify(R));
};
