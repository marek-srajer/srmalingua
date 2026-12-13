// Smazání odehrané hry: tlačítko v seznamu „Odehrané kvízy“ i ve výsledcích hry (apiHook, bez serveru)
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const click=async(t)=>p.evaluate((t)=>{const b=[...document.querySelectorAll('button')].reverse().find(x=>x.textContent.includes(t)&&!x.disabled);if(b){b.click();return true}return false},t);
 const txt=()=>p.evaluate(()=>document.body.innerText);
 let games=[{id:7,code:'111111',mode:'self',status:'done',title:'Zvířátka',course:'en-deti',createdAt:'2026-11-20 10:00:00',closesAt:'2026-11-27 10:00:00',players:2},
  {id:8,code:'222222',mode:'self',status:'done',title:'Barvy',course:'en',createdAt:'2026-11-21 10:00:00',closesAt:'2026-11-28 10:00:00',players:1}];
 const dels=[];
 global.apiHook=async(u,r)=>{ if(!u.pathname.includes('quiz.php'))return null;
  if(u.search.includes('action=mine'))return{status:200,body:{ok:true,quizzes:[],games}};
  if(u.search.includes('action=host')){const id=Number(new URL(u).searchParams.get('id'));const g=games.find(x=>x.id===id);
   return{status:200,body:{ok:true,game:{...g,level:'A1',questions:[{p:'Co je dog?',o:['pes','kočka'],c:0,t:20}],curQ:0},players:[],stats:{}}};}
  if(u.search.includes('action=delete_game')){const id=JSON.parse(r.postData()).id;dels.push(id);games=games.filter(x=>x.id!==id);return{status:200,body:{ok:true}};}
  return null;};
 await p.reload({waitUntil:'networkidle0'}); await sleep(1200);
 await click('Učitelský profil'); await sleep(800);
 let t=await txt(); const R={};
 R.list=t.includes('Odehrané kvízy')&&t.includes('Zvířátka')&&t.includes('🗑 Smazat výsledky');
 await click('🗑 Smazat výsledky'); await sleep(400);  // reverse() → poslední hra = Barvy
 t=await txt(); R.confirm=t.includes('Smazat hru „Barvy“ i s výsledky žáků? Nejde to vrátit.');
 await click('Zrušit'); await sleep(300); R.cancelNoPost=dels.length===0;
 await click('🗑 Smazat výsledky'); await sleep(300); await click('Potvrdit'); await sleep(800);
 t=await txt(); R.removed=dels.join()==='8'&&!t.includes('Barvy')&&t.includes('Zvířátka');
 // výsledky hry
 await click('Výsledky'); await sleep(800);
 t=await txt(); R.host=/úspěšnost otázek/i.test(t);
 await click('🗑 Smazat výsledky'); await sleep(300);
 t=await txt(); R.confirm2=t.includes('Smazat hru „Zvířátka“ i s výsledky žáků?');
 await click('Potvrdit'); await sleep(900);
 t=await txt(); R.closed=dels.join()==='8,7'&&!/úspěšnost otázek/i.test(t)&&!t.includes('Zvířátka');
 global.apiHook=null;
 console.log('DELUI',JSON.stringify(R));
 if(Object.values(R).includes(false)) throw new Error('DELUI FAIL '+Object.keys(R).filter(k=>!R[k]).join(','));
};
