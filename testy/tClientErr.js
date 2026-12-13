// Anonymní hlášení chyb: chyba v aplikaci se pošle na api/clienterr.php (s X-SRMA-Request, bez cookie), stejná jen jednou, nejvýš 5 za načtení
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};
 const fail=m=>{throw new Error('CLIENTERR FAIL '+m+' '+JSON.stringify(R))};
 const sent=[];
 global.apiHook=async(u,r)=>{if(u.pathname.includes('clienterr.php')){sent.push({body:JSON.parse(r.postData()||'{}'),hdr:r.headers()['x-srma-request']});return {ok:true};}return null;};
 await p.reload({waitUntil:'networkidle0'});await sleep(800);
 // cizí skript: „Script error.“ se nehlásí (zkouší se jako první, dokud není vyčerpaný strop 5 hlášení)
 await p.evaluate(()=>{setTimeout(()=>{throw new Error('cizí')},0)});await sleep(300);
 if(sent.length) fail('cizí chyba se nahlásila');
 // chyby musí vzniknout ve skriptu z našeho webu (z cizího původu prohlížeč pošle jen „Script error.“, ten se nehlásí)
 const fs=require('fs');fs.writeFileSync(__dirname+'/chyba-test.js',"for(let i=0;i<3;i++)setTimeout(()=>{throw new Error('Testovací chyba A')},0);setTimeout(()=>{throw new Error('Testovací chyba B')},0);for(let i=0;i<8;i++)setTimeout(()=>{throw new Error('Další chyba '+i)},5);Promise.reject(new Error('Failed to fetch'));");
 await p.evaluate(()=>{const s=document.createElement('script');s.src='chyba-test.js';document.head.appendChild(s);});
 await sleep(900);fs.unlinkSync(__dirname+'/chyba-test.js');
 R.n=sent.length;R.first=sent[0]&&sent[0].body;
 if(!sent.length) fail('nic neodešlo');
 if(sent[0].hdr!=='1') fail('chybí X-SRMA-Request');
 if(!/Testovací chyba A/.test(sent[0].body.m)) fail('text');
 if(sent.filter(s=>/chyba A/.test(s.body.m)).length!==1) fail('stejná chyba vícekrát');
 if(sent.length!==5) fail('strop 5');
 if(sent.some(s=>/Failed to fetch/.test(s.body.m))) fail('chyba sítě se nemá hlásit');
 if(!('v' in sent[0].body)||/^https?:/.test(sent[0].body.s)) R.note='s obsahuje doménu (server ji ořízne)';
 console.log('CLIENTERR',JSON.stringify(R));global.apiHook=null;
};
