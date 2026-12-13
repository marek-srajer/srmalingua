// Dětské obrázky a obsah (angličtina): každý obrázek existuje, SVG je bezpečné, témata mají 6–10 slov
module.exports=async(p)=>{
 const R=await p.evaluate(()=>{
  const bad=[];const f=(m)=>bad.push(m);
  if(typeof KID_PICS==='undefined'||typeof KIDS_COURSES==='undefined'){return ['KID_PICS/KIDS_COURSES nejsou definované'];}
  const dpa=new DOMParser();
  if(Object.values(KID_PICS).join('').length>=140000)f('KID_PICS celkem příliš velké');
  const en=KIDS_COURSES.en;
  if(!en)return ['chybí KIDS_COURSES.en'];
  if(en.speech!=='en-GB')f('speech '+en.speech);
  const want='zviratka,barvy,ovoce,cisla,skola,rodina,jidlo,obleceni,telo,hracky,pocasi,doma,zoo,doprava,pocity,cinnosti,priroda,zelenina,cisla2,tvary,zima,povolani';
  if(en.topics.map(t=>t.id).join()!==want)f('pořadí témat '+en.topics.map(t=>t.id).join());
  if(typeof KID_LESSONS_PER_TOPIC==='undefined'||KID_LESSONS_PER_TOPIC!==3)f('KID_LESSONS_PER_TOPIC');
  if(typeof KID_TASKS_PER_LESSON==='undefined'||KID_TASKS_PER_LESSON!==6)f('KID_TASKS_PER_LESSON');
  en.topics.forEach(t=>{
   if(!KID_PICS[t.pic])f('téma '+t.id+' bez obrázku '+t.pic);
   if(t.words.length<6||t.words.length>10)f('téma '+t.id+' má '+t.words.length+' slov');
   const seen={};
   t.words.forEach(w=>{
    if(!KID_PICS[w.pic])f('slovo '+w.word+' bez obrázku '+w.pic);
    if(seen[w.word])f('duplicitní slovo '+t.id+'/'+w.word);seen[w.word]=1;
    if(!w.cz)f('chybí cz u '+w.word);
    else if(KID_PICS[w.pic]){const l=dpa.parseFromString(KID_PICS[w.pic],'image/svg+xml').documentElement.getAttribute('aria-label');if(l!==w.cz)f('popisek obrázku '+w.pic+' ('+l+') != cz '+w.cz);}
   });
  });
  const dp=new DOMParser();
  Object.keys(KID_PICS).forEach(k=>{
   const s=KID_PICS[k];
   if(s.length>=1600)f(k+' je dlouhý ('+s.length+')');
   const d=dp.parseFromString(s,'image/svg+xml');
   if(d.querySelector('parsererror')){f(k+' nejde parsovat');return;}
   const r=d.documentElement;
   if(r.getAttribute('viewBox')!=='0 0 120 120')f(k+' viewBox');
   if(r.getAttribute('xmlns')!=='http://www.w3.org/2000/svg')f(k+' xmlns');
   if(r.getAttribute('role')!=='img'||!r.getAttribute('aria-label'))f(k+' role/aria-label');
   if(d.querySelector('script'))f(k+' script');
   if(d.querySelector('text'))f(k+' text');
   d.querySelectorAll('*').forEach(e=>[...e.attributes].forEach(a=>{if(/^on/i.test(a.name))f(k+' atribut '+a.name);if(/href/i.test(a.name))f(k+' href');}));
  });
  return bad;
 });
 console.log('kidsContent problémy:',JSON.stringify(R));
 if(R.length)throw new Error('tKidsContent: '+R.join('; '));
};
