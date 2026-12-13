module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
// podvržený progress.php: pmode ok/err/auth, pdelay = pomalý server; počítá odeslání a kolik jich běží naráz
global.saves=[];global.pmode='ok';global.pdelay=0;let inflight=0,maxInflight=0;
global.apiHook=async(u,r)=>{if(!(u.pathname.includes('progress.php')&&r.method()==='POST'))return null;
 global.saves.push(r.postData());inflight++;maxInflight=Math.max(maxInflight,inflight);
 if(global.pdelay)await sleep(global.pdelay);inflight--;
 if(global.pmode==='err')return {status:500,body:{ok:false,error:'x'}};
 if(global.pmode==='auth')return {status:401,body:{ok:false,error:'x'}};
 return {ok:true};};
const R={};
const ban=()=>p.evaluate(()=>document.querySelector('[role=status]')?.innerText||'');
const bump=()=>p.evaluate(()=>{const b=[...document.querySelectorAll('header button')].find(x=>x.title&&x.title.includes('Klidný'));b&&b.click();return !!b;});
R.bump=await bump();await sleep(1500);R.ok=[global.saves.length,await ban()];
// burst ordering with slow server: in-flight serialization
global.saves=[];global.pdelay=1500;maxInflight=0;await bump();await sleep(1100);await bump();await sleep(300);await bump();await sleep(1200);
R.inflightAfterFirst=global.saves.length;await sleep(3000);R.burstTotal=global.saves.length;R.maxInflight=maxInflight;global.pdelay=0;
global.saves=[];global.pmode='err';await bump();await sleep(1500);R.errBanner=await ban();global.pmode='ok';await sleep(5000);R.afterRetry=[await ban(),global.saves.length];
global.saves=[];global.pmode='auth';await bump();await sleep(1500);R.authBanner=await ban();
global.pmode='ok';global.saves=[];
// flush on hide
await bump();await sleep(100);await p.evaluate(()=>{Object.defineProperty(document,'visibilityState',{value:'hidden',configurable:true});document.dispatchEvent(new Event('visibilitychange'))});await sleep(300);R.flush=global.saves.length;
console.log('SAVE',JSON.stringify(R));
const ok=[R.bump,R.ok[0]===1&&R.ok[1]==='',R.burstTotal===2&&R.maxInflight===1,/nepodařilo uložit/.test(R.errBanner),R.afterRetry[0]===''&&R.afterRetry[1]>=2,/Přihlášení vypršelo/.test(R.authBanner),R.flush>=1];
if(ok.includes(false))throw new Error('SAVE FAIL '+JSON.stringify(ok)+' '+JSON.stringify(R));
};
