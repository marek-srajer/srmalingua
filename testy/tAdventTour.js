// Mobil: dnešní adventní okénko nesmí vyskočit přes nabídku návodu ani přes běžící návod; po zavření návodu se ukáže.
// Spouštět s TOURDONE= TOURV=0 (nový uživatel, nabídne se návod).
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};
 const q=(f,...a)=>p.evaluate(f,...a);
 await p.setViewport({width:390,height:844});
 await p.evaluateOnNewDocument(()=>{window.__SRMA_ADVENT_DATE='2026-12-03';try{localStorage.removeItem('srma_advent_pop')}catch(e){}});
 await p.reload({waitUntil:'networkidle0'}); await sleep(3000);
 const ask=()=>q(()=>!!document.querySelector('[data-adv-ask]'));
 R.offer=await q(()=>/Chceš krátký návod\?/.test(document.body.innerText));
 R.noPopOffer=!(await ask());
 await q(()=>{const b=[...document.querySelectorAll('button')].find(x=>/^(Ukázat|Ano|Spustit)/.test(x.textContent.trim()));b&&b.click()}); await sleep(3000);
 R.tour=await q(()=>/Vítej v SrmaLingua|Tvoje cesta/.test(document.body.innerText));
 R.noPopTour=!(await ask());
 await q(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()==='Přeskočit');b&&b.click()}); await sleep(2500);
 R.popAfter=await ask();
 console.log('ADVENTTOUR',JSON.stringify(R));
 const bad=Object.keys(R).filter(k=>!R[k]); if(bad.length) throw new Error('ADVENTTOUR FAIL '+bad.join(','));
};
