module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 await p.reload({waitUntil:'networkidle0'}); await sleep(1500);
 const r=await p.evaluate(()=>{
  const issues=[]; const lids=new Set(); const exids=new Set();
  const chk=(l,gen)=>{
   for(const e of l.exercises){
    if(exids.has(e.id)) issues.push('dup ex id '+e.id); exids.add(e.id);
    const corr=e.tiles.filter(t=>!/-d-\d+$/.test(t.id)); const dis=e.tiles.filter(t=>/-d-\d+$/.test(t.id));
    const ct=corr.map(t=>t.text);
    if(ct.slice().sort().join('|')!==e.correctGerman.slice().sort().join('|')) issues.push(`${l.id} ${e.id} tiles≠correct: ${ct.join(' ')} / ${e.correctGerman.join(' ')}`);
    for(const d of dis) if(ct.includes(d.text)) issues.push(`${l.id} distractor=correct "${d.text}" | ${e.czechPrompt}`);
    if(new Set(dis.map(d=>d.text)).size!==dis.length) issues.push(`${l.id} dup distractors | ${e.czechPrompt}`);
    if(!e.czechPrompt||!e.czechPrompt.trim()) issues.push(`${l.id} ${e.id} empty prompt`);
    if(!corr.some(t=>t.pos==='verb')) issues.push(`${l.id} no verb | ${e.czechPrompt} | ${ct.join(' ')}`);
    if(e.tiles.some(t=>!t.text||!t.text.trim())) issues.push(`${l.id} empty tile | ${e.czechPrompt}`);
    if(/\s{2,}|^\s|\s$/.test(ct.join('|'))) issues.push(`${l.id} whitespace tile | ${ct.join('|')}`);
   }
  };
  for(const l of LESSONS_DATA){ if(lids.has(l.id)) issues.push('dup lesson id '+l.id); lids.add(l.id); if(!l.exercises.length) issues.push('empty lesson '+l.id); chk(l); }
  let gen=0;
  if(typeof buildGeneratedLesson==='function') for(const s of SECTIONS_DATA) for(let n=1;n<=25;n++){ const g=buildGeneratedLesson(`gen-${s.id}-${n}`); if(g){gen++; exids.clear(); chk(g,true);} }
  const intro=typeof LEVEL_INTROS==='object'?Object.keys(LEVEL_INTROS).filter(k=>!lids.has(k)):[];
  return {course:ACTIVE_COURSE,lessons:LESSONS_DATA.length,ex:LESSONS_DATA.reduce((a,l)=>a+l.exercises.length,0),gen,introOrphans:intro,issues:issues.slice(0,60),n:issues.length};
 });
 console.log('DATA',JSON.stringify(r,null,1));
 if(r.n!==0||r.introOrphans.length||!r.lessons||!r.gen) throw new Error('DATA FAIL '+JSON.stringify({n:r.n,introOrphans:r.introOrphans,lessons:r.lessons,gen:r.gen,issues:r.issues.slice(0,5)}));
};
