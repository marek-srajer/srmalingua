// Admin karta: řádek „Průběh“ z dat steps; bez steps (starý server) se karta vykreslí bez chyby
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const pe=[]; p.on('pageerror',e=>pe.push(e.message));
 let withSteps=true;
 global.apiHook=async(u,r)=>{
  if(u.pathname.includes('stats.php')&&r.method()==='GET'){
   const b={ok:true,days:30,rows:[{lesson:'l1',starts:13,completes:1},{lesson:'en-en1',starts:5,completes:4}],starts:18,completes:5,funnel:{guest:0,guest_done:0,guest_reg:0}};
   if(withSteps) b.steps=[{lesson:'l1',step:1,hits:11},{lesson:'l1',step:2,hits:9},{lesson:'l1',step:0,hits:3}];
   return b;}
  return null;};
 const open=async()=>{await p.reload({waitUntil:'networkidle0'}); await sleep(1800);
  await p.evaluate(()=>{const b=[...document.querySelectorAll('aside button, nav button, button')].find(x=>/^\s*Profil/.test(x.textContent));b&&b.click();}); await sleep(1500);};
 const card=()=>p.evaluate(()=>document.querySelector('[data-lesson-steps]')?.innerText.replace(/\s+/g,' ')||'');
 const table=()=>p.evaluate(()=>/Úroveň/.test(document.body.innerText)&&/Spuštěno/.test(document.body.innerText));
 await p.setViewport({width:1280,height:900});
 await open(); const R={with:await card(), tableWith:await table()};
 withSteps=false; await open(); R.without=await card(); R.tableWithout=await table();
 R.ok=[/1→11/.test(R.with),/2→9/.test(R.with),/srdíčka 3/.test(R.with),/spuštěno 13/.test(R.with),/dokončeno 1/.test(R.with),!/en1/.test(R.with),R.tableWith,R.tableWithout,R.without==='',pe.length===0];
 console.log('STEPSADMIN',JSON.stringify(R));
 if(R.ok.includes(false)) throw new Error('STEPSADMIN FAIL '+JSON.stringify(R.ok));
};
