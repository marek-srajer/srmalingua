const all=require('./tTap.js');
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 await p.evaluate(()=>localStorage.setItem('srma_course','en'));await p.reload({waitUntil:'networkidle0'});await sleep(1500);
 const n=await p.evaluate(()=>({nodes:document.querySelectorAll('button.sl-node').length, idx:LESSONS_DATA.findIndex(l=>l.id==='en41'), t:document.body.innerText.includes('Smíšené')||document.body.innerText.includes('smíšené')}));
 console.log('EN', JSON.stringify(n));
 if(!n.nodes||n.idx<0||!n.t) throw new Error('TAPEN FAIL '+JSON.stringify(n));
 await all(p);
};
