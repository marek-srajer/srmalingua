// Učivo ze školy jako úkol třídy: učitel vybere téma (ucivo-<téma>), žák vidí 📌 v režimu, ve Třídě i na Cestě, klik otevře téma
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};
 const fail=m=>{throw new Error('UCIVOTASK FAIL '+m+' '+JSON.stringify(R))};
 const base=require('./run3.js.user.json');
 let me={},member=null;const posts=[];
 const cls={id:7,name:'7.B',course:'en',code:'ABC123',students:1,task:null,quiz:null};
 global.apiHook=async(u,r)=>{
  if(u.pathname.includes('auth.php')&&u.search.includes('me')) return {ok:true,user:{...base,tourDone:true,tourV:9,...me}};
  if(u.pathname.includes('classes.php')){
   if(r.method()==='POST'){posts.push(u.search+' '+r.postData());const b=JSON.parse(r.postData());cls.task={lessonId:b.lessonId,title:b.title,due:null};return {ok:true};}
   if(u.search.includes('overview')) return {ok:true,owned:me.role==='Učitel'?[cls]:[],member};
   if(u.search.includes('students')) return {ok:true,class:cls,students:[{id:2,name:'Žák',xp:0,streak:0,last:'',lessons:0,taskDone:true}]};
  }
  if(r.method()==='POST') return {ok:true};
  return null;};
 await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('srma_course','en')}catch(e){}});
 const q=(f,...a)=>p.evaluate(f,...a);
 const go=async(path)=>{await p.goto('http://test.local/'+path,{waitUntil:'networkidle0'});await sleep(1500);};
 const vis=sel=>q(s=>{const b=[...document.querySelectorAll(s)].find(x=>x.offsetParent);if(b){b.click();return true}return false},sel);
 const btn=t=>q(t=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()===t&&x.offsetParent);if(b){b.click();return true}return false},t);
 // Učitel: výběr tématu u třídy en
 me={role:'Učitel'};
 await go('?ucivo');
 R.topicTitle=await q(()=>(SCHOOL_TOPICS.find(t=>t.id==='past-simple')||{}).title);
 if(!R.topicTitle) fail('chybí téma past-simple');
 if(!await vis('[data-ucivo-nav="trida"]')) fail('nav třída'); await sleep(800);
 if(!await btn('Žáci a úkol')) fail('otevřít třídu'); await sleep(800);
 R.option=await q(()=>{const o=document.querySelector('select[aria-label="Lekce úkolu"] option[value="ucivo-past-simple"]');return o?o.parentElement.getAttribute('label')+'|'+o.textContent:''});
 if(!/Učivo ze školy/.test(R.option)) fail('téma v nabídce');
 await p.select('select[aria-label="Lekce úkolu"]','ucivo-past-simple');
 if(!await btn('Uložit úkol')) fail('uložit'); await sleep(800);
 const post=posts.find(x=>x.includes('action=assign'))||'';
 R.post=post.includes('"lessonId":"ucivo-past-simple"')&&post.includes('"title":"'+R.topicTitle+'"');
 if(!R.post) fail('POST assign '+post);
 R.saveMsg=await q(()=>document.body.innerText.includes('Úkol uložen. Žáci ho uvidí ve své třídě a v Učivu ze školy.'));
 if(!R.saveMsg) fail('text po uložení');
 R.teacherDone=await q(()=>/✅/.test(document.querySelector('table')?.innerText||''));
 if(!R.teacherDone) fail('učitel nevidí splněno');
 // Žák: 📌 v domově režimu
 me={role:'Uživatel',ucivo:{}};member={...cls,teacher:'Učitel',task:{lessonId:'ucivo-past-simple',title:R.topicTitle,due:null}};
 await go('?ucivo');
 const card=()=>q(()=>{const c=[...document.querySelectorAll('[data-ucivo-task]')].find(x=>x.offsetParent);return c?c.innerText:''});
 R.homeCard=await card();
 if(!/📌/.test(R.homeCard)||!R.homeCard.includes(R.topicTitle)) fail('📌 v domově');
 if(!await btn('Otevřít téma')) fail('tlačítko'); await sleep(600);
 if(await q(()=>document.querySelector('[data-ucivo-topic-view]')?.getAttribute('data-ucivo-topic-view'))!=='past-simple') fail('klik neotevřel téma');
 if(await card()) fail('karta nad otevřeným tématem');
 // ve Třídě
 if(!await vis('[data-ucivo-nav="trida"]')) fail('nav třída žák'); await sleep(800);
 if(!/📌/.test(await card())) fail('📌 ve Třídě');
 R.trida=await q(()=>({cards:[...document.querySelectorAll('[data-ucivo-task]')].filter(x=>x.offsetParent).length,old:document.body.innerText.includes('📚 Úkol')}));
 if(R.trida.cards!==1||R.trida.old) fail('Třída: jedna 📌 karta, bez řádku 📚 Úkol');
 // celý kurz: karta na Cestě zapne režim a otevře téma
 await q(()=>localStorage.removeItem('srma_mode'));
 await go('');
 if(await q(()=>!!document.querySelector('[data-ucivo-home]'))) fail('režim měl být vypnutý');
 if(!/📌/.test(await card())) fail('📌 na Cestě');
 // Komunita → Třída (bez režimu): 📌 karta, bez řádku 📚 Úkol
 if(!await btn('Komunita')&&!await q(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.includes('Komunita')&&x.offsetParent);if(b){b.click();return true}return false})) fail('Komunita'); await sleep(600);
 if(!await q(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.includes('🏫 Třída')&&x.offsetParent);if(b){b.click();return true}return false})) fail('záložka Třída'); await sleep(800);
 R.komunita=await q(()=>({cards:[...document.querySelectorAll('[data-ucivo-task]')].filter(x=>x.offsetParent).length,old:document.body.innerText.includes('📚 Úkol')}));
 if(R.komunita.cards<1||R.komunita.old) fail('Komunita: 📌 karta, bez řádku 📚 Úkol');
 await go('');
 if(!await btn('Otevřít téma')) fail('tlačítko na Cestě'); await sleep(600);
 R.modeOn=await q(()=>localStorage.getItem('srma_mode'));
 if(R.modeOn!=='ucivo'||await q(()=>document.querySelector('[data-ucivo-topic-view]')?.getAttribute('data-ucivo-topic-view'))!=='past-simple') fail('Cesta → téma');
 // hotovo (test tématu)
 me={role:'Uživatel',ucivo:{en:{'past-simple':{l:[1],t:1}}}};
 await go('?ucivo');
 R.done=await card();
 if(!/Splněno/.test(R.done)) fail('splněno u žáka');
 console.log('UCIVOTASK',JSON.stringify(R));
};
