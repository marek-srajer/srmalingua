// Rodič: karta „Moje děti“ v Profilu, přepínač profilu v hlavičce
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const base=require('./run3.js.user.json');
 let kids=[];
 const posts=[];const order=[];
 global.apiHook=async(u,r)=>{
  if(u.pathname.includes('kids.php')){
   if(r.method()==='GET') return {ok:true,kids};
   let b={};try{b=JSON.parse(r.postData())}catch(e){}
   posts.push({a:u.search,b});order.push(u.search.includes('switch')?'switch':'kids');
   if(u.search.includes('action=add')) kids=[{id:7,name:'Anička',grade:'3. třída',avatar:null}];
   if(u.search.includes('action=delete')) kids=[];
   if(u.search.includes('switch')) return {ok:true,user:{...base,id:'k7',username:'Anička',role:'Dítě',tourDone:true,tourV:4}};
   return {ok:true};
  }
  if(u.pathname.includes('progress.php')&&r.method()==='POST'){order.push('progress');return {ok:true};}
  if(u.pathname.includes('auth.php')&&u.search.includes('me')) return {ok:true,user:{...base,tourDone:true,tourV:4,seenIntros:[]}};
  return null;};
 const click=re=>p.evaluate(s=>{const re=new RegExp(s);const b=[...document.querySelectorAll('button')].find(x=>re.test(x.textContent.trim()));if(b){b.click();return true}return false},re);
 const fail=m=>{throw new Error(m)};
 await p.setViewport({width:1280,height:900}); await p.reload({waitUntil:'networkidle0'}); await sleep(2000);
 // přepínač v hlavičce
 if(await p.evaluate(()=>!!document.querySelector('[data-profile-switcher]'))) fail('přepínač nemá být bez dětí');
 await click('^Profil'); await sleep(800);
 if(!await p.evaluate(()=>!!document.querySelector('[data-kids-parent]'))) fail('chybí karta Moje děti');
 const setVal=(sel,v)=>p.evaluate((sel,v)=>{const e=document.querySelector(sel);const s=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;s.call(e,v);e.dispatchEvent(new Event('input',{bubbles:true}));},sel,v);
 const addDisabled=()=>p.evaluate(()=>{const b=[...document.querySelectorAll('[data-kids-parent] button')].find(x=>x.textContent.trim()==='Přidat dítě');return b?b.disabled:null;});
 await setVal('[data-kids-parent] input[name=kidName]','Tomík');
 await setVal('[data-kids-parent] input[name=kidPin]','258');
 await setVal('[data-kids-parent] input[name=kidGrade]','2. třída');
 await setVal('[data-kids-parent] input[name=kidPassword]','Heslo1234!');
 if(await addDisabled()!==true) fail('tlačítko má být neaktivní bez checkboxu a s PINem 258');
 await p.evaluate(()=>document.querySelector('[data-kids-parent] input[type=checkbox]').click());
 if(await addDisabled()!==true) fail('tlačítko má být neaktivní s PINem 258');
 await setVal('[data-kids-parent] input[name=kidPin]','2580');
 await sleep(200);
 if(await addDisabled()!==false) fail('tlačítko má být aktivní');
 await p.evaluate(()=>[...document.querySelectorAll('[data-kids-parent] button')].find(x=>x.textContent.trim()==='Přidat dítě').click()); await sleep(600);
 const add=posts.find(x=>x.a.includes('add'));
 if(!add) fail('add nebyl odeslán');
 if(JSON.stringify(add.b)!==JSON.stringify({name:'Tomík',pin:'2580',grade:'2. třída',consentAdult:true,password:'Heslo1234!'})) fail('špatné tělo add: '+JSON.stringify(add.b));
 if(!await p.evaluate(()=>!!document.querySelector('[data-profile-switcher]'))) fail('přepínač v hlavičce se po přidání neobjevil');
 // Přepnout: čekající uložení musí odejít před switch
 await click('^Cesta'); await sleep(300); await click('^Profil'); await sleep(500);
 await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Klidný režim|životů/.test(x.title||''));b&&b.click();}); await sleep(100);
 order.length=0;
 await click('^Přepnout$'); await sleep(800);
 const sw=posts.find(x=>x.a.includes('switch'));
 const si=order.indexOf('switch'); if(si<0||order.slice(si+1).includes('progress')) fail('progress po switch: '+order.join(','));
 if(!order.slice(0,si).includes('progress')) fail('progress před switch chybí: '+order.join(','));
 if(!sw||sw.b.kidId!==7) fail('switch nebyl odeslán s kidId 7: '+JSON.stringify(sw));
 // smazání – znovu načíst stránku jako rodič
 kids=[{id:7,name:'Anička',grade:'3. třída',avatar:null}];
 await p.reload({waitUntil:'networkidle0'}); await sleep(1500);
 await click('^Profil'); await sleep(800);
 await click('^Smazat$'); await sleep(400);
 if(!await p.evaluate(()=>!!document.querySelector('[data-parent-password]'))) fail('chybí okno s heslem');
 await p.evaluate(()=>{const e=document.querySelector('[data-parent-password] input');const s=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;s.call(e,'Heslo1234!');e.dispatchEvent(new Event('input',{bubbles:true}));});
 await p.evaluate(()=>[...document.querySelectorAll('[data-parent-password] button')].find(x=>/Potvrdit/.test(x.textContent)).click()); await sleep(600);
 const del=posts.find(x=>x.a.includes('delete'));
 if(!del||del.b.kidId!==7||del.b.password!=='Heslo1234!') fail('delete špatně: '+JSON.stringify(del));
 if(await p.evaluate(()=>!!document.querySelector('[data-profile-switcher]'))) fail('přepínač po smazání zůstal');
 // 5 dětí
 kids=[1,2,3,4,5].map(i=>({id:i,name:'D'+i,grade:'',avatar:null}));
 await p.reload({waitUntil:'networkidle0'}); await sleep(1500);
 await click('^Profil'); await sleep(800);
 const t=await p.evaluate(()=>({txt:document.querySelector('[data-kids-parent]').innerText,inp:!!document.querySelector('[data-kids-parent] input[name=kidName]')}));
 if(t.inp||!t.txt.includes('Máš 5 dětí, víc přidat nejde.')) fail('při 5 dětech má být formulář skrytý');
 console.log('tKidsParent OK');
};
