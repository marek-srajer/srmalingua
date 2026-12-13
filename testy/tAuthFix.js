module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const R={}; const reqs=[];
 // A) přihlášení jménem + heslo s mezerou se posílá beze změny
 global.apiHook=async(u,r)=>{ if(u.pathname.includes('auth.php')&&r.method()==='POST'){reqs.push([u.search,JSON.parse(r.postData()||'{}')]); return {status:401,body:{ok:false,error:'x'}};} if(u.search.includes('action=me')) return {status:200,body:{ok:true,user:null}}; return null;};
 await p.reload({waitUntil:'networkidle0'}); await sleep(1200);
 const ins=await p.$$('#auth-form-card input'); await ins[0].type('Admin'); await ins[1].type('heslo1234 ');
 R.attrs=await p.evaluate(()=>[...document.querySelectorAll('#auth-form-card input')].map(i=>i.type+'/'+i.autocomplete));
 await p.evaluate(()=>[...document.querySelectorAll('#auth-form-card button')].find(b=>b.type==='submit').click()); await sleep(800);
 const lg=reqs.find(x=>x[0].includes('login')); R.loginSent=!!lg; R.pwRaw=lg&&lg[1].password==='heslo1234 ';
 // B) me selže 2× (503), potom vrátí uživatele → aplikace má uživatele přihlášeného
 let n=0; global.apiHook=async(u,r)=>{ if(u.search.includes('action=me')){ n++; if(n<=2) return {status:503,body:{ok:false,error:'Dočasně nedostupné.'}}; return null;} return null;};
 process.env.LOGGEDOUT=''; await p.reload({waitUntil:'networkidle0'}); await sleep(9000);
 R.meCalls=n; R.loggedInAfterRetry=await p.evaluate(()=>!document.getElementById('auth-form-card'));
 console.log('AUTHFIX',JSON.stringify(R));
 if(R.attrs.join()!=='text/username,password/current-password'||!R.loginSent||!R.pwRaw||R.meCalls<3||!R.loggedInAfterRetry) throw new Error('AUTHFIX FAIL '+JSON.stringify(R));
};
