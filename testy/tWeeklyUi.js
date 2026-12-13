// Týdenní přehled ve tabulce učitele (dospělá i dětská třída), apiHook bez serveru
module.exports=async(p)=>{
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};const chk=(n,c)=>{R[n]=!!c;};
 const adult={id:5,name:'Dospělí',course:'en',code:'ABC123',students:1,task:null,quiz:null};
 const kids={id:7,name:'Malí 3.A',course:'en-deti',code:'K7PQ2M',students:1,task:null,quiz:null,topic:''};
 global.apiHook=async(u,r)=>{
  if(r.method()==='POST'&&u.pathname.includes('classes.php')) return {ok:true};
  if(u.pathname.includes('classes.php')&&u.search.includes('overview')) return {ok:true,owned:[adult,kids],member:null};
  if(u.pathname.includes('classes.php')&&u.search.includes('students')){
   if(u.search.includes('id=7')) return {ok:true,class:kids,students:[{id:31,name:'Anička',grade:'3. třída',stars:7,topics:{zviratka:2},weeks:[{lessons:0,stars:2},{lessons:0,stars:0},{lessons:0,stars:0},{lessons:2,stars:4}]}]};
   return {ok:true,class:adult,students:[{id:30,name:'Honza',xp:99,streak:2,last:'2026-11-24',lessons:9,taskDone:false,weeks:[{lessons:0,xp:15},{lessons:0,xp:0},{lessons:3,xp:30},{lessons:5,xp:60}]}]};
  }
  if(u.pathname.includes('quiz.php')) return {ok:true,games:[]};
  return null;};
 await p.reload({waitUntil:'networkidle0'}); await sleep(1500);
 const click=async(t)=>p.evaluate((t)=>{const b=[...document.querySelectorAll('button')].filter(x=>x.textContent.trim().includes(t)&&!x.disabled&&x.offsetParent);if(b[0]){b[0].click();return true}return false},t);
 await click('Komunita');await sleep(600);await click('🏫 Třída');await sleep(800);
 await p.setViewport({width:390,height:800});await sleep(300);
 const open=async(i)=>{await p.evaluate((i)=>{const b=[...document.querySelectorAll('button')].filter(x=>x.textContent.includes('Žáci a úkol'));(i?b[b.length-1]:b[0]).click()},i);await sleep(800);return p.evaluate(()=>{const t=[...document.querySelectorAll('table')].map(t=>t.innerText.replace(/\s+/g,' ')).join(' | ');const tb=[...document.querySelectorAll('table')].find(t=>/před 3 týdny/.test(t.innerText));let cells=[];if(tb){const hs=[...tb.querySelectorAll('th')];const idx=hs.map((h,i)=>/týd|minulý|před 2/.test(h.innerText)?i:-1).filter(i=>i>=0);const tds=[...tb.querySelectorAll('tbody tr')[0].children];cells=idx.map(i=>tds[i].innerText.replace(/\s+/g,' ').trim());}return {t,cells};});};
 const ao=await open(0), ko=await open(1);const a=ao.t, k=ko.t;
 chk('adultHeads',/před 3 týdny/.test(a)&&/tento týden/.test(a)&&/před 2 týdny/.test(a)&&/minulý týden/.test(a));
 chk('adultRow',ao.cells.length===4&&/0 lekcí 15 XP/.test(ao.cells[0])&&ao.cells[1]==='–'&&/3 lekce 30 XP/.test(ao.cells[2])&&/5 lekcí 60 XP/.test(ao.cells[3]));
 chk('kidCells',ko.cells.length===4&&/0 lekcí 2 ⭐/.test(ko.cells[0])&&ko.cells[1]==='–'&&/2 lekce 4 ⭐/.test(ko.cells[3])&&!/XP/.test(k));
 chk('noteShown',new Date()>=new Date('2026-12-23')||(await p.evaluate(()=>document.body.innerText.includes('Týdny se počítají od 25. 11. 2026.'))));
 chk('noHScroll',await p.evaluate(()=>document.documentElement.scrollWidth<=390));
 console.log('WEEKLYUI',JSON.stringify(R));
 const bad=Object.keys(R).filter(x=>!R[x]); if(bad.length) throw new Error('WEEKLYUI FAIL '+bad.join(','));
};
