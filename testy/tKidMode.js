// Dětský režim: domov, lekce s chybou, odměna, uložení, Rodič, výslovnost en-GB (spouštět s ROLE=Dítě TOURDONE=1 TOURV=4)
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const fail=m=>{throw new Error('KIDMODE FAIL '+m)};
 const posts=[];const bad400=[];global.apiHook=async(u,r)=>{
  if(r.method()==='POST'){let b={};try{b=JSON.parse(r.postData())}catch(e){}posts.push({p:u.pathname,a:u.search,b});
   if(global.__progMode==='500'&&u.pathname.includes('progress.php')) return {status:500,body:{ok:false}};
  if(global.__progMode==='401'&&u.pathname.includes('progress.php')) return {status:401,body:{ok:false,error:'x'}};
  if(u.pathname.includes('progress.php')&&!(b.user&&b.user.kids&&b.user.kids.topics)){bad400.push(JSON.stringify(b).slice(0,120));return {status:400,body:{ok:false}};}}
  if(u.pathname.includes('kids.php')&&u.search.includes('back')) return {ok:false,error:'x'};
  return null;};
 await p.reload({waitUntil:'networkidle0'}); await sleep(1500);
 await p.evaluate(()=>{window.__said=[];const s=window.speechSynthesis;window.SpeechSynthesisUtterance=function(t){this.text=t};s.getVoices=()=>[{name:'UK',lang:'en-GB',voiceURI:'uk',localService:true,default:true}];s.speak=u=>{window.__said.push(u.lang+'|'+u.text)};window.__played=[];HTMLMediaElement.prototype.play=function(){window.__played.push(this.src);setTimeout(()=>this.onended&&this.onended(),10);return Promise.resolve();};});
 const q=(f,...a)=>p.evaluate(f,...a);
 if(!await q(()=>!!document.querySelector('[data-kid-home]'))) fail('chybí domov dítěte');
 const home=await q(()=>({n:document.querySelectorAll('[data-kid-topic]').length,open:[...document.querySelectorAll('[data-kid-topic]')].filter(x=>x.dataset.locked!=='1').map(x=>x.dataset.kidTopic),stars:document.querySelector('[data-kid-stars]').textContent.trim(),txt:document.body.innerText}));
 if(home.n!==22) fail('témat '+home.n);
 if(home.open.length!==22) fail('odemčeno '+home.open);
 if(!home.txt.includes('Mám kód od učitele')||home.txt.includes('paní učitel')) fail('text kódu');
 if(home.stars!=='0') fail('hvězdy '+home.stars);
 for(const t of ['Komunita','Žebříček','Cech','Podpořit','Máš kód od učitele','Věta dne','Novinky','Nahlásit chybu','Přidat na plochu']) if(home.txt.includes(t)) fail('zakázaný text '+t);
 if(!home.txt.includes('Rodič')) fail('chybí Rodič');
 // lekce
 await q(()=>document.querySelector('[data-kid-play]').click()); await sleep(300);
 let wrongDone=false;
 for(let i=0;i<6;i++){
  if(!await q(()=>!!document.querySelector('[data-kid-task]'))) fail('chybí úloha '+i);
  const kind=await q(()=>document.querySelector('[data-kid-task]').dataset.kind);
  if(i===0&&!wrongDone){ // chyba
   const ok=await q(()=>{const b=[...document.querySelectorAll('[data-kid-task] button[data-opt]')].find(x=>!x.hasAttribute('data-correct'));if(!b)return false;b.click();return true;});
   if(!ok) fail('nelze udělat chybu v úloze '+kind);
   await sleep(200);
   const t=await q(()=>document.querySelector('[data-kid-feedback]').innerText);
   if(!t.includes('Skoro! Zkus to znovu.')) fail('chybí hláška po chybě: '+t);
   if(await q(()=>!!document.querySelector('[data-kid-next]'))) fail('po chybě nesmí být Dál');
   wrongDone=true;
  }
  if(kind==='match'){
   const n=await q(()=>document.querySelectorAll('[data-kid-task] [data-pic-pair]').length);
   for(let k=0;k<n;k++){await q(k=>document.querySelector(`[data-kid-task] [data-pic-pair="${k}"]`).click(),k);await sleep(60);await q(k=>document.querySelector(`[data-kid-task] [data-word-pair="${k}"]`).click(),k);await sleep(60);}
  } else await q(()=>document.querySelector('[data-kid-task] [data-correct]').click());
  await sleep(150);
  const t=await q(()=>document.querySelector('[data-kid-feedback]').innerText);
  if(!/Super!/.test(t)) fail('chybí Super (úloha '+i+' '+kind+'): '+t);
  await q(()=>document.querySelector('[data-kid-next]').click()); await sleep(150);
 }
 const rw=await q(()=>{const r=document.querySelector('[data-kid-reward]');return r?{stars:r.dataset.stars,txt:r.innerText}:null});
 if(!rw) fail('chybí odměna');
 if(rw.stars!=='2') fail('hvězdy odměny '+rw.stars);
 await sleep(2500);
 const sv=posts.filter(x=>x.p.includes('progress.php')).pop();
 if(!sv) fail('progress.php nedostal nic');
 const k=sv.b.user&&sv.b.user.kids;
 if(!k||!k.topics||!k.topics.zviratka||k.topics.zviratka.lessons!==1||k.topics.zviratka.stars!==2||k.stars!==2) fail('špatné kids: '+JSON.stringify(k));
 await q(()=>document.querySelector('[data-kid-home-btn]').click()); await sleep(300);
 const st=await q(()=>document.querySelector('[data-kid-stars]').textContent.trim());
 if(st!=='2') fail('hvězdy na domově '+st);
 const said=await q(()=>window.__said);
 const played=await q(()=>window.__played);
 // slovíčka z nahrávek (Lily), český pokyn u prvního výskytu úlohy (Nina); hlas prohlížeče jen anglicky
 if(said.some(s=>!s.startsWith('en-GB|'))) fail('výslovnost: '+JSON.stringify(said));
 if(!played.some(x=>/audio\/deti\/en\/[a-z-]+\.m4a$/.test(x))||!played.some(x=>/audio\/deti\/cs\/co-je-to\.m4a$/.test(x))) fail('nahrávky: '+JSON.stringify(played.slice(0,8)));
 // Rodič
 await q(()=>[...document.querySelectorAll('button')].find(b=>/Rodič/.test(b.textContent)).click()); await sleep(300);
 if(!await q(()=>!!document.querySelector('[data-parent-password]'))) fail('chybí okno hesla rodiče');
 await q(()=>{const e=document.querySelector('[data-parent-password] input');const s=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;s.call(e,'Heslo1234!');e.dispatchEvent(new Event('input',{bubbles:true}));});
 await q(()=>[...document.querySelectorAll('[data-parent-password] button')].find(x=>/Potvrdit/.test(x.textContent)).click()); await sleep(600);
 const back=posts.find(x=>x.p.includes('kids.php')&&x.a.includes('back'));
 if(!back||back.b.password!=='Heslo1234!') fail('back nebyl odeslán: '+JSON.stringify(back));
 if(bad400.length) fail('progress.php bez kids: '+bad400.join(' | '));
 // chyba ukládání: pruh v dětském režimu, Rodič se nepřepne a neztratí lekci; potom 401 → odhlášení
 const backsBefore=posts.filter(x=>x.p.includes('kids.php')&&x.a.includes('back')).length;
 global.__progMode='500';
 await p.reload({waitUntil:'networkidle0'}); await sleep(1500);
 await q(()=>document.querySelector('[data-kid-play]').click()); await sleep(300);
 for(let i=0;i<6;i++){
  const kind=await q(()=>document.querySelector('[data-kid-task]').dataset.kind);
  if(kind==='match'){
   const n=await q(()=>document.querySelectorAll('[data-kid-task] [data-pic-pair]').length);
   for(let k=0;k<n;k++){await q(k=>document.querySelector(`[data-kid-task] [data-pic-pair="${k}"]`).click(),k);await sleep(60);await q(k=>document.querySelector(`[data-kid-task] [data-word-pair="${k}"]`).click(),k);await sleep(60);}
  } else await q(()=>document.querySelector('[data-kid-task] [data-correct]').click());
  await sleep(150); await q(()=>document.querySelector('[data-kid-next]').click()); await sleep(150);
 }
 await sleep(2500);
 await q(()=>document.querySelector('[data-kid-home-btn]').click()); await sleep(300);
 if(!await q(()=>!!document.querySelector('[data-kid-save-error]'))) fail('chybí pruh chyby ukládání');
 await q(()=>[...document.querySelectorAll('button')].find(b=>/Rodič/.test(b.textContent)).click()); await sleep(300);
 await q(()=>{const e=document.querySelector('[data-parent-password] input');const s=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;s.call(e,'Heslo1234!');e.dispatchEvent(new Event('input',{bubbles:true}));});
 await q(()=>[...document.querySelectorAll('[data-parent-password] button')].find(x=>/Potvrdit/.test(x.textContent)).click()); await sleep(1500);
 if(posts.filter(x=>x.p.includes('kids.php')&&x.a.includes('back')).length!==backsBefore) fail('Rodič se přepnul přes neuložený postup');
 if(!(await q(()=>document.querySelector('[data-parent-password]').innerText)).includes('Nepodařilo se uložit postup')) fail('chybí hláška v okně Rodič');
 global.__progMode='401';
 let out=false; for(let i=0;i<30&&!out;i++){await sleep(500); out=await q(()=>!document.querySelector('[data-kid-home]')&&!!document.querySelector('input[type=password]'));}
 if(!out) fail('po 401 se dítě neodhlásilo');
 console.log('tKidMode OK');
};
