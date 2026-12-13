const puppeteer=require('/opt/npm-tools/node_modules/puppeteer');const fs=require('fs');const path=require('path');
// stejné CSP jako na serveru (public/.htaccess) – porušení se v testech ukáže jako chyba
const CSP=((fs.readFileSync(path.join(__dirname,'..','public','.htaccess'),'utf8').match(/Content-Security-Policy "([^"]+)"/)||[])[1])||'';
const user={id:'u1',username:'Tester',email:'t@example.com',role:process.env.ROLE||'Uživatel',patron:true,xp:Number(process.env.XP||10),streak:1,completedLessons:['l1','l2','l3','l4','l5','gen-sec-1-1','gen-sec-1-2','gen-sec-1-3','gen-sec-1-4'],masteredWordIds:process.env.REVIEW?[1,2,3,4,5,6,7,8]:[],wordReviews:process.env.REVIEW?{'1':[0,'2026-01-01'],'2':[1,'2026-01-01'],'3':[0,'2026-01-01'],'4':[2,'2099-01-01']}:undefined,practicingWordIds:[],mistakeExerciseIds:[],mistakeWords:[],tourDone:process.env.TOURDONE?true:undefined,tourV:Number(process.env.TOURV||0)};
(async()=>{
 const b=await puppeteer.launch({args:['--no-sandbox']});const p=await b.newPage();await p.setViewport({width:1280,height:900});
 const errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
 await p.evaluateOnNewDocument(()=>document.addEventListener('securitypolicyviolation',e=>console.error('Content Security Policy violation: '+e.violatedDirective+' '+(e.blockedURI||'inline'))));
 await p.evaluateOnNewDocument(()=>{window.__muted=[];try{window.speechSynthesis.speak=u=>{window.__muted.push(u&&u.text)}}catch(e){}}); // testy mlčí
 await p.setRequestInterception(true);
 p.on('request',async r=>{const u=new URL(r.url());
  if(u.hostname!=='test.local'){return r.respond({status:404,body:''});}
  if(u.pathname.startsWith('/api/')||u.pathname.includes('send-mail')){if(global.apiHook){const hb=await global.apiHook(u,r);if(hb)return r.respond({status:hb.status||200,contentType:'application/json',body:JSON.stringify(hb.body||hb)});}let body={ok:true};if(u.pathname.includes('auth.php')&&u.search.includes('reset_confirm')){body={ok:true,user};global.resetBody=r.postData();}else if(u.pathname.includes('auth.php')&&u.search.includes('me'))body=process.env.LOGGEDOUT?{ok:false}:{user};if(u.pathname.includes('content.php'))body=u.search.includes('history')?{ok:true,versions:[{id:3,created_at:'2026-11-16 00:10:00',size:2048,username:'Editor1'}]}:{};if(u.pathname.includes('stats.php'))body={ok:true,rows:[]};if(u.pathname.includes('cron.php'))body={ok:true,backups:[],configured:[],smtp:''};if(u.pathname.includes('users.php'))body={ok:true,users:[user]};if(u.pathname.includes('bugs.php'))body={ok:true,bugs:[]};
  if(u.pathname.includes('support.php')){const st={accountNumber:'123456789/0100',iban:'CZ00 0000 0000 0000 0000 0000',holder:'Marek Šrajer',bank:'Example Bank',goalTitle:'Pokrytí provozu a další rozvoj aplikace',goalTarget:3000,goalExtra:0,qrDataUrl:null,enabled:process.env.SUPPORT_ON==='1'};
   const wall=[{id:1,displayName:'Jana',tier:'ehren',amount:600,hideAmount:false,message:'Danke!',sponsoredLevelId:'l1',date:'15. 11. 2026'},{id:2,displayName:'Petr',tier:'brezel',amount:null,hideAmount:true,message:'',sponsoredLevelId:'',date:'14. 11. 2026'},{id:3,displayName:'Eva',tier:'kaffee',amount:100,hideAmount:false,message:'Super appka bez reklam',sponsoredLevelId:'',date:'13. 11. 2026'}];
   if(u.search.includes('admin_list'))body={ok:true,settings:st,supporters:wall.map(w=>({...w,amount:w.amount||250,email:'x@y.cz',userId:null,status:w.id===3?'pending':'approved',createdAt:'13. 11. 2026 10:00'}))};
   else if(u.search.includes('submit')){global.lastSubmit=r.postData();body={ok:true,id:9};}
   else body={ok:true,settings:st,collected:950,wall};}
  if(u.pathname.includes('social.php')&&u.search.includes('invite_')){body=u.search.includes('invite_info')?{ok:true,name:'Jana'}:u.search.includes('invite_get')?{ok:true,code:'AbCdEf2345',uses:3}:{ok:true,name:'Jana'};if(r.method()==='POST'){global.socialPosts=global.socialPosts||[];global.socialPosts.push(u.search+' '+r.postData());}}
  else if(u.pathname.includes('social.php')){global.socialPosts=global.socialPosts||[];if(r.method()==='POST')global.socialPosts.push(u.search+' '+r.postData());
   if(u.search.includes('leaderboard'))body={ok:true,type:'xp',players:3,top:[{rank:1,name:'Jana',value:900,isMe:false},{rank:2,name:'Tester',value:10,isMe:true},{rank:2,name:'Petr',value:10,isMe:false}],me:{public:true,inTop:true,value:10}};
   else if(u.search.includes('overview'))body={ok:true,me:{id:'u1',name:'Tester',xp:Number(process.env.XP||10),streak:1,mastered:5,levels:9},friends:[{id:'u2',name:'Jana',xp:900,streak:4,mastered:300,levels:20}],incoming:[{id:5,name:'Karel'}],outgoing:[{id:6,name:'Eva'}],
    challenges:[{id:11,kind:'test',status:'active',iAmChallenger:false,opponent:{id:'u2',name:'Jana'},days:3,level:'A1',seed:12345,myScore:null,theirScore:null,mySubmitted:false,theirSubmitted:true,createdAt:'2026-11-15 06:00:00',endAt:'2026-11-18 06:00:00',winner:null},
     {id:12,kind:'xp',status:'active',iAmChallenger:true,opponent:{id:'u2',name:'Jana'},days:7,level:'',seed:1,myScore:30,theirScore:50,mySubmitted:true,theirSubmitted:true,createdAt:'2026-11-15 06:00:00',endAt:'2026-11-22 06:00:00',winner:null},
     {id:13,kind:'xp',status:'pending',iAmChallenger:false,opponent:{id:'u2',name:'Jana'},days:3,level:'',seed:1,myScore:null,theirScore:null,mySubmitted:false,theirSubmitted:false,createdAt:'2026-11-15 06:00:00',endAt:null,winner:null},
     {id:14,kind:'test',status:'done',iAmChallenger:true,opponent:{id:'u2',name:'Jana'},days:3,level:'B1',seed:1,myScore:8,theirScore:6,mySubmitted:true,theirSubmitted:true,createdAt:'2026-11-10 06:00:00',endAt:'2026-11-13 06:00:00',winner:'me'}]};}
  if(u.pathname.includes('guilds.php')){global.guildPosts=global.guildPosts||[];if(r.method()==='POST')global.guildPosts.push(u.search+' '+r.postData());
   const G=process.env.GUILD;
   if(u.search.includes('leaderboard'))body={ok:true,period:'all',week:'2026-W47',top:[{rank:1,name:'Die Wölfe',value:1200,members:7,isMine:!!G},{rank:2,name:'Lernbären',value:300,members:3,isMine:false}]};
   else if(u.search.includes('list'))body={ok:true,guilds:[{id:1,name:'Die Wölfe',description:'Učíme se denně',members:7,capacity:10,xpTotal:1200},{id:2,name:'Lernbären',description:'',members:10,capacity:10,xpTotal:300}]};
   else if(u.search.includes('overview'))body=G?{ok:true,createCost:100,maxCapacity:50,myRequests:[],guild:{id:1,name:'Die Wölfe',description:'Učíme se denně',capacity:10,xpTotal:1200,xpBank:150,weekXp:80,slotPrice:100,myRole:G,created:'2026-11-16',
     members:[{id:'u1',name:'Tester',role:G,xp:500,weekXp:40,joined:'2026-11-16',isMe:true},{id:'u2',name:'Jana',role:'officer',xp:400,weekXp:20,joined:'2026-11-16',isMe:false},{id:'u3',name:'Karel',role:'member',xp:300,weekXp:20,joined:'2026-11-16',isMe:false}],
     requests:G==='member'?[]:[{id:9,name:'Eva',date:'2026-11-16'}],log:[{kind:'created',detail:'Die Wölfe',name:'Tester',date:'2026-11-16 08:00'},{kind:'expanded',detail:'10',name:'Jana',date:'2026-11-16 09:00'}]}}
     :{ok:true,createCost:100,maxCapacity:50,guild:null,myRequests:[{guildId:1,name:'Die Wölfe'}]};
   else if(u.search.includes('create'))body={ok:true,xp:0,cost:100};}
  if(u.pathname.includes('send-mail'))body={ok:true};return r.respond({status:200,contentType:'application/json',body:JSON.stringify(body)});}
  if(global.fileHook){const fh=global.fileHook(u);if(fh)return r.respond(fh);}
  const f=path.join(__dirname,u.pathname==='/'?'index.html':u.pathname);
  if(fs.existsSync(f)){const ct=f.endsWith('.html')?'text/html':f.endsWith('.css')?'text/css':f.endsWith('.woff2')?'font/woff2':'application/javascript';return r.respond({status:200,contentType:ct,headers:ct==='text/html'&&CSP?{'Content-Security-Policy':CSP}:{},body:fs.readFileSync(f)});}
  r.respond({status:404,body:''});});
 await p.goto('http://test.local/'+(process.env.Q||''),{waitUntil:'networkidle0'});
 await new Promise(r=>setTimeout(r,1000));
 const txt=await p.evaluate(()=>document.body.innerText);
 console.log('has gen:',txt.includes('Nekonečný trénink A1'), 'has placement:', txt.includes('Rozřazovací test'));
 console.log(txt.slice(0,400));
 await p.screenshot({path:'s1.png'});
 global.p=p;
 fs.writeFileSync('errs.txt',errs.join('\n'));
 if (process.argv[2]) await require(path.resolve(process.argv[2]))(p);
 console.log('ERRORS:',errs.slice(0,10));
 await b.close();
})();
