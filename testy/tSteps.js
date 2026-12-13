// Měření průchodu lekcí: krok 1 až po úvodu, srdíčka, restart nepočítá věty znovu
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const base=require('./run3.js.user.json');
 const posts=[];
 global.apiHook=async(u,r)=>{
  if(u.pathname.includes('stats.php')&&r.method()==='POST'){try{posts.push(JSON.parse(r.postData()))}catch(e){} return {ok:true};}
  if(u.pathname.includes('auth.php')&&u.search.includes('me')) return {ok:true,user:{...base,tourDone:true,tourV:4,seenIntros:[],calmMode:false}};
  return null;};
 const click=re=>p.evaluate(s=>{const re=new RegExp(s);const b=[...document.querySelectorAll('button')].find(x=>re.test(x.textContent.trim()));if(b){b.click();return true}return false},re);
 const steps=()=>posts.filter(x=>x.event==='step'||x.event==='hearts');
 await p.setViewport({width:1280,height:900}); await p.reload({waitUntil:'networkidle0'}); await sleep(2000);
 await p.evaluate(()=>{const b=[...document.querySelectorAll('button[title]')].find(x=>!x.disabled && /^1\. /.test(x.title)); b&&b.click();}); await sleep(1500);
 const R={};
 R.beforeIntro=steps().length;
 R.intro=await click('Rozumím, začít'); await sleep(800);
 R.afterIntro=JSON.stringify(steps());
 for(let k=0;k<5;k++){
  const ex=await p.evaluate(()=>{const l=LESSONS_DATA.find(l=>l.id==='l1');const m=document.body.innerText.match(/Věta (\d+)\/(\d+)/);if(!m)return null;const e=l.exercises[Number(m[1])-1];return {corr:e.correctGerman,dis:e.tiles.filter(t=>/-d-/.test(t.id)).map(t=>t.text)};});
  if(!ex) break;
  for(const w of [...ex.corr.slice(0,-1),ex.dis[0]]){await p.evaluate(w=>{const b=[...document.querySelectorAll('button')].reverse().find(x=>x.textContent.trim()===w);b&&b.click();},w);await sleep(120);}
  await click('^Zkontrolovat$'); await sleep(600);
  if(k<4){await click('^(Zkusit znovu|Opravit)'); await sleep(300); await click('^Vymazat$'); await sleep(200);}
 }
 R.heartsModal=await p.evaluate(()=>document.body.innerText.includes('Zkusit lekci znovu'));
 R.afterHearts=JSON.stringify(steps());
 await click('Zkusit lekci znovu'); await sleep(800);
 R.afterRestart=JSON.stringify(steps());
 const s=steps();
 R.ok=[
  R.beforeIntro===0,
  s.filter(x=>x.event==='step'&&x.step===1&&x.lesson==='l1').length===1,
  s.filter(x=>x.event==='hearts'&&x.lesson==='l1').length===1,
  s.every(x=>x.lesson==='l1')
 ];
 console.log('STEPS',JSON.stringify(R));
 if(R.ok.includes(false)) throw new Error('STEPS FAIL '+JSON.stringify(R.ok));
};
