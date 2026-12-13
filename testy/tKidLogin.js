// Přihlášení dítěte PINem (spouštět s LOGGEDOUT=1)
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const fail=m=>{throw new Error('KIDLOGIN FAIL '+m)};
 const logins=[];
 const kidUser={id:'k1',username:'dite_1_1',email:'dite-0123456789abcdef@deti.invalid',role:'Dítě',xp:0,streak:0,completedLessons:[],masteredWordIds:[],practicingWordIds:[],mistakeExerciseIds:[],mistakeWords:[],kidName:'Anička',kids:{course:'en',topics:{},stickers:[],stars:0},tourDone:true,tourV:4};
 global.apiHook=async(u,r)=>{
  if(u.pathname.includes('kids.php')&&u.search.includes('login')&&r.method()==='POST'){
   const b=JSON.parse(r.postData());logins.push({b,h:r.headers()['x-srma-request']});
   if(b.pin!=='2580') return {status:401,body:{ok:false,error:'Neplatný e-mail nebo PIN.'}};
   return {ok:true,user:kidUser};}
  return null;};
 const q=(f,...a)=>p.evaluate(f,...a);
 const click=t=>q(t=>{const b=[...document.querySelectorAll('button,a')].find(x=>x.textContent.trim()===t||x.getAttribute('aria-label')===t);if(!b)return false;b.click();return true},t);
 const setVal=(sel,v)=>q((sel,v)=>{const e=document.querySelector(sel);const s=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;s.call(e,v);e.dispatchEvent(new Event('input',{bubbles:true}));},sel,v);
 const keys=async d=>{for(const c of d){if(!await q(c=>{const b=document.querySelector(`[data-kid-login] [data-pin-key="${c}"]`);if(!b)return false;b.click();return true},c))fail('chybí klávesa '+c);await sleep(30);}};
 const dots=()=>q(()=>document.querySelectorAll('[data-kid-login] [data-pin-dots] i.on').length);
 const dev=()=>q(()=>{try{return localStorage.getItem('srma_kid_device')}catch(e){return 'ERR'}});
 const open=async()=>{await p.reload({waitUntil:'networkidle0'});await sleep(1200);if(!await click('Přihlásit dítě'))fail('chybí odkaz Přihlásit dítě');await sleep(300);if(!await q(()=>!!document.querySelector('[data-kid-login]')))fail('nevidím KidPinLogin');};
 await q(()=>{try{localStorage.removeItem('srma_kid_device')}catch(e){}});
 // A: bez zapamatování, špatný PIN pak správný
 await open();
 if(await q(()=>!!document.querySelector('[data-kid-login] [data-kid-tile]')))fail('dlaždice bez uloženého zařízení');
 await setVal('[data-kid-login] input[type=email]','rodic@example.com');
 if(!await q(()=>{const c=document.querySelector('[data-kid-login] input[type=checkbox]');return !!c&&!c.checked}))fail('checkbox chybí nebo je zaškrtnutý');
 if(!await click('Dál'))fail('chybí Dál'); await sleep(200);
 const nk=await q(()=>document.querySelectorAll('[data-kid-login] [data-pin-key]').length);
 if(nk!==12)fail('kláves '+nk);
 if(!await q(()=>!!document.querySelector('[data-kid-login] button[aria-label="Smazat"]')))fail('chybí Smazat');
 if(await q(()=>[...document.querySelectorAll('[data-kid-login] [data-pin-ok]')].some(b=>!b.disabled)))fail('OK aktivní bez číslic');
 await keys('1111'); if(await dots()!==4)fail('tečky 4');
 await q(()=>document.querySelector('[data-kid-login] [data-pin-ok]').click()); await sleep(500);
 const t1=await q(()=>document.querySelector('[data-kid-login]').innerText);
 if(!t1.includes('To není ono, zkus to znovu.'))fail('chybí hláška: '+t1);
 if(await dots()!==0)fail('tečky nesmazány');
 await keys('258'); await q(()=>document.querySelector('[data-kid-login] button[aria-label="Smazat"]').click()); if(await dots()!==2)fail('Smazat');
 await keys('80');
 await q(()=>document.querySelector('[data-kid-login] [data-pin-ok]').click()); await sleep(1200);
 const last=logins[logins.length-1];
 if(!last||last.b.email!=='rodic@example.com'||last.b.pin!=='2580'||typeof last.b.pin!=='string'||last.h!=='1')fail('login body '+JSON.stringify(logins));
 if(!await q(()=>!!document.querySelector('[data-kid-home]')))fail('chybí dětský režim');
 if(await dev()!==null)fail('srma_kid_device uloženo bez zaškrtnutí: '+await dev());
 // B: se zapamatováním
 await open();
 await setVal('[data-kid-login] input[type=email]','rodic@example.com');
 await q(()=>document.querySelector('[data-kid-login] input[type=checkbox]').click());
 await click('Dál'); await sleep(200); await keys('2580');
 await q(()=>document.querySelector('[data-kid-login] [data-pin-ok]').click()); await sleep(1200);
 if(!await q(()=>!!document.querySelector('[data-kid-home]')))fail('B: chybí dětský režim');
 const v=await dev(); let arr; try{arr=JSON.parse(v)}catch(e){fail('B: uloženo '+v)}
 if(JSON.stringify(arr)!==JSON.stringify([{email:'rodic@example.com',name:'Anička'}])||/pin|2580/i.test(v))fail('B: obsah '+v);
 // C: dlaždice
 await open();
 const tile=await q(()=>{const t=document.querySelector('[data-kid-login] [data-kid-tile]');return t?t.innerText:null});
 if(!tile||!tile.includes('Anička')||!tile.includes('rodic@example.com'))fail('C: dlaždice '+tile);
 if(!(await q(()=>document.querySelector('[data-kid-login]').innerText)).includes('Jiné dítě'))fail('C: chybí Jiné dítě');
 await q(()=>document.querySelector('[data-kid-login] [data-kid-tile]').click()); await sleep(200);
 const h=await q(()=>document.querySelector('[data-kid-login]').innerText);
 if(!h.includes('Ahoj, Anička! Zadej svůj PIN'))fail('C: nadpis '+h);
 await keys('2580'); await q(()=>document.querySelector('[data-kid-login] [data-pin-ok]').click()); await sleep(1000);
 if(logins[logins.length-1].b.email!=='rodic@example.com')fail('C: email');
 if(!await q(()=>!!document.querySelector('[data-kid-home]')))fail('C: chybí dětský režim');
 // D: zapomenout zařízení
 await open();
 await q(()=>document.querySelector('[data-kid-login] [data-kid-tile]').click()); await sleep(150); await keys('25'); await q(()=>[...document.querySelectorAll('[data-kid-login] button')].find(b=>b.textContent.trim()==='Zpět').click()); await sleep(150);
 if(!await click('Zapomenout toto zařízení'))fail('D: chybí odkaz'); await sleep(200);
 if(await dev()!==null)fail('D: klíč zůstal');

 console.log('KIDLOGIN OK');
};
