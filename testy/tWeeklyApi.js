// Týdenní přehled aktivity žáků: progress.php zapisuje, classes.php?action=students vrací (kvízový PHP server 127.0.0.1:8765, SQLite stub)
const http=require('http'),cp=require('child_process'),path=require('path');
const DB=path.join(__dirname,'qt','test.db');
const call=(method,file,action,body,hdr={},qs='')=>new Promise(res=>{
 const data=body?JSON.stringify(body):null;
 const h=Object.assign({},data?{'Content-Type':'application/json','X-SRMA-Request':'1'}:{},hdr);
 const r=http.request({host:'127.0.0.1',port:8765,path:'/api/'+file+'?action='+action+qs,method,headers:h},x=>{let b='';x.on('data',c=>b+=c);x.on('end',()=>{let j=null;try{j=JSON.parse(b)}catch(e){}res({code:x.statusCode,body:j,raw:b})})});
 r.on('error',e=>res({code:0,body:null,raw:e.message}));if(data)r.write(data);r.end();});
const sql=q=>{for(let i=0;;i++){try{return cp.execFileSync('sqlite3',['-cmd','.timeout 5000',DB,q],{encoding:'utf8'});}catch(e){if(i>4)throw e;}}};
const U=id=>({'X-Test-User':String(id)});
const weekKey=days=>cp.execFileSync('php',['-r',"date_default_timezone_set('Europe/Prague');echo date('o-\\WW',time()-"+days+"*86400);"],{encoding:'utf8'});
module.exports=async(p)=>{
 const R={},ok=[];const chk=(n,c)=>{R[n]=!!c;ok.push(!!c);};
 const PW='Heslo1234!';
 const hash=cp.execFileSync('php',['-r',"echo password_hash('"+PW+"',PASSWORD_DEFAULT);"],{encoding:'utf8'});
 await new Promise(r=>http.get({host:'127.0.0.1',port:8765,path:'/api/classes.php?action=overview',headers:U(150)},x=>{x.resume();x.on('end',r)}).on('error',r)); // stub doplní sloupce
 const clean=()=>sql("DELETE FROM school_members WHERE user_id>=150 AND user_id<=153; DELETE FROM school_classes WHERE teacher_id=150; DELETE FROM users WHERE id BETWEEN 150 AND 153;"+
  "DELETE FROM weekly_activity WHERE user_id BETWEEN 150 AND 153; DELETE FROM mail_log WHERE rcpt='rodicw@test.cz';");
 sql("CREATE TABLE IF NOT EXISTS weekly_activity (user_id INT NOT NULL, course VARCHAR(10) NOT NULL, week_key VARCHAR(10) NOT NULL, lessons INT NOT NULL DEFAULT 0, xp INT NOT NULL DEFAULT 0, stars INT NOT NULL DEFAULT 0, PRIMARY KEY (user_id, course, week_key));");
 clean();
 const kd=JSON.stringify({kidName:'Anička',kidGrade:'3. třída',kids:{course:'en',topics:{zviratka:{lessons:1,stars:2}},stickers:[],stars:2}}).replace(/'/g,"''");
 const sd=JSON.stringify({courses:{en:{completedLessons:[],xp:0}}});
 sql("INSERT INTO users (id,username,role,data,email,password_hash,created_at,parent_id) VALUES "+
  "(150,'UcitelW','Učitel','{}','ucw@test.cz','x','2026-01-01',NULL),"+
  "(151,'ZakW','Uživatel','"+sd+"','zakw@test.cz','x','2026-01-01',NULL),"+
  "(152,'RodicW','Uživatel','{}','rodicw@test.cz','"+hash+"','2026-01-01',NULL),"+
  "(153,'dite_152_1','Dítě','"+kd+"','dite-wwwwwwwwwwwwwwww@deti.invalid','x','2026-01-01',152);");
 let r=await call('POST','classes.php','create',{name:'Dospělí W',course:'en'},U(150));
 const adultCls=JSON.parse(sql("SELECT json_object('id',id,'code',code) FROM school_classes WHERE teacher_id=150 AND course='en'"));
 await call('POST','classes.php','create',{name:'Malí W',course:'en-deti'},U(150));
 const kidsCls=JSON.parse(sql("SELECT json_object('id',id,'code',code) FROM school_classes WHERE teacher_id=150 AND course='en-deti'"));
 await call('POST','classes.php','join',{code:adultCls.code},U(151));
 await call('POST','classes.php','join',{code:kidsCls.code},U(153));
 const save=(en,de)=>call('POST','progress.php','',{user:{courses:Object.assign({en},de?{de}:{})}},U(151));
 const weeks=async()=>{const x=await call('GET','classes.php','students',null,U(150),'&id='+adultCls.id);return x.body&&x.body.students&&x.body.students[0]&&x.body.students[0].weeks;};
 r=await save({completedLessons:['en1','en2'],xp:20}); chk('save200',r.code===200);
 let w=await weeks();
 chk('adultWeek',w&&w.length===4&&w[3].lessons===2&&w[3].xp===20&&w.slice(0,3).every(x=>x.lessons===0&&x.xp===0));
 await save({completedLessons:['en1','en2','en3','en3'],xp:20}); w=await weeks(); chk('dupIds',w[3].lessons===3);
 await save({completedLessons:['en1','en2','en3','en3'],xp:20}); w=await weeks(); chk('noDouble',w[3].lessons===3&&w[3].xp===20);
 await save({completedLessons:['en1','en2'],xp:20},{completedLessons:['l1'],xp:5}); w=await weeks(); chk('otherCourse',w[3].lessons===3);
 await save({completedLessons:['en1'],xp:10}); w=await weeks(); chk('negative',w[3].lessons===3&&w[3].xp===20&&sql("SELECT COUNT(*) FROM weekly_activity WHERE lessons<0 OR xp<0 OR stars<0").trim()==='0');
 sql("INSERT INTO weekly_activity (user_id,course,week_key,lessons,xp,stars) VALUES (151,'en','"+weekKey(7)+"',5,0,0),(151,'en','2000-W01',9,9,9)");
 await save({completedLessons:['en1'],xp:10},{completedLessons:['l1','l2'],xp:5}); w=await weeks();
 chk('pastWeek',w[2].lessons===5);
 chk('cleanup',sql("SELECT COUNT(*) FROM weekly_activity WHERE week_key='2000-W01'").trim()==='0');
 // dítě: bez XP
 r=await call('POST','progress.php','',{user:{kids:{course:'en',topics:{zviratka:{lessons:2,stars:5}},stickers:[],stars:5}}},U(153));
 chk('kidSave',r.code===200);
 r=await call('GET','classes.php','students',null,U(150),'&id='+kidsCls.id);
 const kw=r.body&&r.body.students&&r.body.students[0]&&r.body.students[0].weeks;
 chk('kidsNoXp',kw&&kw.length===4&&kw[3].lessons===1&&kw[3].stars===3&&!('xp' in kw[3])&&!/"xp"/.test(JSON.stringify(r.body.students)));
 r=await call('GET','auth.php','export',null,U(151));
 chk('export',r.code===200&&r.body&&Array.isArray(r.body.tydenni_aktivita)&&r.body.tydenni_aktivita.some(x=>x.course==='en'));
 r=await call('POST','kids.php','delete',{kidId:153,password:PW},U(152));
 chk('deleteKid',r.code===200&&sql("SELECT COUNT(*) FROM weekly_activity WHERE user_id=153").trim()==='0');
 clean();
 console.log('WEEKLYAPI',JSON.stringify(R));
 if(ok.includes(false)) throw new Error('WEEKLYAPI FAIL '+Object.keys(R).filter(k=>!R[k]).join(','));
};
