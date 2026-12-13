module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 await p.setViewport({width:1280,height:900}); await p.reload({waitUntil:'networkidle0'}); await sleep(2200);
 await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.startsWith('Teď ne')); if(b) b.click();}); await sleep(300);
 await p.evaluate(()=>{const b=[...document.querySelectorAll('button[title]')].find(x=>!x.disabled && /^1\. /.test(x.title)); b&&b.click();}); await sleep(1500);
 await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.includes('Rozumím, začít')); if(b) b.click();}); await sleep(800);
 const t=await p.evaluate(()=>document.body.innerText);
 const R={legend:[/RODY ČLENŮ/i.test(t), /Slovesa \(2\. místo\)/.test(t)]};
 console.log('LEG', JSON.stringify(R.legend));
 // CSV escape check
 const r=await p.evaluate(()=>{let captured=''; const B=window.Blob; window.Blob=function(parts,o){captured=parts.join('');return new B(parts,o)}; quizExportCsv({title:'T',code:'123456',questions:[{p:'a',o:['x','y'],c:0,t:20}]},{players:[{rank:1,nick:'=HYPERLINK("x")',correct:1,score:10,finished:true,answered:1},{rank:2,nick:'Eva',correct:0,score:0,finished:true,answered:1}]}); window.Blob=B; return captured;}).catch(e=>'ERR '+e.message);
 console.log('CSV', JSON.stringify(r));
 // vzorec z přezdívky se v CSV neprovede: buňka začíná apostrofem; BOM kvůli Excelu
 R.csv=[r.startsWith('\ufeff'), r.includes(`"'=HYPERLINK(""x"")"`), r.includes('2;Eva;0/1;0;hotovo')];
 if([...R.legend,...R.csv].includes(false)) throw new Error('LEG FAIL '+JSON.stringify(R));
};
