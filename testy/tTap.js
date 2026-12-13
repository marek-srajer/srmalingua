module.exports=async(p)=>{
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const click=async(txt,exact)=>p.evaluate((t,e)=>{const bs=[...document.querySelectorAll('button')].filter(x=>(e?x.textContent.trim()===t:x.textContent.includes(t))&&!x.disabled&&x.offsetParent);const b=bs[bs.length-1];if(b){b.click();return true}return false},txt,exact);
 await p.evaluate((n)=>{const el=[...document.querySelectorAll("button")].filter(b=>b.classList.contains("sl-node")&&!b.disabled)[n]; el&&el.click();}, Number(process.env.LVLS||0)); await sleep(500);
 await click('Rozumím, začít',false); await sleep(400);
 if(await p.evaluate(()=>document.body.innerText.includes('Nemohu teď poslouchat'))){await click('Nemohu teď poslouchat');await sleep(300);}
 const words=await p.evaluate(()=>{const t=document.body.innerText;const all=LESSONS_DATA.flatMap(l=>l.exercises);return all.filter(e=>t.includes(e.czechPrompt)).sort((a,b)=>b.czechPrompt.length-a.czechPrompt.length)[0].correctGerman});
 // wrong order first -> error panel
 for (const w of [...words].reverse()) {await click(w,true);await sleep(40);}
 await click('Zkontrolovat'); await sleep(300);
 const res=[];
 for (const w of words){ await click(w,true); await sleep(100); const t=await p.evaluate(()=>{const i=document.body.innerText;const k=i.toLowerCase().indexOf("klepni na slovo");return k<0?"NOPANEL":i.slice(k,k+400).split("\n").filter(x=>/=|Tohle slovo/.test(x)).join(" | ")});res.push(w+' → '+t); }
 console.log(res.join('\n'));
 // po chybě klepnutí na každé slovo ukáže jeho překlad („slovo = překlad“)
 if(!words.length||res.some(x=>!/ → .*=/.test(x))) throw new Error('TAP FAIL '+JSON.stringify(res));
};
