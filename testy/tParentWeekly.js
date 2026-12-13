// Týdenní souhrn pro rodiče (public/api/parentmail.php) + přepínač v Profilu → Moje děti
const {execFileSync}=require('child_process');const path=require('path');
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};const chk=(n,c)=>{R[n]=!!c;};
 // 1) obsah e-mailu v PHP
 const php=`require ${JSON.stringify(path.join(__dirname,'..','public','api','parentmail.php'))};
 $k1=srma_parent_kid(['kidName'=>'Anička','kids'=>['stars'=>12,'stickers'=>['dog'],'topics'=>['zviratka'=>['lessons'=>3,'stars'=>8],'barvy'=>['lessons'=>1,'stars'=>2]],'review'=>['zviratka|dog'=>2,'zima|Christmas tree'=>1]]],[['lessons'=>0,'stars'=>0],['lessons'=>1,'stars'=>2],['lessons'=>0,'stars'=>0],['lessons'=>3,'stars'=>7]]);
 $k2=srma_parent_kid(['kidName'=>'<b>Béďa</b>'],[['lessons'=>0,'stars'=>0],['lessons'=>0,'stars'=>0],['lessons'=>0,'stars'=>0],['lessons'=>0,'stars'=>0]]);
 echo json_encode(['k1'=>$k1,'k2'=>$k2,'m'=>srma_parent_mail([$k1,$k2],'https://x/u?a=1&b=2'),'tok'=>srma_parent_token('k',5)!==srma_parent_token('k',6)&&srma_parent_token('k',5)!==substr(hash_hmac('sha256','unsub-inactive5','k'),0,24)]);`;
 const o=JSON.parse(execFileSync('php',['-r',php]).toString());
 chk('kidData',o.k1.week[0]===3&&o.k1.week[1]===7&&o.k1.month===4&&o.k1.stars===12&&o.k1.stickers===1&&o.k1.done===1&&o.k1.review.join()==='dog,Christmas tree');
 chk('idleKid',o.k2.month===0&&o.k2.week[0]===0);
 const h=o.m[1];
 chk('mailText',/Dobrý den/.test(h)&&/Vaše děti/.test(h)&&/<strong>3 lekce<\/strong>/.test(h)&&/7 ⭐/.test(h)&&/dog, Christmas tree/.test(h)&&/Tento týden se neučil\(a\)/.test(h));
 chk('escaped',!h.includes('<b>Béďa</b>')&&h.includes('&lt;b&gt;Béďa'));
 chk('unsub',/Odhlásit odběr/.test(h)&&h.includes('https://x/u?a=1&amp;b=2'));
 chk('tokenSeparate',o.tok===true);
 // 2) přepínač v Profilu
 let saved=null;
 global.apiHook=async(u,r)=>{
  if(u.pathname.includes('kids.php')&&u.search.includes('action=list'))return {ok:true,kids:[{id:7,name:'Anička',grade:'',avatar:null,stars:3,stickers:0,topics:{},weeks:[],review:[]}]};
  if(u.pathname.includes('kids.php')&&u.search.includes('action=classes'))return {ok:true,classes:[]};
  if(u.pathname.includes('progress.php')&&r.method()==='POST'){try{saved=JSON.parse(r.postData())}catch(e){}}
  return null;};
 await p.reload({waitUntil:'networkidle0'});await sleep(1000);
 await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.offsetParent&&x.textContent.trim().startsWith('Profil'));b&&b.click()});await sleep(1200);
 const sw=()=>p.evaluate(()=>{const b=document.querySelector('[aria-label="Týdenní souhrn o dětech e-mailem"]');return b?b.getAttribute('aria-checked'):null});
 chk('switchOn',(await sw())==='true');
 await p.evaluate(()=>document.querySelector('[aria-label="Týdenní souhrn o dětech e-mailem"]').click());await sleep(2500);
 chk('switchOff',(await sw())==='false'&&saved&&saved.user&&saved.user.parentWeekly===false);
 global.apiHook=null;
 console.log('PARENTWEEKLY',JSON.stringify(R));
 const bad=Object.keys(R).filter(x=>!R[x]); if(bad.length) throw new Error('PARENTWEEKLY FAIL '+bad.join(','));
};
