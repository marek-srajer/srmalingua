// Ukázka na úvodní stránce (LOGGEDOUT=1): vrácení prvního slova nechá prázdné místo, další kartička se vloží tam
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};
 const fail=m=>{throw new Error('GAPDEMO FAIL '+m+' '+JSON.stringify(R))};
 global.apiHook=async(u,r)=>(u.pathname.includes('stats.php')?{ok:true}:null);
 const q=(f,...a)=>p.evaluate(f,...a);
 await q(()=>{window.speechSynthesis&&(window.speechSynthesis.speak=()=>{})});
 const correct=await q(()=>DEMO_SENTENCES[ACTIVE_COURSE in DEMO_SENTENCES?ACTIVE_COURSE:'de'].correct);
 const bank=w=>q(w=>{const b=[...document.querySelectorAll('[data-demo] .flex.flex-wrap.gap-2.mb-4 button')].find(x=>x.textContent===w);b&&b.click();return !!b},w);
 const answer=()=>q(()=>[...document.querySelectorAll('[data-demo] .min-h-\\[60px\\] > *')].map(x=>x.hasAttribute('data-gap')?'_':x.textContent));
 R.empty=await q(()=>[...document.querySelectorAll('[data-demo] .flex.flex-wrap.gap-2.mb-4 button')].filter(b=>!b.textContent.trim()).length);
 if(R.empty) fail('prázdná kartička v ukázce');
 for(const w of correct){if(!await bank(w))fail('kartička '+w);await sleep(60);}
 await q(()=>document.querySelector('[data-demo] .min-h-\\[60px\\] button').click()); await sleep(150);
 R.gap=await answer();
 if(R.gap[0]!=='_'||R.gap.length!==correct.length) fail('prázdné místo');
 await bank(correct[0]); await sleep(150);
 R.filled=await answer();
 if(JSON.stringify(R.filled)!==JSON.stringify(correct)) fail('vložení do mezery');
 await q(()=>[...document.querySelectorAll('[data-demo] button')].find(b=>/Zkontrolovat/.test(b.textContent)).click()); await sleep(300);
 if(!/Správně/.test(await q(()=>document.querySelector('[data-demo]').innerText))) fail('kontrola');
 console.log('GAPDEMO',JSON.stringify(R));
};
