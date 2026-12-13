// Kvízy pro malé: server quiz.php (kvízový PHP server 127.0.0.1:8765 se SQLite stubem)
const http=require('http'),cp=require('child_process'),path=require('path'),fs=require('fs');
const DB=path.join(__dirname,'qt','test.db');
const call=(method,action,body,hdr={},file='quiz')=>new Promise(res=>{
 const data=body?JSON.stringify(body):null;
 const h=Object.assign({},data?{'Content-Type':'application/json','X-SRMA-Request':'1'}:{},hdr);
 const r=http.request({host:'127.0.0.1',port:8765,path:'/api/'+file+'.php?action='+action,method,headers:h},x=>{let b='';x.on('data',c=>b+=c);x.on('end',()=>{
  let j=null;try{j=JSON.parse(b)}catch(e){}res({code:x.statusCode,body:j,raw:b})})});
 r.on('error',e=>res({code:0,body:null,raw:e.message}));if(data)r.write(data);r.end();});
const sql=q=>{for(let i=0;;i++){try{return cp.execFileSync('sqlite3',['-cmd','.timeout 5000',DB,q],{encoding:'utf8'});}catch(e){if(i>4)throw e;}}};
module.exports=async(p)=>{
 const R={};const ok=[];const chk=(n,c)=>{R[n]=!!c;ok.push(!!c);};
 const root=path.join(__dirname,'..');
 const pairs=s=>[...s.matchAll(/'word'\s*=>\s*'([^']+)'\s*,\s*'pic'\s*=>\s*'([^']+)'/g)].map(m=>m[1]+'|'+m[2]).join();
 const tsx=[...fs.readFileSync(path.join(root,'app/19b-deti-obsah.tsx'),'utf8').matchAll(/\{ pic: '([^']+)', word: '([^']+)'/g)].map(m=>m[2]+'|'+m[1]).join();
 const php=pairs(fs.readFileSync(path.join(root,'public/api/quiz.php'),'utf8').split('SRMA_KIDS_WORDS')[1]||'');
 chk('wordsMatch',tsx.split(',').length===180&&php===tsx);
 await new Promise(r=>http.get({host:'127.0.0.1',port:8765,path:'/api/quiz.php?action=teacher_stats'},x=>{x.resume();x.on('end',r)}).on('error',r));
 sql("DELETE FROM users WHERE id IN (20,21); INSERT INTO users (id,username,role,data,email,password_hash,created_at,parent_id) VALUES (20,'KvizUcitel','Učitel','{}','kvu@test.cz','x','2026-01-01',NULL),(21,'dite_20_1','Dítě','{\"kidName\":\"Anička\"}','dite-kviz1@deti.invalid','x','2026-01-01',20);");
 const T={'X-Test-User':'20'},K={'X-Test-User':'21'};
 const Q=(o)=>Object.assign({k:'pic',p:'dog',o:['dog','cat','cow'],c:0,t:30},o);
 const save=(qs,course='en-deti')=>call('POST','save',{title:'Zvířátka',course,level:'A1',questions:qs},T);
 let r=await save([Q()]); chk('saveOk',r.code===200&&r.body.ok);
 const qid=r.body&&r.body.id;
 chk('saveWrongPic',(await save([Q({o:['cat','dog'],c:0})])).code===400);
 chk('saveSameWord',(await save([Q({p:'orange',o:['orange','orange-fruit'],c:0})])).code===400);
 chk('saveUnknownPic',(await save([Q({o:['dog','xyz']})])).code===400);
 chk('saveTextInKids',(await save([{p:'dog',o:['a','b'],c:0,t:30}])).code===400);
 chk('savePicInAdult',(await save([Q()],'en')).code===400);
 chk('saveDuplicate',(await save([Q({o:['dog','dog'],c:0})])).code===400);
 chk('save5opts',(await save([Q({o:['dog','cat','cow','fish','bird'],c:0})])).code===400);
 r=await call('POST','save',{title:'Zlý',course:'en-deti',level:'A1',questions:[Q()]},K); chk('kidSave403',r.code===403);
 r=await save([Q({s:'nevhodný text'})]); const sid=r.body&&r.body.id;
 chk('noHint',r.code===200&&!/nevhodn/.test(sql('SELECT questions FROM quizzes WHERE id='+sid)));
 r=await call('POST','start',{quizId:qid,mode:'self'},T); const code=r.body&&r.body.code; chk('start',r.code===200&&/^\d{6}$/.test(code));
 r=await call('GET','join&code='+code); chk('joinInfo',r.code===200&&r.body.game.course==='en-deti');
 r=await call('POST','enter',{code},K); chk('kidEnter',r.code===200&&r.body.nick==='Anička'&&!!r.body.token);
 const kt=r.body&&r.body.token;
 // dospělý kvíz: dítě 403
 r=await call('POST','save',{title:'Dospělí',course:'en',level:'A1',questions:[{p:'Co je dog?',o:['pes','kočka'],c:0,t:20}]},T);
 const aq=r.body&&r.body.id; r=await call('POST','start',{quizId:aq,mode:'self'},T);
 r=await call('POST','enter',{code:r.body.code},K); chk('kidEnterAdult',r.code===403);
 r=await call('POST','enter',{code,nick:'Ema'}); chk('guestEnter',r.code===200&&!!r.body.token);
 r=await call('GET','play&token='+kt); const q0=r.body&&r.body.questions&&r.body.questions[0];
 chk('publicQ',r.code===200&&q0&&q0.k==='pic'&&!('c' in q0)&&typeof r.body.gameId==='number'&&r.body.course==='en-deti');
 // zadání dětské třídě, přehled, export, výmaz
 sql("DELETE FROM school_classes WHERE id IN (90,91); DELETE FROM school_members WHERE user_id=21; INSERT INTO school_classes (id,teacher_id,name,course,code,created) VALUES (90,20,'Malí','en-deti','KKKKK1','2026-01-01'),(91,20,'Dospělí','en','AAAAA1','2026-01-01'); INSERT INTO school_members (class_id,user_id,joined) VALUES (90,21,'2026-01-01');");
 const cl=(a,b,h=T,m='POST')=>call(m,a,b,h,'classes');
 const g=await call('POST','start',{quizId:qid,mode:'self'},T); const gc=g.body.code;
 const ag=await call('POST','start',{quizId:aq,mode:'self'},T);
 chk('assignKidsAdultQuiz',(await cl('assign_quiz',{classId:90,code:ag.body.code})).code===400);
 chk('assignAdultKidsQuiz',(await cl('assign_quiz',{classId:91,code:gc})).code===400);
 chk('assignKids',(await cl('assign_quiz',{classId:90,code:gc})).code===200);
 r=await cl('overview',null,K,'GET'); const mq=r.body&&r.body.member&&r.body.member.quiz;
 chk('overviewKidQuiz',mq&&mq.code===gc&&mq.title==='Zvířátka'&&mq.open===true&&mq.done===false);
 r=await cl('students&id=90',null,T,'GET'); const st=r.body&&r.body.students;
 chk('studentsQuizDone0',st&&st.length===1&&st[0].quizDone===false&&Object.keys(st[0]).sort().join()==='grade,id,name,quizDone,stars,topics,weeks');
 r=await call('POST','enter',{code:gc},K); const t2=r.body&&r.body.token;
 sql("UPDATE quiz_players SET finished_at='2026-11-24 10:00:00',score=900,correct=1,answered=1 WHERE user_id=21");
 r=await cl('students&id=90',null,T,'GET'); chk('studentsQuizDone',r.body.students[0].quizDone===true);
 r=await cl('overview',null,K,'GET'); chk('overviewDone',r.body.member.quiz.done===true);
 r=await call('GET','export',null,{'X-Test-User':'20'},'auth'); const ch=r.body&&r.body.children&&r.body.children[0];
 chk('exportKidQuiz',ch&&ch.quizzes&&ch.quizzes[0].title==='Zvířátka'&&ch.quizzes[0].correct===1&&ch.quizzes[0].total===1&&ch.quizzes[0].score===900&&ch.quizzes[0].date.startsWith('2026-11-24'));
 // skutečný srma_school_cleanup z db.php (stub ho má prázdný) nechá po smazání dítěte v quiz_players jen cizí hráče
 const src=fs.readFileSync(path.join(root,'public/api/db.php'),'utf8');
 const fn=src.slice(src.indexOf('function srma_school_cleanup'));
 const body=fn.slice(0,fn.indexOf('\n}\n')+3).replace('srma_school_cleanup','real_cleanup');
 fs.writeFileSync('/tmp/srma-cleanup.php','<?php\nfunction srma_weekly_forget(){}\n'+body+'\n$d=new PDO("sqlite:'+DB+'");$d->setAttribute(PDO::ATTR_ERRMODE,PDO::ERRMODE_EXCEPTION);real_cleanup($d,21);');
 cp.execFileSync('php',['/tmp/srma-cleanup.php']); fs.unlinkSync('/tmp/srma-cleanup.php');
 chk('deleteKidQuiz',sql('SELECT COUNT(*) FROM quiz_players WHERE user_id=21').trim()==='0');
 sql("DELETE FROM school_classes WHERE id IN (90,91); DELETE FROM school_members WHERE user_id=21;");
 console.log('KIDQUIZAPI',JSON.stringify(R));
 if(ok.includes(false)) throw new Error('KIDQUIZAPI FAIL '+Object.keys(R).filter(k=>!R[k]).join(','));
};
