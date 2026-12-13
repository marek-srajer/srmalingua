// Host s kódem dětské třídy a jedno okénko na kódy (spouštět s LOGGEDOUT=1)
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const fail=m=>{throw new Error('KIDGUEST FAIL '+m)};
 const posts=[],gets=[];
 const classes={K7MPQ2:{topicId:'zviratka',className:'3.A'},'123457':{topicId:null,className:'4.B'}};
 global.apiHook=async(u,r)=>{
  if(r.method()==='POST') posts.push(u.pathname+u.search);
  else gets.push(u.pathname+u.search);
  const code=u.searchParams.get('code');
  if(u.pathname.includes('classes.php')&&u.search.includes('kid_guest')){const c=classes[code];return c?{ok:true,course:'en',topicId:c.topicId}:{status:404,body:{ok:false,error:'Třída s tímto kódem neexistuje.'}};}
  if(u.pathname.includes('quiz.php')&&u.search.includes('action=join')){
   if(code==='482913') return {ok:true,game:{title:'Kvíz',course:'de',level:'A1',count:2,mode:'self',status:'open',teacher:'U',closesAt:''}};
   return {status:404,body:{ok:false,error:'Kvíz s tímto kódem neexistuje nebo už skončil.'}};}
  return null;};
 const q=(f,...a)=>p.evaluate(f,...a);
 const enter=async(code)=>{await p.reload({waitUntil:'networkidle0'});await sleep(1200);
  await q(()=>document.getElementById('quiz-code').scrollIntoView());
  await p.click('#quiz-code',{clickCount:3});await p.type('#quiz-code',code);await sleep(100);
  await q(()=>document.getElementById('quiz-code').form.requestSubmit());await sleep(900);};
 // 1) kód třídy -> dětský režim bez účtu
 await enter('k7mpq2');
 if(!await q(()=>!!document.querySelector('[data-kid-home]'))) fail('chybí dětský režim');
 const h=await q(()=>({open:[...document.querySelectorAll('[data-kid-topic]')].filter(x=>x.dataset.locked!=='1').length,badge:(document.querySelector('[data-kid-task-topic="1"]')||{getAttribute(){return ''}}).getAttribute('data-kid-topic'),badgeTxt:(document.querySelector('[data-kid-task-topic="1"]')||{innerText:''}).innerText,txt:document.body.innerText}));
 if(h.open!==22) fail('témat otevřených '+h.open);
 if(h.badge!=='zviratka'||!h.badgeTxt.includes('Úkol od učitele')) fail('zadané téma: '+JSON.stringify(h.badge)+JSON.stringify(h.badgeTxt));
 if(/Rodič|Odhlásit/.test(h.txt)||!/Konec/.test(h.txt)) fail('tlačítka hosta: '+h.txt.slice(0,300));
 if(!/Ahoj!/.test(h.txt)) fail('pozdrav');
 if(h.txt.includes('Mám kód')||await q(()=>!!document.querySelector('[data-kid-join]'))) fail('karta kódu u hosta');
 // dokončení lekce
 await q(()=>document.querySelector('[data-kid-play]').click()); await sleep(300);
 for(let i=0;i<6;i++){
  const kind=await q(()=>document.querySelector('[data-kid-task]').dataset.kind);
  if(kind==='match'){const n=await q(()=>document.querySelectorAll('[data-kid-task] [data-pic-pair]').length);
   for(let k=0;k<n;k++){await q(k=>document.querySelector(`[data-kid-task] [data-pic-pair="${k}"]`).click(),k);await sleep(60);await q(k=>document.querySelector(`[data-kid-task] [data-word-pair="${k}"]`).click(),k);await sleep(60);}
  } else await q(()=>document.querySelector('[data-kid-task] [data-correct]').click());
  await sleep(150); await q(()=>document.querySelector('[data-kid-next]').click()); await sleep(150);
 }
 if(!await q(()=>!!document.querySelector('[data-kid-reward]'))) fail('chybí odměna');
 await sleep(2500);
 if(posts.some(x=>x.includes('progress.php'))) fail('host uložil postup: '+posts.join());
 await q(()=>document.querySelector('[data-kid-home-btn]').click()); await sleep(300);
 if(await q(()=>document.querySelector('[data-kid-stars]').textContent.trim())==='0') fail('hvězdy jen v paměti chybí');
 // Konec -> přihlášení
 await q(()=>document.querySelector('[data-kid-guest-end]').click()); await sleep(600);
 if(!await q(()=>!!document.getElementById('quiz-code'))) fail('Konec nevrací na přihlášení');
 // 2) kvíz jako dnes
 await enter('482913');
 if(!await q(()=>/Kvíz/.test(document.body.innerText)&&!document.querySelector('[data-kid-home]'))) fail('kvíz se neotevřel');
 if(!gets.some(x=>x.includes('quiz.php')&&x.includes('482913'))) fail('chybí volání quiz.php');
 // 3) čistě číselný kód třídy: kvíz 404 -> kid_guest
 await enter('123457');
 if(!await q(()=>!!document.querySelector('[data-kid-home]'))) fail('číselný kód třídy');
 if(await q(()=>!!document.querySelector('[data-kid-task-topic]'))) fail('téma nemá být zadané');
 // 4) neplatný kód -> chyba v okénku
 await enter('999999');
 let e=await q(()=>(document.querySelector('[data-quiz-code-error]')||{}).textContent);
 if(!e||!e.includes('neexistuje')||await q(()=>!!document.querySelector('[data-kid-home]'))) fail('chyba číselného kódu: '+e);
 await enter('ZZZZZZ');
 e=await q(()=>(document.querySelector('[data-quiz-code-error]')||{}).textContent);
 if(!e||!e.includes('neexistuje')) fail('chyba kódu s písmeny: '+e);
 global.apiHook=null;
 console.log('KIDGUEST OK');
};
