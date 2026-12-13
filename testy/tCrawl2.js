module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const pe=[]; p.on('pageerror',e=>pe.push(e.message));
 global.apiHook=async(u)=>{
  if(u.pathname.includes('quiz.php')){
   if(u.search.includes('teacher_request_mine')) return {ok:true,request:null,isTeacher:true};
   if(u.search.includes('teacher_requests')) return {ok:true,requests:[]};
   if(u.search.includes('mine')) return {ok:true,quizzes:[{id:1,title:'Kvíz A1',course:'de',level:'A1',questions:[{p:'a',o:['x','y'],c:0,t:20}],updatedAt:'2026-11-20 10:00:00'}],games:[{id:1,quizId:1,code:'123456',mode:'self',status:'open',title:'Kvíz A1',course:'de',createdAt:'2026-11-20 10:00:00',closesAt:'2026-11-27 10:00:00',players:2}]};
  }
  if(u.pathname.includes('classes.php')&&u.search.includes('overview')) return {ok:true,owned:[{id:1,name:'7.A',course:'de',code:'ABC123',students:2,task:null,quiz:{code:'123456',title:'Kvíz A1',open:true}}],member:null};
  if(u.pathname.includes('auth.php')&&u.search.includes('test_list')) return {ok:true,accounts:[]};
  return null;
 };
 await p.reload({waitUntil:'networkidle0'}); await sleep(1500);
const click=async(t)=>p.evaluate((t)=>{const b=[...document.querySelectorAll('button,a')].filter(x=>x.textContent.trim().includes(t)&&x.offsetParent&&!x.disabled)[0];if(b){b.click();return true}return false},t);
const audit=async(name)=>{const r=await p.evaluate(()=>{const out=[];const W=document.documentElement.clientWidth;
 if(document.documentElement.scrollWidth>W+1)out.push('HSCROLL '+document.documentElement.scrollWidth+'>'+W);
 const t=document.body.innerText; for(const w of ['undefined','NaN','[object Object]',' null ']) if(t.includes(w)) {const i=t.indexOf(w);out.push('TEXT '+w+': '+t.slice(Math.max(0,i-60),i+30).replace(/\n/g,' / '));}
 for(const el of document.querySelectorAll('button,a,input,select')){if(!el.offsetParent)continue;const r=el.getBoundingClientRect();if(r.width<1)continue;
  if(r.right>W+2||r.left<-2)out.push('OUT '+el.tagName+' '+(el.textContent||el.placeholder||'').trim().slice(0,30)+' '+Math.round(r.left)+'..'+Math.round(r.right));
  const label=(el.textContent||'').trim()||el.getAttribute('aria-label')||el.title||el.placeholder||el.value||el.querySelector('img')?.alt; if(!label && el.tagName!=='INPUT')out.push('NOLABEL '+el.tagName+' '+el.className.slice(0,50));}
 return [...new Set(out)].slice(0,12)});
 if(r.length)console.log('##',name,JSON.stringify(r,null,0)); for(const x of r) if(/^(HSCROLL|TEXT (undefined|NaN|\[object Object\]))/.test(x)) bad.push(name+' '+x);};
const bad=[];
// [id, popisky tlačítka (počítač / mobil), povinné jen na počítači?] – na mobilu Pevnost a Učitelský profil v dolní liště nejsou;
// Chybovník je tlačítko „procvičit chyby“ (bez chyb zakázané), ne obrazovka
const views=[['cesta',['Cesta']],['trezor',['Trezor']],['vzorce',['Větné vzorce','Vzorce']],['profil',['Profil']],['komunita',['Komunita']],['pevnost',['Pevnost'],true],...(['Admin','Učitel'].includes(process.env.ROLE)?[['ucitel',['Učitelský profil'],true]]:[])];
for (const [vw,dark] of [[1280,false],[390,false],[390,true],[1280,true]]){
 await p.setViewport({width:vw,height:900}); await sleep(300);
 const isDark=await p.evaluate(()=>!!document.querySelector('.dark')); if(isDark!==dark){await p.evaluate(()=>[...document.querySelectorAll('header button')].find(b=>/(tmavý|světlý) režim/.test(b.getAttribute('aria-label')||''))?.click());await sleep(200);}
 // poslední tlačítko v hlavičce je dnes „Odhlásit se“ – přepínač režimu hledáme podle popisku a hlídáme, že jsme pořád přihlášení
 if(await p.evaluate(()=>!!document.querySelector('.dark'))!==dark||await p.evaluate(()=>!!document.getElementById('auth-form-card'))) throw new Error('CRAWL2 FAIL přepnutí tmavého režimu '+vw+(dark?'d':''));
 const tag=vw+(dark?'d':'');
 // hlavní obrazovky a záložky Komunity musí jít otevřít (jinak by se potichu kontrolovala pořád předchozí stránka)
 for(const [id,labs,deskOnly] of views){let ok=false;for(const l of labs){if(await click(l)){ok=true;break;}} if(!ok&&!(deskOnly&&vw<768)){bad.push(tag+' chybí tlačítko '+labs[0]);} if(!ok)continue;await sleep(600);await audit(tag+' '+id);
   if(id==='komunita'){for(const tb of ['Přátelé','Výzvy','Cech','Žebříček']){if(!await click(tb))bad.push(tag+' chybí záložka '+tb);await sleep(600);await audit(tag+' komunita/'+tb);}}
 }
 if(await click('Podpo')){await sleep(600);await audit(tag+' podpora');}
 if(await click('Admin')){await sleep(800);await audit(tag+' admin');}
 await click('Cesta');await sleep(300);
 if(await click('Novinky')){await sleep(500);await audit(tag+' novinky');await p.keyboard.press('Escape');await click('Zavřít');await sleep(300);}
 if(await click('Nahlásit chybu')){await sleep(500);await audit(tag+' bug');await p.keyboard.press('Escape');await click('Zavřít');await click('Zrušit');await sleep(300);}
 if(await click('Průvodce skladbou')){await sleep(500);await audit(tag+' pruvodce');await p.keyboard.press('Escape');await click('Zavřít');await sleep(300);}
 await click('Pokračovat v lekci');await sleep(800);await audit(tag+' lesson-intro');await click('Rozumím');await sleep(500);await audit(tag+' lesson');
 await click('Zkontrolovat');await sleep(200);
 await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(b=>/Ukončit|Zavřít lekci/.test(b.title+b.getAttribute('aria-label')+b.textContent));b&&b.click()});await sleep(400);
 await click('Ukončit');await click('Odejít');await sleep(400);
 await click('Cesta');await sleep(300);
}
console.log('PAGEERRORS',JSON.stringify([...new Set(pe)].slice(0,10)));console.log('done');
// selže jen na vodorovném posouvání a nesmyslném textu; OUT/NOLABEL/null se jen vypisují
if(bad.length) throw new Error('CRAWL2 FAIL '+JSON.stringify(bad.slice(0,10)));};
