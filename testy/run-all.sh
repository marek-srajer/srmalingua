#!/bin/bash
# Spustí celou testovací sadu SrmaLingua. Použití: bash run-all.sh /cesta/k/projektu
# Výstup: souhrn řádků "=== test rc=… pe=…" + log v /tmp/srma-suite.log
SRC="${1:?Zadej cestu k projektu (složka s app/, kurzy/, dist/)}"
T="$(cd "$(dirname "$0")" && pwd)"
set -u
cd "$SRC" && python3 build-production.py > /tmp/srma-build.log 2>&1 || { echo "BUILD SELHAL"; tail -20 /tmp/srma-build.log; exit 1; }
# celá sestavená aplikace kromě API (knihovny, písma, kurzy…)
(cd "$SRC/dist" && for x in *; do [ "$x" = api ] && continue; rm -rf "$T/$x"; cp -r "$x" "$T/"; done)
echo "== typecheck (očekáváno 5 / 5 / 5 starých hlášek)"
mkdir -p "$T/tc" && for c in de en es; do for f in "$SRC"/app/*.tsx "$SRC"/kurzy/$c.tsx; do case "$(basename "$f")" in *\ *) ;; *) cat "$f";; esac; done > "$T/tc/$c.tsx"; (cd "$T" && node /opt/npm-tools/node_modules/typescript/bin/tsc --noEmit --jsx react --esModuleInterop --skipLibCheck --target es2019 --lib es2019,dom "tc/$c.tsx" 2>&1) | grep "error TS" | grep -v TS7 | sed -E 's/\([0-9]+,[0-9]+\)//' | sort -u > "$T/tc/$c.err"; echo "$c $(wc -l < "$T/tc/$c.err")"; done
echo "== PHP lint"; for f in "$SRC"/public/api/*.php "$SRC"/public/send-mail.php; do php -l "$f" 2>&1 | grep -v "^No syntax"; done
echo "== PHP testy"; phpt=$(php "$SRC"/testy/tAdminDevice.php >/dev/null 2>&1 && echo "=== tAdminDevice rc=0 pe=0" || echo "=== tAdminDevice rc=1 pe=0"); echo "$phpt"
phpt="$phpt
$(php "$SRC"/testy/tOutreachPlan.php >/dev/null 2>&1 && echo "=== tOutreachPlan rc=0 pe=0" || echo "=== tOutreachPlan rc=1 pe=0")"; echo "$phpt" | tail -1
phpt="$phpt
$(php "$SRC"/testy/tPlanovacReset.php >/dev/null 2>&1 && echo "=== tPlanovacReset rc=0 pe=0" || echo "=== tPlanovacReset rc=1 pe=0")"; echo "$phpt" | tail -1
phpt="$phpt
$(php "$SRC"/testy/tPlanovacStats.php >/dev/null 2>&1 && echo "=== tPlanovacStats rc=0 pe=0" || echo "=== tPlanovacStats rc=1 pe=0")"; echo "$phpt" | tail -1
phpt="$phpt
$(php "$SRC"/testy/tPlanovacFbFinish.php >/dev/null 2>&1 && echo "=== tPlanovacFbFinish rc=0 pe=0" || echo "=== tPlanovacFbFinish rc=1 pe=0")"; echo "$phpt" | tail -1
phpt="$phpt
$(php "$SRC"/testy/tInviteReward.php >/dev/null 2>&1 && echo "=== tInviteReward rc=0 pe=0" || echo "=== tInviteReward rc=1 pe=0")"; echo "$phpt" | tail -1
phpt="$phpt
$(php "$SRC"/testy/tLearnerMail.php >/dev/null 2>&1 && echo "=== tLearnerMail rc=0 pe=0" || echo "=== tLearnerMail rc=1 pe=0")"; echo "$phpt" | tail -1
phpt="$phpt
$(php "$SRC"/testy/tPush.php >/dev/null 2>&1 && echo "=== tPush rc=0 pe=0" || echo "=== tPush rc=1 pe=0")"; echo "$phpt" | tail -1
phpt="$phpt
$(php "$SRC"/testy/tHlidac.php >/dev/null 2>&1 && echo "=== tHlidac rc=0 pe=0" || echo "=== tHlidac rc=1 pe=0")"; echo "$phpt" | tail -1
phpt="$phpt
$(node "$SRC"/testy/tUcivoData.js >/dev/null 2>&1 && echo "=== tUcivoData rc=0 pe=0" || echo "=== tUcivoData rc=1 pe=0")"; echo "$phpt" | tail -1
echo "== kvízový PHP server"; cp "$SRC"/public/api/quiz.php "$SRC"/public/api/classes.php "$SRC"/public/api/kids.php "$SRC"/public/api/auth.php "$SRC"/public/api/progress.php "$SRC"/public/api/users.php "$SRC"/public/api/weekly.php "$SRC"/public/api/content.php "$SRC"/public/api/league.php "$T/qt/api/"; sed 's/^srma_live_columns(\$db);$//' "$SRC"/public/api/social.php > "$T/qt/api/social.php"; cp "$T/qt/test.db" /tmp/srma-qt.db.bak; (cd "$T/qt" && php -S 127.0.0.1:8765 -t . > /tmp/srma-php.log 2>&1 &); sleep 1
run(){ IFS='|' read n e1 e2 <<<"$1"; out=$(cd "$T" && env ROLE=Uživatel TOURDONE=1 TOURV=5 $e1 $e2 timeout 300 node run3.js $n.js 2>&1); rc=$?; pe=$(echo "$out" | grep -v "PAGEERRORS \[\]" | grep -c "PAGEERROR\|pageerror\|TypeError\|ReferenceError\|Content Security Policy"); echo "=== $n rc=$rc pe=$pe"; echo "$out" | grep -v "404\|manifest\|Failed to load" | tail -6 | cut -c1-400; }
export -f run; export T
cat > /tmp/srma-suite.txt <<'L'
tData||
tNov||
tTour2|TOURDONE=|
tTour2|TOURDONE= ROLE=Učitel|
tEsqAll|Q=?kurz=es|
tLeg||
tHearts||
tVerbForm||
tSteps||
tGap||
tAdvent||
tAdvent|ROLE=Dítě|
tAdventTour|TOURDONE= TOURV=0|
tMise|LOGGEDOUT=1 Q=?mise=silnice|
tViewFit|LOGGEDOUT=1 Q=?mise=silnice|
tGapDemo|LOGGEDOUT=1|
tInvite||
tClassDemo|LOGGEDOUT=1 Q=?ukazka-tridy|
tFirstLesson|TOURDONE= TOURV=0|
tEasyRead||
tMix||
tClientErr||
tMistakeLevel||
tCustomSentences|ROLE=Učitel|
tOffline||
tDialogs||
tDialogsEn||
tLeague||
tFallback||
tVoice||
tBanner2|ROLE=Admin|
tGuest|LOGGEDOUT=1|
tGuest2|LOGGEDOUT=1|
tFunnelSteps|LOGGEDOUT=1|
tQuizLive|LOGGEDOUT=1|
tDaily||
tVault||
tSave||
tFortSave||
tFortLogic||
tFortUi||
tFortPredhradi||
tGuild||
tGuild|GUILD=leader|
tGuild|GUILD=member|
tLvl||
tLang||
tTeamReq||
tRevizeApi||
tTeamReq|ROLE=Admin|
tTeamReq|ROLE=Editor|
tTeamReq|ROLE=Helfer|
tClass|ROLE=Učitel|
tClassQuiz|ROLE=Učitel|
tTeacherClasses|ROLE=Učitel|
tDialogTop||
tQuizCreate|ROLE=Učitel|
tViewsES|Q=?kurz=es|
tGenUI||
tStatic|LOGGEDOUT=1|
tTapEN|Q=?kurz=en|
tEsc||
tDlg||
tLanding|LOGGEDOUT=1|
tRegWelcome|LOGGEDOUT=1|
tLogin|LOGGEDOUT=1|
tAuthFix||
tMeFail||
tHead|ROLE=Admin|
tAdminStats|ROLE=Admin|
tStepsAdmin|ROLE=Admin|
tTeachers|ROLE=Admin|
tKidsParent||
tKidsApi||
tContentKorektor||
tKidQuizApi||
tTeacherRequestMail||
tQuizDeleteGame||
tQuizDeleteUi|ROLE=Učitel|
tWeeklyApi||
tWeeklyUi|ROLE=Učitel|
tInactiveMail|TOURDONE=1|
tUcivoHome|TOURDONE=1|
tUcivoLesson|TOURDONE=1|
tUcivoGuest|LOGGEDOUT=1|
tParentWeekly|TOURDONE=1|
tKidClasses|ROLE=Učitel|
tKidClassQuiz|ROLE=Učitel|
tKidClasses|ROLE=Dítě|
tKidClasses||
tKidsData||
tProgressStale||
tUcivoProgress||
tUcivoTaskApi||
tUcivoTask||
tClassDemoted||
tClassTwo||
tKidsContent||
tKidGuards||
tKidGuards|ROLE=Dítě|
tKidMode|ROLE=Dítě|
tKidTales|ROLE=Dítě|
tKidGames|ROLE=Dítě|
tKidHouse|ROLE=Dítě|
tKidOpposites|ROLE=Dítě|
tKidReview|ROLE=Dítě|
tKidPexeso|ROLE=Dítě|
tWorksheet|TOURDONE=1 Q=?pracovni-listy=zviratka|
tClassExport|TOURDONE=1|
tWorksheet|LOGGEDOUT=1 Q=?pracovni-listy=zviratka|
tKidTour|ROLE=Dítě TOURV=0|
tKidLogin|LOGGEDOUT=1|
tKidGuest|LOGGEDOUT=1|
tKidQuizPlay|LOGGEDOUT=1|
tKidQuizPlay|ROLE=Učitel|
tKidQuizEditor|ROLE=Učitel|
tKidQuizKid|ROLE=Dítě|
tPolish|LOGGEDOUT=1|
tPolish||
tMatch||
tReviewCard||
tReviewCard|LOGGEDOUT=1|
tMatch|Q=?kurz=en|
tMatch|Q=?kurz=es|
tMatch|VW=390|
tMatch|ROLE=Host|
tTour3|TOURV=4|
tFlow||
tFlow|Q=?kurz=en|
tFlow|Q=?kurz=es|
tGenChytaky||
tGenChytaky|Q=?kurz=en|
tGenChytaky|Q=?kurz=es|
tCrawl2||
tCrawl2|ROLE=Admin|
tCrawl2|ROLE=Učitel Q=?kurz=en|
L
# testy, které zapisují do test.db přímo přes sqlite3, běží po jednom (souběžně se SQLite zamyká)
SERIAL='^(tRevizeApi|tLeague|tCustomSentences|tContentKorektor|tTeacherRequestMail|tQuizDeleteGame|tKidsApi|tKidQuizApi|tKidClasses|tKidsData|tProgressStale|tUcivoProgress|tUcivoTaskApi|tClassDemoted|tClassTwo|tWeeklyApi)\|'
grep -vE "$SERIAL" /tmp/srma-suite.txt | xargs -P 3 -I{} bash -c 'run "{}"' > /tmp/srma-suite.log 2>&1
grep -E "$SERIAL" /tmp/srma-suite.txt | while IFS= read -r l; do run "$l" < /dev/null; done >> /tmp/srma-suite.log 2>&1
echo "$phpt" >> /tmp/srma-suite.log
# tQuizGuest potřebuje kód, který vytvoří tQuizR → pořadí
{ run "tQuizR|ROLE=Učitel|"; run "tQuizGuest|LOGGEDOUT=1|"; } >> /tmp/srma-suite.log 2>&1
pkill -f "127.0.0.1:8765"; cp /tmp/srma-qt.db.bak "$T/qt/test.db"
grep "^===" /tmp/srma-suite.log
