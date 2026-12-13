// Dětská třída: učitel zadá kvíz pro malé a vidí, kdo ho splnil (ROLE=Učitel TOURDONE=1 TOURV=4)
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const ok=(c,m)=>{if(!c)throw new Error('FAIL '+m);console.log('ok',m)};
 const click=async(t)=>p.evaluate((t)=>{const b=[...document.querySelectorAll('button')].filter(x=>x.textContent.trim().includes(t)&&!x.disabled&&x.offsetParent);if(b[0]){b[0].click();return true}return false},t);
 const posts=[];
 const cls={id:7,name:'Malí 3.A',course:'en-deti',code:'K7PQ2M',students:1,task:null,quiz:{code:'482913',title:'Zvířátka',open:true}};
 global.apiHook=async(u,r)=>{const path=u.pathname+u.search;
  if(path.includes('classes.php')){
   if(r.method()==='POST'){posts.push(u.search+' '+r.postData());return {ok:true};}
   if(u.search.includes('overview'))return {ok:true,owned:[cls],member:null};
   if(u.search.includes('students'))return {ok:true,class:cls,students:[{id:31,name:'Anička',grade:'3. třída',stars:7,topics:{zviratka:2},quizDone:true}]};}
  if(path.includes('quiz.php'))return {ok:true,quizzes:[],games:[
   {id:1,quizId:1,code:'482913',mode:'self',status:'open',title:'Zvířátka',course:'en-deti',createdAt:'',closesAt:'2026-12-01 00:00:00',players:1},
   {id:2,quizId:2,code:'999000',mode:'self',status:'open',title:'Dospělé',course:'en',createdAt:'',closesAt:'2026-12-01 00:00:00',players:0}]};
  return null;};
 await p.reload({waitUntil:'networkidle0'});await sleep(1200);
 await click('Komunita');await sleep(600);await click('🏫 Třída');await sleep(800);
 await click('Žáci a úkol');await sleep(900);
 const t=await p.evaluate(()=>document.body.innerText);
 ok(/Kvíz pro třídu/.test(t),'blok Kvíz pro třídu u dětské třídy');
 const opts=await p.evaluate(()=>{const s=document.querySelector('select[aria-label="Kvíz pro třídu"]');return s?[...s.options].map(o=>o.value).join('|'):null});
 ok(opts==='|482913','jen kvíz pro malé ('+opts+')');
 await p.select('select[aria-label="Kvíz pro třídu"]','482913');await click('Uložit kvíz');await sleep(600);
 ok(posts.some(x=>x.includes('assign_quiz')&&x.includes('"code":"482913"')),'assign_quiz odeslán');
 const row=await p.evaluate(()=>document.querySelector('[data-kid-student]').innerText);
 ok(/✅/.test(row),'sloupec Kvíz s ✅ ('+row+')');
 global.apiHook=null;};
