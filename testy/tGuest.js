module.exports=async(p)=>{
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const txt=()=>p.evaluate(()=>document.body.innerText);
 // host s hotovými l1–l5 (uživatel z run3.js s rolí Host); bez přihlášení by byla jen úvodní stránka
 const base=require('./run3.js.user.json');
 global.apiHook=async(u)=>u.pathname.includes('auth.php')&&u.search.includes('action=me')?{ok:true,user:{...base,role:'Host',tourDone:true,tourV:Number(process.env.TOURV||0)}}:null;
 await p.reload({waitUntil:'networkidle0'}); await new Promise(r=>setTimeout(r,1200));
 const R={};
 R.nodes=await p.evaluate(()=>[...document.querySelectorAll('button.sl-node')].map(b=>!b.disabled).length);
 const sec=await p.evaluate(()=>LESSONS_DATA.map(l=>l.sectionId));
 const firstA2=sec.findIndex(s=>s!=='sec-1');
 R.visit=await p.evaluate(()=>performance.getEntriesByType('resource').some(e=>e.name.includes('visit.php')));
 console.log('nodes',R.nodes,'firstA2 idx',firstA2,'visit sent', R.visit);
 // try A2 lesson
 await p.evaluate((n)=>{const el=[...document.querySelectorAll('button.sl-node')][n]; el&&el.click();}, firstA2); await sleep(500);
 await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.includes('Rozumím, začít'));b&&b.click()}); await sleep(500);
 let t=await txt(); R.gate=t.match(/[^\n]*A2[^\n]*: jen s účtem/)?.[0]||''; console.log('A2 gate:', R.gate);
 await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()==='Teď ne');b&&b.click()}); await sleep(300);
 await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.includes('Trezor'));b&&b.click()}); await sleep(800);
 t=await txt(); R.banner=t.match(/[^\n]*Jako host vidíš[^\n]*/)?.[0]||''; console.log('trezor banner:', R.banner);
 if(!R.nodes||!R.visit||firstA2<1||!R.gate||!/jen slovíčka A1/.test(R.banner)) throw new Error('GUEST FAIL '+JSON.stringify(R));
};
