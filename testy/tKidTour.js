// Po návratu z dětského profilu na rodiče se nesmí nabídnout návod (dítě má tourDone bez tourV – spouštět s ROLE=Dítě TOURV=0)
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const base=require('./run3.js.user.json');
 const parent={...base,id:'u1',username:'Rodic',role:'Uživatel',tourDone:true,tourV:5};
 global.apiHook=async(u)=>{ if(u.pathname.includes('kids.php')&&u.search.includes('back')) return {ok:true,user:parent}; if(u.pathname.includes('kids.php')&&u.search.includes('list')) return {ok:true,kids:[]}; return null; };
 await p.reload({waitUntil:'networkidle0'}); await sleep(2500); // dětský režim, čas na případné naplánování nabídky návodu
 const txt=()=>p.evaluate(()=>document.body.innerText);
 const R={kidMode:/Ahoj,/.test(await txt())};
 await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Rodič/.test(x.textContent));b&&b.click();}); await sleep(400);
 await p.evaluate(()=>{const i=document.querySelector('input[type=password]');if(i){const s=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;s.call(i,'heslo1234');i.dispatchEvent(new Event('input',{bubbles:true}));}});
 await sleep(100); await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()==='Potvrdit');b&&b.click();}); await sleep(2500);
 const after=await txt();
 R.parentBack=await p.evaluate(()=>!document.querySelector('[data-kid-home]'));
 R.noTour=!/Chceš krátký návod\?|Velká aktualizace!/.test(after);
 console.log('KIDTOUR',JSON.stringify(R));
 if(!R.kidMode||!R.parentBack||!R.noTour) throw new Error('KIDTOUR FAIL '+JSON.stringify(R));
};
