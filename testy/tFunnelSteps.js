// Anonymní kroky ukázky a registrace (stats.php funnel): demo_try/demo_ok/reg_open jen jednou za stránku; host má pozdrav bez jména (LOGGEDOUT=1)
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};const chk=(n,c)=>{R[n]=!!c;};
 const ev=[];global.apiHook=async(u,r)=>{if(u.pathname.includes('stats.php')&&r.method()==='POST'){try{const b=JSON.parse(r.postData());if(b.funnel)ev.push(b.funnel)}catch(e){}}return null;};
 await p.reload({waitUntil:'networkidle0'});await sleep(1200);
 const q=(f,...a)=>p.evaluate(f,...a);
 await q(()=>window.speechSynthesis&&(window.speechSynthesis.speak=()=>{}));
 // ukázka: dvě klepnutí na kartičky → demo_try jen jednou
 const tiles=()=>q(()=>[...document.querySelectorAll('[data-demo] .flex.flex-wrap.gap-2.mb-4 button')].map(b=>b.textContent));
 await q(()=>document.querySelectorAll('[data-demo] .flex.flex-wrap.gap-2.mb-4 button')[0].click());await sleep(150);
 await q(()=>document.querySelectorAll('[data-demo] .flex.flex-wrap.gap-2.mb-4 button')[0].click());await sleep(300);
 chk('demoTryOnce',ev.filter(e=>e==='demo_try').length===1);
 // správné složení přes data ukázky
 await q(()=>{document.querySelectorAll('[data-demo] .min-h-\\[60px\\] button').forEach(b=>b.click())});await sleep(200);
 const correct=await q(()=>DEMO_SENTENCES[ACTIVE_COURSE in DEMO_SENTENCES?ACTIVE_COURSE:'de'].correct);
 for(const w of correct){await q(w=>{const b=[...document.querySelectorAll('[data-demo] .flex.flex-wrap.gap-2.mb-4 button')].find(x=>x.textContent===w);b&&b.click()},w);await sleep(80);}
 await q(()=>[...document.querySelectorAll('[data-demo] button')].find(b=>/Zkontrolovat/.test(b.textContent)).click());await sleep(400);
 chk('demoOk',ev.includes('demo_ok')&&/Správně/.test(await q(()=>document.querySelector('[data-demo]').innerText)));
 // registrace: otevřít dvakrát → reg_open jednou
 const openReg=()=>q(()=>[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Registrace').click());
 await openReg();await sleep(200);await q(()=>[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Přihlášení').click());await sleep(200);await openReg();await sleep(400);
 chk('regOpenOnce',ev.filter(e=>e==='reg_open').length===1);
 // host: pozdrav bez „Host (Student)“ (tlačítko hosta je na záložce Přihlášení)
 await q(()=>[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Přihlášení').click());await sleep(300);
 await q(()=>[...document.querySelectorAll('button')].find(b=>/Pokračovat jako host/.test(b.textContent)&&b.offsetParent).click());await sleep(600);
 // výběr jazyka (nový návštěvník): vybrat aktivní kurz
 await q(()=>{const d=[...document.querySelectorAll('[role=dialog]')].pop();const b=d&&[...d.querySelectorAll('button')].find(x=>x.textContent.includes(COURSES[ACTIVE_COURSE].name));b&&b.click();});await sleep(2000);
 const t=await q(()=>document.body.innerText);
 chk('guestGreeting',/Ahoj! 👋/.test(t)&&!/Ahoj, Host/.test(t));
 global.apiHook=null;
 console.log('FUNNEL',JSON.stringify(R),JSON.stringify(ev));
 const bad=Object.keys(R).filter(x=>!R[x]); if(bad.length) throw new Error('FUNNEL FAIL '+bad.join(','));
};
