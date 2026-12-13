module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 await p.evaluate(()=>localStorage.setItem('srma_course','es'));await p.reload({waitUntil:'networkidle0'});await sleep(1500);
 const nodes=await p.evaluate(()=>[...document.querySelectorAll('button.sl-node')].map(b=>[b.disabled,b.getAttribute('aria-label')||b.textContent.trim().slice(0,30)]));
 console.log(JSON.stringify(nodes));
 const r=await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Nekonečn/.test(x.textContent)&&!x.disabled);if(b){b.click();return b.textContent.trim().slice(0,60)}return null});
 console.log('clicked',r); await sleep(800); console.log((await p.evaluate(()=>document.body.innerText)).match(/Nekonečná[^\n]*/g));
 // ve španělštině nemá testovací uživatel nic hotového: otevřená je jen 1. lekce,
 // nekonečný trénink (jeden uzel na kapitolu) je zamčený, dokud se nedokončí ruční lekce kapitoly
 const sections=await p.evaluate(()=>SECTIONS_DATA.length);
 const gen=nodes.filter(n=>n[1]==='Zamčeno');
 if(nodes[0][0]!==false||nodes.slice(1).some(n=>!n[0])||gen.length!==sections||r!==null) throw new Error('GENUI FAIL '+JSON.stringify({sections,gen:gen.length,first:nodes[0],clicked:r}));
};
