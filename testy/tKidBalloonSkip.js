// Chyť balónek: chycený balónek z minulého kola nesmí po „uletění“ přeskočit další kolo (hlášeno Markem 30. 11.)
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};
 const fail=m=>{throw new Error('BALLOONSKIP FAIL '+m+' '+JSON.stringify(R))};
 await p.evaluateOnNewDocument(()=>{HTMLMediaElement.prototype.play=function(){return Promise.resolve();};
  const A=Element.prototype.animate;Element.prototype.animate=function(k,o){return A.call(this,k,{...o,duration:o.duration*0.3,delay:(o.delay||0)*0.3});};});
 await p.reload({waitUntil:'networkidle0'});await sleep(1200);
 const q=(f,...a)=>p.evaluate(f,...a);
 await q(()=>document.querySelector('[data-kid-game="balonky"]').click());await sleep(300);
 await q(()=>document.querySelector('[data-kid-balloon][data-correct]').click());
 await sleep(2600); // starý balónek by „uletěl“ kolem 2,1–2,6 s, nové kolo běží od 0,9 s a jeho balónky ještě letí
 R.round=await q(()=>+document.querySelector('[data-kid-balloon-game] [role=progressbar]').getAttribute('aria-valuenow'));
 if(R.round!==1) fail('přeskočené kolo');
 // v novém kole jde chytit správný balónek
 await q(()=>document.querySelector('[data-kid-balloon][data-correct]').click());await sleep(1100);
 R.after=await q(()=>+document.querySelector('[data-kid-balloon-game] [role=progressbar]').getAttribute('aria-valuenow'));
 if(R.after!==2) fail('zaseknuté kolo');
 console.log('BALLOONSKIP',JSON.stringify(R));
};
