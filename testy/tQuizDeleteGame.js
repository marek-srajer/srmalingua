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
 await new Promise(r=>http.get({host:'127.0.0.1',port:8765,path:'/api/quiz.php?action=teacher_stats'},x=>{x.resume();x.on('end',r)}).on('error',r));
 sql("DELETE FROM users WHERE id IN (30,31,32); INSERT INTO users (id,username,role,data,email,password_hash,created_at,parent_id) VALUES (30,'DelUcitel','Učitel','{}','del1@test.cz','x','2026-01-01',NULL),(31,'DelJiny','Učitel','{}','del2@test.cz','x','2026-01-01',NULL),(32,'dite_30_1','Dítě','{\"kidName\":\"Anička\"}','dite-del@deti.invalid','x','2026-01-01',30);");
 const T={'X-Test-User':'30'},O={'X-Test-User':'31'},K={'X-Test-User':'32'};
 let r=await call('POST','save',{title:'Mazání',course:'en',level:'A1',questions:[{p:'Co je dog?',o:['pes','kočka'],c:0,t:20}]},T);
 const qid=r.body.id;
 r=await call('POST','start',{quizId:qid,mode:'self'},T); const gid=r.body.id,code=r.body.code;
 r=await call('POST','enter',{code,nick:'Ema'}); const tok=r.body.token;
 await call('POST','answer',{token:tok,q:0,choice:0});
 sql("DELETE FROM school_classes WHERE id=95; INSERT INTO school_classes (id,teacher_id,name,course,code,created) VALUES (95,30,'Třída','en','DDDDD1','2026-01-01');");
 chk('assign',(await call('POST','assign_quiz',{classId:95,code},T,'classes')).code===200);
 sql("DELETE FROM school_classes WHERE id=96; INSERT INTO school_classes (id,teacher_id,name,course,code,created,quiz_code,quiz_title) VALUES (96,31,'Cizí třída','en','DDDDD2','2026-01-01','"+code+"','Cizí zadání');");
 await call('POST','close',{id:gid},T);
 chk('classHas',sql('SELECT quiz_code FROM school_classes WHERE id=95').trim()===code);
 chk('delForeign',(await call('POST','delete_game',{id:gid},O)).code===404);
 chk('delChild',[403,404].includes((await call('POST','delete_game',{id:gid},K)).code));
 chk('stillThere',sql('SELECT COUNT(*) FROM quiz_games WHERE id='+gid).trim()==='1');
 chk('delOwn',(await call('POST','delete_game',{id:gid},T)).code===200);
 chk('delGone',sql(`SELECT (SELECT COUNT(*) FROM quiz_games WHERE id=${gid})||','||(SELECT COUNT(*) FROM quiz_players WHERE game_id=${gid})||','||(SELECT COUNT(*) FROM quiz_answers WHERE game_id=${gid})`).trim()==='0,0,0');
 chk('delClears',sql("SELECT quiz_code||'|'||quiz_title FROM school_classes WHERE id=95").trim()==='|');
 chk('delKeepsForeignClass',sql("SELECT quiz_code||'|'||quiz_title FROM school_classes WHERE id=96").trim()===code+'|Cizí zadání');
 chk('delKeepsQuiz',sql('SELECT COUNT(*) FROM quizzes WHERE id='+qid).trim()==='1');
 chk('delTwice404',(await call('POST','delete_game',{id:gid},T)).code===404);
 // běžící hra se smaže také
 r=await call('POST','start',{quizId:qid,mode:'live'},T);
 chk('delRunning',(await call('POST','delete_game',{id:r.body.id},T)).code===200&&sql('SELECT COUNT(*) FROM quiz_games WHERE id='+r.body.id).trim()==='0');
 sql("DELETE FROM school_classes WHERE id IN (95,96);");
 console.log('DELGAME',JSON.stringify(R));
 if(ok.includes(false)) throw new Error('DELGAME FAIL '+Object.keys(R).filter(k=>!R[k]).join(','));
};
