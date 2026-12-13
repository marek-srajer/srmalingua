// Kvízy pro malé: obrázkové odpovědi na tabletu (LOGGEDOUT=1) a na tabuli (ROLE=Učitel)
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const ok=(c,m)=>{if(!c)throw new Error('FAIL '+m);console.log('ok',m)};
 const click=async(t)=>p.evaluate((t)=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.includes(t)&&!x.disabled);if(b){b.click();return true}return false},t);
 const txt=()=>p.evaluate(()=>document.body.innerText);
 // speakGerman na počítači bez vybraného hlasu mlčí → podstrčíme anglický hlas (speak zachytává run3 do __muted)
 const voices=()=>{const v=[{name:'Flo',lang:'en-GB',voiceURI:'Flo',localService:true,default:false}];window.speechSynthesis.getVoices=()=>v;window.SpeechSynthesisUtterance=function(t){this.text=t};
  // slovíčka se teď hrají z nahrávek (audio/deti/en/<slovo>.m4a) → zapsat přehrané slovo stejně jako promluvu
  HTMLMediaElement.prototype.play=function(){const m=/audio\/deti\/en\/([a-z-]+)\.m4a$/.exec(this.src);if(m){window.__muted=window.__muted||[];window.__muted.push(m[1]);}return Promise.resolve();};};// falešný hlas není SpeechSynthesisVoice → i falešná promluva
 await p.evaluateOnNewDocument(voices); await p.evaluate(voices);
 const PICS=['dog','cat','cow'];
 let LIVE=false,QS=[{k:'pic',p:'dog',o:PICS,t:30},{k:'pic',p:'dog',o:PICS,t:30}], posts=[];
 global.apiHook=async(u,r)=>{ if(!u.pathname.includes('quiz.php'))return null; const a=u.searchParams.get('action');
  if(r.method()==='POST')posts.push(a+' '+r.postData());
  if(a==='join')return {body:{ok:true,game:{title:'Zvířátka',course:QS[0].k?'en-deti':'de',level:'A1',count:QS.length,mode:LIVE?'live':'self',status:'open',teacher:'Paní Nováková'}}};
  if(a==='enter')return {ok:true,token:'tok',nick:'Ema'};
  if(a==='play'&&LIVE)return {body:{ok:true,mode:'live',status:'running',phase:'question',q:0,leftMs:20000,title:'Zvířátka',course:'en-deti',level:'A1',count:2,me:{nick:'Ema',score:0,correct:0,answered:0,finished:false},question:QS[0]}};
  if(a==='play')return {body:{ok:true,mode:'self',status:'open',title:'Zvířátka',course:QS[0].k?'en-deti':'de',level:'A1',count:QS.length,me:{nick:'Ema',score:0,correct:0,answered:0,finished:false},questions:QS,answers:{}}};
  if(a==='answer')return {ok:true,correct:0,points:900};
  if(a==='mine')return {body:{ok:true,quizzes:[],games:[{id:7,quizId:1,code:'123456',mode:'live',status:'running',title:'Zvířátka',course:'en-deti',createdAt:'2026-11-25 08:00:00',closesAt:'2026-12-02 08:00:00',players:2}]}};
  if(a==='host')return {body:{ok:true,game:{id:7,code:'123456',mode:'live',status:'running',title:'Zvířátka',course:'en-deti',level:'A1',closesAt:'2026-12-02 08:00:00',questions:[{k:'pic',p:'dog',o:PICS,c:0,t:30}],curQ:0},players:[{rank:1,id:1,nick:'Ema',score:0,correct:0,answered:0,online:true,finished:false}],stats:{},phase:'question',leftMs:20000}};
  return {ok:true}; };
 const wait=async(f)=>{for(let i=0;i<30;i++){if(await p.evaluate(f))return true;await sleep(200)}return false};
 if(process.env.ROLE==='Učitel'){
  await p.reload({waitUntil:'networkidle0'}); await sleep(1200);
  await click('Učitelský profil'); await sleep(800);
  ok(await click('Otevřít tabuli'),'tabule otevřena'); await sleep(1500);
  const n=await p.evaluate(()=>[...document.querySelectorAll('.grid > div')].filter(d=>d.querySelector('svg')).length);
  ok(n===3,'hostPics: 3 obrázky na tabuli ('+n+')');
  ok((await txt()).includes('dog'),'tabule ukazuje slovo');
  ok(await p.evaluate(()=>window.__muted.includes('dog')),'tabule slovo přečetla');
 } else {
  await p.goto('http://test.local/?kviz=123456',{waitUntil:'networkidle0'}); await sleep(1000);
  await p.type('#quiz-nick','Ema'); await click('Hrát jako host');
  ok(await wait(()=>document.body.innerText.includes('dog')),'wordShown');
  const b=await p.evaluate(()=>{const bs=[...document.querySelectorAll('.fixed .grid button')];return {n:bs.length,svg:bs.every(x=>x.querySelector('svg')),txt:bs.map(x=>x.textContent).join(''),ids:bs.map(x=>x.getAttribute('aria-label'))}});
  ok(b.n===3&&b.svg&&!/dog|cat|cow/.test(b.txt)&&b.ids.join()==='dog,cat,cow','picsShown '+JSON.stringify(b));
  ok(await p.evaluate(()=>window.__muted.includes('dog')),'slovo se přečte samo');
  await p.evaluate(()=>{window.__muted=[]});
  await p.click('[aria-label="Přečíst slovo"]'); await sleep(300);
  ok(await p.evaluate(()=>window.__muted.includes('dog')),'speakBtn přečte dog');
  await p.click('[aria-label="cat"]'); await sleep(600);
  ok(posts.some(x=>x.startsWith('answer')&&/"choice":1/.test(x)),'answerSent');
  await p.evaluate(()=>{window.__muted=[]});
  ok(await wait(()=>[...document.querySelectorAll('button')].some(b=>b.textContent==='Další')),'tlačítko Další'); await click('Další');
  ok(await wait(()=>document.body.innerText.includes('2/2')),'druhá otázka'); await sleep(500);
  ok(await p.evaluate(()=>window.__muted.includes('dog')),'stejné slovo ve druhé otázce se přečte znovu');
  // živá hra: tablet sám nečte, tlačítko 🔊 ano
  LIVE=true; posts=[];
  await p.goto('http://test.local/?kviz=123456',{waitUntil:'networkidle0'}); await sleep(1000);
  await p.evaluate(()=>{window.__muted=[]});
  await p.type('#quiz-nick','Ema'); await click('Hrát jako host');
  ok(await wait(()=>document.body.innerText.includes('dog')),'live wordShown'); await sleep(600);
  ok(await p.evaluate(()=>!window.__muted.includes('dog')),'živá hra: tablet slovo sám nečte');
  await p.click('[aria-label="Přečíst slovo"]'); await sleep(300);
  ok(await p.evaluate(()=>window.__muted.includes('dog')),'živá hra: 🔊 čte');
  LIVE=false;
  // textQuizSame: kvíz bez k
  QS=[{p:'Jak se řekne pes?',o:['der Hund','die Katze'],t:20,s:'Hund'}]; posts=[];
  await p.goto('http://test.local/?kviz=123456',{waitUntil:'networkidle0'}); await sleep(1000);
  await p.type('#quiz-nick','Ema'); await click('Hrát jako host');
  ok(await wait(()=>document.body.innerText.includes('Jak se řekne pes')),'text otázka');
  const t=await p.evaluate(()=>{const bs=[...document.querySelectorAll('.fixed .grid button')];return {n:bs.length,svg:bs.some(x=>x.querySelector('svg')),txt:bs.map(x=>x.textContent).join('|')}});
  ok(t.n===2&&!t.svg&&t.txt.includes('der Hund')&&!(await p.$('[aria-label="Přečíst slovo"]')),'textQuizSame '+JSON.stringify(t));
 }
 global.apiHook=null;};
