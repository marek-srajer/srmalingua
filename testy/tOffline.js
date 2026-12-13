// Offline: oznámení „Jsi offline“, neuložený postup se při skrytí stránky neztratí a po návratu sítě se hned uloží
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};
 const fail=m=>{throw new Error('OFFLINE FAIL '+m+' '+JSON.stringify(R))};
 const saves=[];let off=false;global.apiHook=async(u,r)=>{if(u.pathname.includes('progress.php')&&r.method()==='POST'){if(off)return {status:503,body:{ok:false}};saves.push(1);return {ok:true};}return null;};
 await p.reload({waitUntil:'networkidle0'}); await sleep(1200);
 const q=(f,...a)=>p.evaluate(f,...a);
 await p.setOfflineMode(true); off=true; await sleep(300);
 R.banner=await q(()=>!!document.querySelector('[data-offline]'));
 if(!R.banner) fail('oznámení');
 const before=saves.length;
 await q(()=>scheduleProgressSave(hydrateUserAccount({id:'u-off',username:'Off'}),0)); await sleep(800);
 // přepnutí do jiné aplikace (skrytí stránky) nesmí postup zahodit
 await q(()=>flushProgressSave()); await sleep(200);
 R.pending=await q(()=>hasUnsavedProgress());
 if(!R.pending) fail('postup se zahodil');
 off=false; await p.setOfflineMode(false); await sleep(1500);
 R.saved=saves.length>before; R.banner2=await q(()=>!!document.querySelector('[data-offline]'));
 R.pending2=await q(()=>hasUnsavedProgress());
 if(!R.saved||R.banner2||R.pending2) fail('po návratu sítě');
 console.log('OFFLINE',JSON.stringify(R));
};
