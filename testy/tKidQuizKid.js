// Kvízy pro malé: dítě v dětském režimu zadá kód kvízu, hraje bez přezdívky a dostane hvězdičky jednou za hru (ROLE=Dítě TOURDONE=1 TOURV=4)
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const ok=(c,m)=>{if(!c)throw new Error('FAIL '+m);console.log('ok',m)};
 const q=(f,...a)=>p.evaluate(f,...a);
 const click=t=>q((t)=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.includes(t)&&!x.disabled);if(b){b.click();return true}return false},t);
 // pravidlo hvězdiček
 const r=await q(()=>[kidQuizStars(8,8),kidQuizStars(4,8),kidQuizStars(3,8),kidQuizStars(0,8),kidQuizStars(10,10)]);
 ok(r.join()==='3,2,1,0,3','starsRule '+r);
 const PICS=['dog','cat','cow'];
 const QS=Array.from({length:8},()=>({k:'pic',p:'dog',o:PICS,t:30}));
 const posts=[];let hasQuiz=false,qDone=false,overviews=0,gameId=77,fin=false,answered=0;
 global.apiHook=async(u,r)=>{const a=u.searchParams.get('action');
  if(r.method()==='POST')posts.push({p:u.pathname,a,b:(()=>{try{return JSON.parse(r.postData())}catch(e){return {}}})()});
  if(u.pathname.includes('classes.php')&&a==='overview'){overviews++;return {ok:true,member:{id:1,name:'3.A',course:'en-deti',students:1,task:null,topic:'zviratka',quiz:hasQuiz?{code:'482913',title:'Zvířátka',open:true,done:qDone}:null}};}
  if(!u.pathname.includes('quiz.php'))return null;
  const code=u.searchParams.get('code')||'';
  if(a==='join')return {body:{ok:true,game:{title:'Zvířátka',course:'en-deti',level:'A1',count:8,mode:'self',status:'open',teacher:'Paní N.'}}};
  if(a==='enter'){if(posts[posts.length-1].b.code==='111111')return {status:403,body:{ok:false,error:'Neplatný vstup do hry.'}};return {ok:true,token:'tok',nick:'Ema'};}
  if(a==='play')return {body:{ok:true,gameId,mode:'self',status:'open',title:'Zvířátka',course:'en-deti',level:'A1',count:8,me:{nick:'Ema',score:0,correct:fin?6:0,answered,finished:fin},questions:QS,answers:{}}};
  if(a==='answer'){answered++;return {ok:true,correct:0,points:900};}
  if(a==='finish'){fin=true;return {ok:true};}
  return {ok:true};};
 const wait=async(f)=>{for(let i=0;i<30;i++){if(await q(f))return true;await sleep(200)}return false};
 const reloadHome=async()=>{await p.reload({waitUntil:'networkidle0'});await sleep(1200);};
 const typeCode=async c=>{await p.click('[data-kid-join-code]',{clickCount:3});await p.type('[data-kid-join-code]',c);await click('Přidat se');};
 const play=async()=>{
  ok(await wait(()=>!!document.querySelector('.fixed .grid button')),'hra se otevřela');
  ok(!await q(()=>!!document.getElementById('quiz-nick')),'bez pole pro přezdívku');
  for(let i=0;i<8;i++){
   ok(await wait(()=>!!document.querySelector('.fixed .grid button')&&!document.querySelector('.fixed .grid button').disabled),'otázka '+i);
   await q(()=>document.querySelector('.fixed .grid button').click());await sleep(300);
   await click(i===7?'Výsledky':'Další');await sleep(200);}
  ok(await wait(()=>!!document.querySelector('[data-kid-quiz-end]')),'konec hry');};
 // 1) bez zadaného kvízu karta „Kvíz od učitele“ není
 await reloadHome();
 ok(!await q(()=>!!document.querySelector('[data-kid-quiz-card]')),'bez kvízu žádná karta');
 // 2) zadání kódu
 await typeCode('482913');
 await play();
 let e=await q(()=>document.querySelector('[data-kid-quiz-end]').dataset.stars);
 ok(e==='2','2 hvězdy po 6 z 8 ('+e+')');
 await sleep(2500);
 let sv=posts.filter(x=>x.p.includes('progress.php')).pop();
 let k=sv&&sv.b.user&&sv.b.user.kids;
 ok(k&&k.stars===2&&k.quizzes.join()==='77','uloženo kids.stars=2 a quizzes '+JSON.stringify(k));
 ok(!posts.some(x=>x.a==='enter'&&x.b.nick),'enter bez přezdívky');
 await click('Zpátky domů');await sleep(300);
 // 3) druhé dohrání téže hry
 fin=false;answered=0;
 await typeCode('482913');await play();
 e=await q(()=>document.querySelector('[data-kid-quiz-end]').dataset.stars);
 ok(e==='2','podruhé výsledek 2 hvězdy ('+e+')');
 const rep=await q(()=>document.querySelector('[data-kid-quiz-end]').innerText);
 ok(rep.includes('Tenhle kvíz už máš splněný.')&&!rep.includes('Tentokrát bez hvězdičky'),'text o splněném kvízu');
 await click('Zpátky domů');await sleep(300);
 ok(await q(()=>document.querySelector('[data-kid-stars]').textContent.trim())==='2','hvězdy zůstaly 2');
 // 4) kvíz dospělých
 await typeCode('111111');
 ok(await wait(()=>document.body.innerText.includes('Tenhle kvíz je pro dospělé.')),'hláška pro dospělé');
 await click('Zavřít');await sleep(200);
 ok(await q(()=>document.querySelector('[data-kid-stars]').textContent.trim())==='2','hvězdy po opakování stále 2');
 // 5) karta Kvíz od učitele
 hasQuiz=true;fin=false;answered=0;gameId=78;
 await reloadHome();
 ok(await q(()=>document.querySelector('[data-kid-quiz-card]').innerText.includes('Kvíz od učitele')),'karta Kvíz od učitele');
 await q(()=>document.querySelector('[data-kid-quiz-play]').click());
 await play();
 const ov=overviews;
 await click('Zpátky domů');await sleep(500);
 ok(overviews>ov,'po zavření kvízu se overview načte znovu');
 // 5b) splněný kvíz: karta bez tlačítka Hrát
 qDone=true;await reloadHome();
 ok(await q(()=>!!document.querySelector('[data-kid-quiz-card]')&&!document.querySelector('[data-kid-quiz-play]')&&document.querySelector('[data-kid-quiz-card]').innerText.includes('Splněno ✓')),'splněná karta bez Hrát');
 // 5c) odkaz ?kviz=KÓD otevře kvíz hned
 fin=false;answered=0;gameId=79;qDone=false;
 await p.goto('http://test.local/?kviz=482913',{waitUntil:'networkidle0'});await sleep(1200);
 ok(await wait(()=>!!document.querySelector('.fixed .grid button')),'odkaz ?kviz= otevře hru dítěti');
 // 6) ořez na 30
 await q(()=>{});
 const cut=await q(()=>sanitizeKids({course:'en',topics:{},stickers:[],stars:1,quizzes:Array.from({length:40},(_,i)=>i+1).concat([0,-3,1.5,'x'])}).quizzes);
 ok(cut.length===30&&cut[0]===11&&cut[29]===40,'quizzes ořez '+cut.length);
 global.apiHook=null;};
