// Ukázková třída pro školy (LOGGEDOUT=1 Q=?ukazka-tridy): panel tříd s ukázkovými žáky, bez přihlášení a bez volání API tříd
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};
 const fail=m=>{throw new Error('CLASSDEMO FAIL '+m+' '+JSON.stringify(R))};
 const calls=[];global.apiHook=async(u,r)=>{if(/classes|quiz/.test(u.pathname))calls.push(u.pathname+u.search);return null;};
 await p.reload({waitUntil:'networkidle0'}); await sleep(1200);
 const q=(f,...a)=>p.evaluate(f,...a);
 if(!await q(()=>!!document.querySelector('[data-class-demo]'))) fail('ukázka se neotevřela');
 R.text=await q(()=>document.querySelector('[data-class-demo]').innerText.replace(/\s+/g,' ').slice(0,2000));
 if(!/7\.B/.test(R.text)||!/3\.A/.test(R.text)) fail('třídy');
 // otevřít první třídu → žáci
 await q(()=>[...document.querySelectorAll('[data-class-demo] button')].find(x=>x.textContent.trim()==='Žáci a úkol').click()); await sleep(600);
 R.students=await q(()=>/Bára N\./.test(document.body.innerText));
 if(!R.students) fail('žáci');
 R.calls=calls;
 if(calls.length) fail('volání API');
 console.log('CLASSDEMO',JSON.stringify(R));
};
