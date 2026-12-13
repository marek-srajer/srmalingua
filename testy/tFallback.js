// Nouzová obrazovka: když se app.js nestáhne, ukáže se chyba s tlačítkem, které stránku znovu načte (pod produkčním CSP)
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 global.fileHook=u=>u.pathname==='/app.js'?{status:404,body:''}:null;
 await p.reload({waitUntil:'networkidle0'}); await sleep(1200);
 const R={};
 const txt=()=>p.evaluate(()=>document.body.innerText);
 R.fallback=/Aplikace se nenačetla/.test(await txt());
 R.detail=/Soubor app\.js se nepodařilo stáhnout/.test(await txt());
 R.buttons=await p.evaluate(()=>[...document.querySelectorAll('#root button')].map(b=>b.textContent.trim()));
 global.fileHook=null;
 await Promise.all([p.waitForNavigation({waitUntil:'networkidle0'}).catch(()=>null), p.evaluate(()=>{const b=[...document.querySelectorAll('#root button')].find(x=>/Zkusit znovu načíst/.test(x.textContent));b&&b.click();})]);
 await sleep(1500);
 R.recovered=!/Aplikace se nenačetla/.test(await txt()) && await p.evaluate(()=>!document.getElementById('srma-boot-loader'));
 R.ok=[R.fallback,R.detail,R.buttons.length===2,R.recovered];
 console.log('FALLBACK',JSON.stringify(R));
 if(R.ok.includes(false)) throw new Error('FALLBACK FAIL '+JSON.stringify(R.ok));
};
