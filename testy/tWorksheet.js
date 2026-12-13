// Pracovní list k tisku: odkaz ?pracovni-listy=zviratka jen pro přihlášené (Q=?pracovni-listy=zviratka; s LOGGEDOUT=1 se list neukáže)
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};const chk=(n,c)=>{R[n]=!!c;};
 const q=(f,...a)=>p.evaluate(f,...a);await sleep(800);
 if(process.env.LOGGEDOUT){chk('noWorksheetLoggedOut',await q(()=>!document.querySelector('[data-worksheet]')&&!document.querySelector('[data-ws-link]')&&!!document.querySelector('input[type=password]')));
  console.log('WORKSHEET',JSON.stringify(R));if(!R.noWorksheetLoggedOut)throw new Error('WORKSHEET FAIL loggedOut');return;}
 const read=()=>q(()=>({title:document.querySelector('.ws-page h1')?.textContent,pics:[...document.querySelectorAll('[data-ws-pic]')].map(x=>x.dataset.wsPic),words:[...document.querySelectorAll('[data-ws-word]')].map(x=>x.dataset.wsWord),
  circ:[...document.querySelectorAll('[data-ws-circle]')].map(x=>({w:x.dataset.wsCircle,o:[...x.querySelectorAll('.ws-opts span')].map(s=>s.textContent)})),svg:document.querySelectorAll('.ws-page svg').length}));
 let s=await read();
 chk('title',s.title==='Zvířátka');
 chk('six',s.pics.length===6&&s.words.length===6&&[...s.pics].sort().join()===[...s.words].sort().join());
 chk('shuffled',s.pics.every((w,i)=>w!==s.words[i]));
 chk('circle',s.circ.length===2&&s.circ.every(c=>c.o.length===3&&c.o.includes(c.w)&&new Set(c.o).size===3));
 chk('pictures',s.svg>=8);
 await q(()=>{const sel=document.querySelector('[aria-label="Téma pracovního listu"]');const set=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value').set;set.call(sel,'protiklady');sel.dispatchEvent(new Event('change',{bubbles:true}))});await sleep(200);
 s=await read(); chk('switchTopic',s.title==='Protiklady'&&s.pics.length===6);
 chk('neverNextToOwn',await q(()=>{const t=KID_ASSIGNABLE_TOPICS;for(let s=1;s<=500;s++){for(const n of [4,6]){const d=buildKidWs(n===6?'spoj':'mix',t[s%t.length].words,seededRandom(s));if(d.match.left.some((w,i)=>w===d.match.right[i]))return false;}}return true}));
 const kind=async k=>{await q(k=>document.querySelector('[data-ws-kind="'+k+'"]').click(),k);await sleep(200);};
 await kind('pismeno');
 chk('pismeno',await q(()=>{const g=[...document.querySelectorAll('[data-ws-gap]')];return g.length===8&&g.every(x=>{const w=x.dataset.wsGap,sh=x.querySelector('.ws-gapword').textContent.replace(/ /g,'');return /^[a-z]$/i.test(x.dataset.wsLetter)&&sh.replace('_',x.dataset.wsLetter)===w.replace(/ /g,'')})}));
 await kind('osmismerka');
 chk('osmismerka',await q(()=>{const rows=[...document.querySelectorAll('.ws-table tr')].map(r=>[...r.children].map(td=>td.textContent).join(''));const cols=rows[0].split('').map((_,x)=>rows.map(r=>r[x]).join(''));
  const f=[...document.querySelectorAll('[data-ws-find]')].map(x=>x.dataset.wsFind.toUpperCase().replace(/[^A-Z]/g,''));return rows.length===10&&f.length>=6&&f.every(w=>rows.some(r=>r.includes(w))||cols.some(c=>c.includes(w)))}));
 await kind('napis');
 chk('napis',await q(()=>{const w=[...document.querySelectorAll('[data-ws-write]')].map(x=>x.dataset.wsWrite).sort().join();const b=[...document.querySelectorAll('[data-ws-ex="napis"] .ws-bank .ws-chip')].map(x=>x.textContent).sort().join();return w===b&&w.split(',').length===8}));
 await kind('mix'); chk('mix',await q(()=>!!document.querySelector('[data-ws-ex="spoj"]')&&!!document.querySelector('[data-ws-ex="pismeno"]')));
 // vlastní list
 await q(()=>document.querySelector('[data-ws-mode="vlastni"]').click());await sleep(200);
 chk('ownEmpty',await q(()=>!!document.querySelector('[data-ws-empty]')&&!document.querySelector('.ws-page')));
 await q(()=>document.querySelectorAll('.ws-pick details').forEach(d=>d.open=true));
 for(const k of ['zviratka|dog','barvy|red','protiklady|big','zima|Christmas tree','tvary|circle']) await q(k=>document.querySelector('[data-ws-word-pick="'+k+'"]').click(),k);
 await p.type('[aria-label="Nadpis vlastního listu"]','Opakování na pátek');await kind('napis');
 chk('own',await q(()=>document.querySelector('.ws-page h1').textContent==='Opakování na pátek'&&[...document.querySelectorAll('[data-ws-write]')].map(x=>x.dataset.wsWrite).sort().join()==='Christmas tree,big,circle,dog,red'));
 await kind('pismeno');
 chk('longWordFits',await q(()=>{const g=[...document.querySelectorAll('[data-ws-gap]')];const pg=document.querySelector('.ws-page').getBoundingClientRect();return g.some(x=>x.dataset.wsGap==='Christmas tree')&&g.every(x=>x.querySelector('.ws-gapword').getBoundingClientRect().right<=pg.right-5)}));
 await kind('napis');
 for(const k of ['barvy|orange','ovoce|orange']) await q(k=>document.querySelector('[data-ws-word-pick="'+k+'"]').click(),k);await sleep(200);
 chk('ownDedupe',await q(()=>{const w=[...document.querySelectorAll('[data-ws-write]')].map(x=>x.dataset.wsWrite);return w.length===6&&w.filter(x=>x==='orange').length===1}));
 // pro starší (kurz de v testu)
 await q(()=>document.querySelector('[data-ws-mode="starsi"]').click());await sleep(400);
 const older=()=>q(()=>({ex:[...document.querySelectorAll('[data-ws-task-ex]')].map(x=>x.dataset.wsTaskEx),abc:[...document.querySelectorAll('[data-ws-task-ex="vyber"] .ws-abc')].map(x=>x.children.length),key:!!document.querySelector('[data-ws-key]'),
   keyAbc:[...document.querySelectorAll('[data-ws-key] ol')][0]?[...[...document.querySelectorAll('[data-ws-key] ol')][0].children].map(li=>li.textContent):[]}));
 let o=await older();
 chk('olderLesson',o.ex.join()==='vyber,poradi,cz2x'&&o.abc.length>=5&&o.abc.every(n=>n===3)&&o.key&&o.keyAbc.every(t=>/^[abc]\) \S/.test(t)));
 await q(()=>{const s=document.querySelector('[aria-label="Z čeho list složit"]');const set=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value').set;set.call(s,'maturita');s.dispatchEvent(new Event('change',{bubbles:true}))});await sleep(400);
 o=await older(); chk('maturita',o.ex.join()==='vyber,doplnit,poradi,cz2x'&&o.abc.length===10&&/maturit/.test(await q(()=>document.querySelector('.ws-sheet h1').textContent)));
 await q(()=>{const s=document.querySelector('[aria-label="Z čeho list složit"]');const set=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value').set;set.call(s,'vlastni');s.dispatchEvent(new Event('change',{bubbles:true}))});await sleep(200);
 await p.type('[aria-label="Vlastní slova a věty"]','der Hund = pes\ndie Katze = kočka\ndas Haus = dům\nWie geht es dir?\nIch trinke gern Tee = Rád piju čaj\nWir lernen heute Deutsch = Dnes se učíme německy');await sleep(300);
 o=await older(); chk('olderOwn',o.ex.join()==='poradi,cz2x'&&await q(()=>[...document.querySelectorAll('[data-ws-key] li')].some(li=>li.textContent==='Ich trinke gern Tee.')&&[...document.querySelectorAll('[data-ws-key] li')].some(li=>li.textContent==='Wie geht es dir?')));
 await q(()=>document.querySelector('[data-ws-mode="nase"]').click());await sleep(200);
 await q(()=>{window.__printed=0;window.print=()=>{window.__printed++}});
 await q(()=>document.querySelector('[data-ws-print]').click()); chk('print',await q(()=>window.__printed===1));
 await p.emulateMediaType('print'); chk('toolsHiddenInPrint',await q(()=>getComputedStyle(document.querySelector('.ws-tools')).display==='none')); await p.emulateMediaType(null);
 await q(()=>[...document.querySelectorAll('button')].find(b=>b.textContent.includes('Zpět')).click());await sleep(800);
 chk('backToApp',await q(()=>!document.querySelector('[data-worksheet]')&&!location.search.includes('pracovni')&&/Cesta/.test(document.body.innerText)));
 console.log('WORKSHEET',JSON.stringify(R));
 const bad=Object.keys(R).filter(x=>!R[x]); if(bad.length) throw new Error('WORKSHEET FAIL '+bad.join(','));
};
