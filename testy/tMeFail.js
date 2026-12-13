module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const out={};
 for(const mode of ['500','503']){
  global.apiHook=async(u,r)=>{ if(u.pathname.includes('auth.php')&&u.search.includes('action=me')){ if(mode==='500') return {status:500,body:{ok:false,error:'Databáze je přetížená.'}}; return {status:503,body:{ok:false,error:'Služba je dočasně nedostupná.'}}; } return null;};
  // aplikace zkouší me ještě 2× (po 1,5 s a 4 s, RETRY_MS v 07-aplikace.tsx), pak ukáže přihlášení
  await p.reload({waitUntil:'networkidle0'}).catch(()=>{}); await sleep(7500);
  out[mode]=await p.evaluate(()=>({loginScreen:!!document.getElementById('auth-form-card'), text:document.body.innerText.slice(0,120)}));
 }
 console.log('MEFAIL',JSON.stringify(out));
 if(!out['500'].loginScreen||!out['503'].loginScreen) throw new Error('MEFAIL FAIL '+JSON.stringify(out));
};
