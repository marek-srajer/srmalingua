// E-mail po pauze v učení (public/api/inactive.php) + přepínač v Profilu + testovací účet bez statistik
const {execFileSync}=require('child_process');const path=require('path');
module.exports=async(p)=>{
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};const chk=(n,c)=>{R[n]=!!c;};
 // 1) logika v PHP
 const php=`require ${JSON.stringify(path.join(__dirname,'..','public','api','inactive.php'))};
 $n='srma_inactive_next';
 echo json_encode([
  'd6'=>$n(0,true,6,0),'d7'=>$n(0,true,7,0),'d8again'=>$n(1,false,8,1),'d29'=>$n(1,false,29,22),
  'd30'=>$n(1,false,30,23),'d30soon'=>$n(1,false,30,10),'after2'=>$n(2,false,90,60),'back'=>$n(2,true,7,60),'old'=>$n(0,true,90,0),
  'm1'=>srma_inactive_mail(1,'de',3,'https://x/unsub?a=1&b=2'),'m2'=>srma_inactive_mail(2,'en',0,'https://x/u'),
  'tok'=>srma_inactive_token('k',5)!==srma_inactive_token('k',6)]);`;
 const o=JSON.parse(execFileSync('php',['-r',php]).toString());
 chk('noMailBefore7',o.d6===0);chk('mail1At7',o.d7===1);chk('noRepeat1',o.d8again===0&&o.d29===0);
 chk('mail2At30',o.d30===2);chk('mail2Gap14',o.d30soon===0);chk('max2',o.after2===0);chk('resetOnReturn',o.back===1);chk('notLongGone',o.old===0);
 chk('mail1Text',/Dobrý den/.test(o.m1[1])&&/němčinu/.test(o.m1[1])&&/3 dokončené lekce/.test(o.m1[1])&&/\?kurz=de/.test(o.m1[1]));
 chk('unsubLink',/Odhlásit odběr/.test(o.m1[1])&&o.m1[1].includes('https://x/unsub?a=1&amp;b=2'));
 chk('mail2Text',/angličtina/.test(o.m2[0])&&/poslední připomínka/.test(o.m2[1])&&!/Naposledy/.test(o.m2[1]));
 chk('tokenPerUser',o.tok===true);
 // 2) přepínač v Profilu se uloží
 let saved=null;const sent=[];
 let normalVisit=0;
 global.apiHook=async(u,r)=>{if(u.pathname.includes('visit.php'))normalVisit++;if(u.pathname.includes('progress.php')&&r.method()==='POST'){try{saved=JSON.parse(r.postData())}catch(e){}}return null;};
 await p.reload({waitUntil:'networkidle0'});await sleep(1200);
 const click=async(t)=>p.evaluate((t)=>{const b=[...document.querySelectorAll('button')].filter(x=>x.textContent.trim().includes(t)&&!x.disabled&&x.offsetParent);if(b[0]){b[0].click();return true}return false},t);
 await click('Profil');await sleep(800);
 const sw=()=>p.evaluate(()=>{const b=document.querySelector('[aria-label="E-mail po pauze v učení"]');return b?b.getAttribute('aria-checked'):null});
 chk('normalVisitCounted',normalVisit>0);
 chk('switchOnByDefault',(await sw())==='true');
 await p.evaluate(()=>document.querySelector('[aria-label="E-mail po pauze v učení"]').click());await sleep(2500);
 const js=JSON.stringify(saved||{});
 chk('switchOff',(await sw())==='false'&&/"inactiveEmail":false/.test(js));
 // 3) testovací účet: žádná návštěva ani statistika lekcí
 const hits=[];
 global.apiHook=async(u,r)=>{
  if((u.pathname.includes('visit.php')&&/"t":"start"/.test(r.postData()||''))||(u.pathname.includes('stats.php')&&r.method()==='POST'))hits.push(u.pathname);
  if(u.pathname.includes('auth.php')&&u.search.includes('me'))return {ok:true,user:{id:'u1',username:'Tester',email:'t@example.com',role:'Uživatel',xp:10,streak:1,completedLessons:[],tourDone:true,tourV:99,testAccount:true}};
  return null;};
 await p.reload({waitUntil:'networkidle0'});await sleep(1500);
 chk('testNoVisit',hits.length===0);
 global.apiHook=null;
 console.log('INACTIVE',JSON.stringify(R));
 const bad=Object.keys(R).filter(x=>!R[x]); if(bad.length) throw new Error('INACTIVE FAIL '+bad.join(','));
};
