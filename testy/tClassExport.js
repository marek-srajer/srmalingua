// Výsledky třídy pro Excel (classResultsCsv v app/04b-skolni-tridy.tsx): BOM, středníky, týdny, dětská témata, ochrana proti vzorcům
module.exports=async(p)=>{const R={};const chk=(n,c)=>{R[n]=!!c;};
 const o=await p.evaluate(()=>{
  const adult=classResultsCsv({name:'2.B',course:'de',task:{title:'L1'},quiz:null},[
   {id:1,name:'Anna',xp:120,streak:3,last:'2026-11-25',lessons:7,taskDone:true,weeks:[{lessons:0,xp:0},{lessons:1,xp:20},{lessons:0,xp:0},{lessons:2,xp:40}]},
   {id:2,name:'=HYPERLINK("x")',xp:0,streak:0,last:'',lessons:0,taskDone:false,weeks:[{lessons:0,xp:0},{lessons:0,xp:0},{lessons:0,xp:0},{lessons:0,xp:0}]}]);
  const kids=classResultsCsv({name:'Malí',course:'en-deti',quiz:{title:'Q'}},[{id:3,name:'Ája',grade:'2. třída',stars:9,xp:0,streak:0,last:'',lessons:0,taskDone:false,quizDone:true,topics:{zviratka:3,protiklady:1}}]);
  return {adult,kids};});
 const a=o.adult.split('\r\n');
 chk('bom',o.adult.charCodeAt(0)===0xFEFF);
 chk('head',a[0].includes('"Žák";"XP";"Série";"Lekcí";"Naposledy";"Lekce před 3 týdny";"XP před 3 týdny"')&&a[0].endsWith('"Úkol";"Kvíz"'));
 chk('row',a[1]==='"Anna";"120";"3";"7";"25. 11. 2026";"0";"0";"1";"20";"0";"0";"2";"40";"splněno";""');
 chk('noFormula',a[2].startsWith('"\'=HYPERLINK(""x"")"'));
 const k=o.kids.split('\r\n');
 chk('kids',k[0].includes('"Přezdívka";"Ročník";"Hvězdičky"')&&k[0].includes('"Protiklady"')&&k[1].startsWith('"Ája";"2. třída";"9";')&&k[1].includes('"3/3"')&&k[1].endsWith('"splněno"'));
 console.log('CLASSEXPORT',JSON.stringify(R));
 const bad=Object.keys(R).filter(x=>!R[x]); if(bad.length) throw new Error('CLASSEXPORT FAIL '+bad.join(','));
};
