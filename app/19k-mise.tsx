// ============================================================================
// TAJNÁ MISE „Angličtina na silnici“ (odkaz srma.cz/?mise=silnice, QR z letáku)
// Samostatná obrazovka bez přihlášení a bez ukládání: 10 vět ze silniční údržby
// (skládání z kartiček) + spoj dvojice, na konci nabídka registrace.
// ============================================================================
const MISSION_CODE: string = (() => {
  try {
    return new URLSearchParams(window.location.search).get('mise') === 'silnice' ? 'silnice' : '';
  } catch {
    return '';
  }
})();

type MiseTile = [string, 'n' | 'v' | 'o'];
interface MiseSentence {
  cz: string;
  w: MiseTile[];
  /** kartička navíc (není správná) */
  x: MiseTile;
  /** další správná pořadí (indexy do w) */
  alt?: number[][];
}
const MISE_SENTENCES: MiseSentence[] = [
  { cz: 'Značka leží na chodníku.', w: [['The sign', 'n'], ['is lying', 'v'], ['on', 'o'], ['the pavement', 'n']], x: ['under', 'o'] },
  { cz: 'Ve vozovce je výtluk.', w: [['There is', 'v'], ['a pothole', 'n'], ['in', 'o'], ['the road', 'n']], x: ['at', 'o'] },
  { cz: 'Chybí poklop.', w: [['The manhole cover', 'n'], ['is', 'v'], ['missing', 'o']], x: ['are', 'v'] },
  { cz: 'Semafor na křižovatce nefunguje.', w: [['The traffic lights', 'n'], ['at', 'o'], ['the junction', 'n'], ['are not', 'v'], ['working', 'v']], x: ['is not', 'v'] },
  { cz: 'Obrubník je rozbitý.', w: [['The kerb', 'n'], ['is', 'v'], ['broken', 'o']], x: ['break', 'v'] },
  { cz: 'Vozovka se tu propadla.', w: [['The road', 'n'], ['has sunk', 'v'], ['here', 'o']], x: ['have sunk', 'v'] },
  { cz: 'Z vozovky vytéká voda.', w: [['Water', 'n'], ['is coming', 'v'], ['out of', 'o'], ['the road', 'n']], x: ['into', 'o'] },
  { cz: 'Koš je plný.', w: [['The litter bin', 'n'], ['is', 'v'], ['full', 'o']], x: ['are', 'v'] },
  { cz: 'Na kruhovém objezdu leží strom.', w: [['A tree', 'n'], ['is lying', 'v'], ['on', 'o'], ['the roundabout', 'n']], x: ['in', 'o'] },
  { cz: 'Kde přesně to je?', w: [['Where', 'o'], ['exactly', 'o'], ['is', 'v'], ['it', 'n']], x: ['are', 'v'], alt: [[0, 2, 3, 1]] }
];
const MISE_PAIRS: [string, string][] = [
  ['road', 'vozovka'],
  ['main road', 'hlavní silnice'],
  ['junction', 'křižovatka'],
  ['roundabout', 'kruhový objezd'],
  ['pavement', 'chodník'],
  ['pothole', 'výtluk'],
  ['kerb', 'obrubník'],
  ['manhole cover', 'poklop'],
  ['traffic lights', 'semafor']
];
/** Pořadí překladů v pravém sloupci (zamíchané, pevně) */
const MISE_RIGHT = [6, 2, 8, 0, 5, 3, 7, 1, 4];

const miseSay = (t: string) => speakGerman(t, false, 'en-GB');
/** Kartičky věty v pevně zamíchaném pořadí (správná + kartička navíc) */
function miseBank(s: MiseSentence): MiseTile[] {
  const r = [...s.w, s.x].reverse();
  return [...r.slice(2), ...r.slice(0, 2)];
}

function MiseSentenceStep({ s, onDone }: { s: MiseSentence; onDone: () => void }) {
  const bank = miseBank(s);
  const { picked, gap, add, remove } = useGapPicker();
  const [result, setResult] = useState<'' | 'ok' | 'bad'>('');
  const text = (ids: number[]) => ids.map((i) => bank[i][0]).join(' ');
  const goals = [s.w.map((t) => t[0]).join(' '), ...(s.alt || []).map((o) => o.map((i) => s.w[i][0]).join(' '))];
  const check = () => {
    const ok = goals.includes(text(picked));
    setResult(ok ? 'ok' : 'bad');
    if (ok) miseSay(text(picked));
  };
  const tile = (i: number, onClick: () => void) => (
    <button key={i} type="button" data-mise-tile={bank[i][0]} className={`mise-tile ${bank[i][1]}`} onClick={onClick} disabled={result === 'ok'}>
      {bank[i][0]}
    </button>
  );
  return (
    <>
      <div>
        <p className="mise-label">Oznamovatel říká</p>
        <h1 className="mise-h1">{s.cz}</h1>
      </div>
      <div className="mise-box">
        <p className="mise-label">Tvoje věta</p>
        <div className="mise-answer" data-mise-answer="">
          {picked.length === 0 ? (
            <span className="mise-muted">Ťukej na kartičky dole ve správném pořadí.</span>
          ) : (
            picked.map((i, k) => (
              <React.Fragment key={i}>
                {gap === k && <span data-gap="" className="mise-tile gap">{k + 1}. ?</span>}
                {tile(i, () => {
                  remove(i);
                  setResult('');
                })}
              </React.Fragment>
            ))
          )}
        </div>
      </div>
      <div className="mise-bank">
        {bank.map((_, i) =>
          picked.includes(i)
            ? null
            : tile(i, () => {
                add(i);
                setResult('');
                miseSay(bank[i][0]);
              })
        )}
      </div>
      <div className="mise-legend">
        <span><i className="n" />věci a místa</span>
        <span><i className="v" />slovesa</span>
        <span><i className="o" />ostatní</span>
      </div>
      <div className="mise-bottom">
        {result === 'ok' && (
          <div role="status" className="mise-ok">
            <b>Výborně! Správně.</b>
            <span>{text(picked)}{s.cz.endsWith('?') ? '?' : '.'}</span>
          </div>
        )}
        {result === 'bad' && (
          <div role="status" className="mise-bad">
            Skoro! Zkus to znovu. Jedna kartička navíc do věty nepatří.
          </div>
        )}
        {result === 'ok' ? (
          <button type="button" className="mise-cta" onClick={onDone}>Pokračovat</button>
        ) : (
          <button type="button" className="mise-cta" onClick={check} disabled={picked.length === 0}>Zkontrolovat</button>
        )}
      </div>
    </>
  );
}

function MisePairsStep({ onDone }: { onDone: () => void }) {
  const [sel, setSel] = useState(-1);
  const [matched, setMatched] = useState<number[]>([]);
  const [miss, setMiss] = useState(false);
  const all = matched.length === MISE_PAIRS.length;
  return (
    <>
      <div>
        <h1 className="mise-h1">Spoj dvojice</h1>
        <p className="mise-muted">Ťukni na anglické slovo a potom na jeho překlad.</p>
      </div>
      <div className="mise-pairs">
        <div>
          {MISE_PAIRS.map(([en], i) => (
            <button
              key={en}
              type="button"
              data-mise-left={en}
              disabled={matched.includes(i)}
              className={`mise-pair${matched.includes(i) ? ' ok' : sel === i ? ' sel' : ''}`}
              onClick={() => {
                setSel(i);
                setMiss(false);
                miseSay(en);
              }}
            >
              {en}
            </button>
          ))}
        </div>
        <div>
          {MISE_RIGHT.map((i) => (
            <button
              key={i}
              type="button"
              data-mise-right={MISE_PAIRS[i][1]}
              disabled={matched.includes(i)}
              className={`mise-pair${matched.includes(i) ? ' ok' : ''}`}
              onClick={() => {
                if (sel < 0) return;
                if (sel === i) {
                  setMatched([...matched, i]);
                  setSel(-1);
                  setMiss(false);
                } else setMiss(true);
              }}
            >
              {MISE_PAIRS[i][1]}
            </button>
          ))}
        </div>
      </div>
      <div className="mise-bottom">
        {miss && <div role="status" className="mise-bad">To nesedí, zkus jiný překlad.</div>}
        {all && <button type="button" className="mise-cta" onClick={onDone}>Dokončit misi</button>}
      </div>
    </>
  );
}

/** Celá mise: úvod → 10 vět → dvojice → konec */
function MissionView() {
  const [step, setStep] = useState(-1);
  const total = MISE_SENTENCES.length + 1;
  const toApp = () => {
    window.location.href = '/?kurz=en';
  };
  return (
    <div className="mise" data-mise="">
      <div className="mise-stripe" aria-hidden="true" />
      <div className="mise-wrap">
        {step >= 0 && step < total && (
          <div className="mise-top">
            <p className="mise-label">
              Tajná mise · {step < MISE_SENTENCES.length ? `věta ${step + 1}/${MISE_SENTENCES.length}` : 'slovíčka'}
            </p>
            <div className="mise-bar" aria-hidden="true">
              <div style={{ width: `${Math.round((step / total) * 100)}%` }} />
            </div>
          </div>
        )}
        {step === -1 && (
          <>
            <span className="mise-badge">Tajná mise</span>
            <h1 className="mise-h1 big">Angličtina na silnici</h1>
            <p className="mise-muted">
              Anglicky mluvící oznamovatel hlásí závadu. Nauč se věty, které uslyšíš nejčastěji, a rozuměj mu napoprvé.
            </p>
            <div className="mise-box mise-steps">
              <p><b>1. Poskládej věty</b><span>10 vět o výtlucích, značkách a poklopech</span></p>
              <p><b>2. Spoj slovíčka</b><span>road, junction, roundabout…</span></p>
              <p><b>3. Mise splněna</b><span>Celé to zabere asi 5 minut</span></p>
            </div>
            <div className="mise-bottom">
              <button type="button" className="mise-cta" data-mise-start="" onClick={() => setStep(0)}>Začít misi</button>
              <p className="mise-muted small">Hraješ bez účtu, nic se neukládá. Účet si můžeš založit na konci.</p>
            </div>
          </>
        )}
        {step >= 0 && step < MISE_SENTENCES.length && (
          <React.Fragment key={step}>
            <MiseSentenceStep s={MISE_SENTENCES[step]} onDone={() => setStep(step + 1)} />
          </React.Fragment>
        )}
        {step === MISE_SENTENCES.length && <MisePairsStep onDone={() => setStep(total)} />}
        {step === total && (
          <>
            <span className="mise-badge ok">Mise splněna</span>
            <h1 className="mise-h1 big">Teď už oznamovateli rozumíš!</h1>
            <p className="mise-muted">
              V SrmaLingua najdeš celou angličtinu od A1 po C1: věty skládáš z kartiček, bez psaní. Zdarma a bez reklam.
            </p>
            <div className="mise-bottom">
              <button type="button" className="mise-cta" data-mise-app="" onClick={toApp}>Pokračovat do aplikace</button>
              <button type="button" className="mise-ghost" onClick={() => setStep(-1)}>Hrát misi znovu</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
