// Role Dítě: statická kontrola serverových zákazů + aplikace se rolí Dítě naběhne bez chyby
const fs=require('fs');
const src=f=>fs.readFileSync(__dirname+'/../public/'+f,'utf8');
// text těla akce: od `if ($action === 'x')` po další `if ($action ===`
const body=(s,a)=>{const i=s.indexOf("if ($action === '"+a+"'");if(i<0)return '';const j=s.indexOf("\nif ($action ===",i+10);return s.slice(i,j<0?undefined:j);};
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const bad=[];const chk=(n,c)=>{if(!c)bad.push(n)};
 const db=src('api/db.php');
 chk('db: srma_forbid_child',/function srma_forbid_child\(array \$me\): void/.test(db)&&db.includes('Tohle dětský profil nemůže.')&&db.includes("'Dítě'"));
 chk('db: Dítě není v SRMA_ROLES',!/const SRMA_ROLES = \[[^\]]*Dítě/.test(db));
 const social=src('api/social.php');
 chk('social: leaderboard bez Dítě',/role\s*(<>|!=)\s*'Dítě'/.test(body(social,'leaderboard')));
 chk('social: guard mimo leaderboard',/srma_require_user\(\);\s*if \(\$action !== 'leaderboard'\) \{?\s*srma_forbid_child\(\$me\)/.test(social));
 chk('guilds',/srma_require_user\(\);\s*srma_forbid_child\(\$me\)/.test(src('api/guilds.php')));
 chk('support submit',body(src('api/support.php'),'submit').includes('srma_forbid_child($me)'));
 chk('bugs create',body(src('api/bugs.php'),'create').includes('srma_forbid_child($me)'));
 const q=src('api/quiz.php');
 for(const a of ['save','start','teacher_request']) chk('quiz:'+a,body(q,a).includes('srma_forbid_child($me)'));
 chk('send-mail',/if \(\$me && \$me\['role'\] === 'Dítě'\) \{[^}]*http_response_code\(403\)[^}]*exit/.test(src('send-mail.php')));
 chk('cron reminders',/role\s*(<>|!=)\s*'Dítě'/.test(src('api/cron.php')));
 const u=src('api/users.php');
 chk('users: změna role Dítě',u.includes('Dítě')&&/Roli dětského profilu/.test(u));
 chk('ts: normalizeRole',/rawRole === 'Dítě'\) return 'Dítě'/.test(fs.readFileSync(__dirname+'/../app/02-typy.tsx','utf8')));
 await sleep(1500);
 if(bad.length) throw new Error('KIDGUARDS FAIL '+bad.join(', '));
 console.log('KIDGUARDS ok');
};
