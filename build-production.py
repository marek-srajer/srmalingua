#!/usr/bin/env python3
"""
SrmaLingua (www.srma.cz) – Self-Contained Production HTML Bundle Generator
Builds standalone index.html and dist/index.html for Endora FTP hosting so the
browser never attempts raw .tsx ES module imports and never renders a blank white screen.
"""
import filecmp
import os
import re
import shutil
import subprocess
import sys

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
# Jádro aplikace je rozdělené do souborů app/NN-nazev.tsx; skládají se v pořadí čísel do jednoho celku
APP_DIR = os.path.join(ROOT_DIR, 'app')
INDEX_PATH = os.path.join(ROOT_DIR, 'index.html')
PUBLIC_DIR = os.path.join(ROOT_DIR, 'public')
DIST_DIR = os.path.join(ROOT_DIR, 'dist')
DIST_INDEX_PATH = os.path.join(DIST_DIR, 'index.html')

os.makedirs(PUBLIC_DIR, exist_ok=True)
os.makedirs(DIST_DIR, exist_ok=True)

# Ensure srmalogo.jpg and srmalogo.jpeg exist in root, public/, and dist/
logo_source = None
for candidate in ['srmalogo.jpg', 'srmalogo.jpeg']:
    candidate_path = os.path.join(ROOT_DIR, candidate)
    if os.path.exists(candidate_path):
        logo_source = candidate_path
        break

if logo_source:
    for target_dir in [ROOT_DIR, PUBLIC_DIR, DIST_DIR]:
        for name in ['srmalogo.jpg', 'srmalogo.jpeg']:
            dst = os.path.join(target_dir, name)
            if os.path.abspath(logo_source) != os.path.abspath(dst) and not (os.path.exists(dst) and filecmp.cmp(logo_source, dst, shallow=False)):
                shutil.copy2(logo_source, dst)

# kopie od Finderu/iCloudu („04b-… 2.tsx“) se nikdy nesmí přidat do sestavení
def _bez_kopii(names, folder):
    for n in sorted(names):
        if n.endswith('.tsx') and ' ' in n:
            print(f'Přeskakuji kopii: {folder}/{n}')
    return [n for n in names if ' ' not in n]

app_parts = sorted(f for f in _bez_kopii(os.listdir(APP_DIR), 'app') if f.endswith('.tsx'))
if not app_parts:
    sys.exit('Chybí zdrojové soubory aplikace ve složce app/.')
tsx_source = ''
for part in app_parts:
    with open(os.path.join(APP_DIR, part), 'r', encoding='utf-8') as f:
        tsx_source += f.read()

# Prepare source for browser execution without ES module import/export
browser_tsx = re.sub(
    r"import\s+React\s*,\s*\{\s*useState\s*,\s*useEffect\s*,\s*useMemo\s*\}\s*from\s*'react'\s*;",
    "const { useState, useEffect, useMemo } = React;",
    tsx_source
)
browser_tsx = browser_tsx.replace(
    "export default function App()",
    "function App()"
)
# Jádro končí bez exportu – za něj se v prohlížeči vloží kód kurzu a teprve pak
# `window.__SrmaLinguaApp = App` (viz bootSrmaLingua níže)
browser_tsx += "\n;\n"

# Precompile TSX -> plain JS here, so browsers don't download Babel (~2.9 MB)
# and compile the app on every visit. Needs TypeScript (`npm install`).
TRANSPILE_JS = """
const ts = require('typescript');
let src = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (c) => (src += c));
process.stdin.on('end', () => {
  const out = ts.transpileModule(src, {
    fileName: 'n_m_ina_2000.tsx',
    compilerOptions: { jsx: ts.JsxEmit.React, target: ts.ScriptTarget.ES2019 }
  });
  process.stdout.write(out.outputText);
});
"""
npm_root = subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True).stdout.strip()
node_env = dict(os.environ, NODE_PATH=os.pathsep.join([os.path.join(ROOT_DIR, 'node_modules'), npm_root]))
compiled_js = subprocess.run(
    ['node', '-e', TRANSPILE_JS], input=browser_tsx, capture_output=True,
    text=True, encoding='utf-8', env=node_env, check=True
).stdout

# --- Jádro aplikace -> app.js (samostatný soubor: prohlížeč si ho pamatuje i předkompilovaný) ---
import hashlib
# Bez zmenšování: soubor zůstává po řádcích, takže se dá nasadit malým rozdílem (diffem)
app_js = compiled_js
APP_FILE = 'app.js?v=' + hashlib.sha256(app_js.encode('utf-8')).hexdigest()[:10]
for public_root in [ROOT_DIR, DIST_DIR]:
    with open(os.path.join(public_root, 'app.js'), 'w', encoding='utf-8') as out:
        out.write(app_js)
print(f"Jádro app.js: {len(app_js)} bytes")

# --- Kurzy (kurzy/<id>.tsx) -> dist/kurzy/<id>.js, načítají se až v prohlížeči ---
COURSES_DIR = os.path.join(ROOT_DIR, 'kurzy')
COURSE_FILES = {}
for public_root in [ROOT_DIR, DIST_DIR]:
    os.makedirs(os.path.join(public_root, 'kurzy'), exist_ok=True)
for fname in sorted(_bez_kopii(os.listdir(COURSES_DIR), 'kurzy')):
    if not fname.endswith('.tsx'):
        continue
    cid = fname[:-4]
    with open(os.path.join(COURSES_DIR, fname), 'r', encoding='utf-8') as cf:
        course_src = cf.read()
    course_js = subprocess.run(
        ['node', '-e', TRANSPILE_JS], input=course_src, capture_output=True,
        text=True, encoding='utf-8', env=node_env, check=True
    ).stdout
    digest = hashlib.sha256(course_js.encode('utf-8')).hexdigest()[:10]
    COURSE_FILES[cid] = 'kurzy/' + cid + '.js?v=' + digest
    for public_root in [ROOT_DIR, DIST_DIR]:
        with open(os.path.join(public_root, 'kurzy', cid + '.js'), 'w', encoding='utf-8') as out:
            out.write(course_js)
    print(f"Kurz {cid}: {len(course_js)} bytes")
import json as _json
COURSE_FILES_JSON = _json.dumps(COURSE_FILES)

# --- boot.js: spuštění aplikace, nouzová obrazovka při chybě a service worker (dřív vložené v index.html) ---
BOOT_JS = """// SrmaLingua – spuštění aplikace (vygenerováno build-production.py, neupravovat ručně)
(function () {
  var COURSE_FILES = %(courses)s;
  var APP_FILE = %(app)s;
  var courseId = 'de';
  try {
    var wanted = new URLSearchParams(window.location.search).get('kurz') || localStorage.getItem('srma_course') || 'de';
    if (COURSE_FILES[wanted]) courseId = wanted;
  } catch (e) {}
  // kurz se začne stahovat hned, souběžně s Reactem
  try {
    var l = document.createElement('link');
    l.rel = 'preload'; l.as = 'script'; l.href = './' + COURSE_FILES[courseId];
    document.head.appendChild(l);
  } catch (e) {}

  function el(tag, style, text) {
    var e = document.createElement(tag);
    if (style) e.setAttribute('style', style);
    if (text) e.textContent = text;
    return e;
  }
  function renderFatalFallback(title, details) {
    var rootEl = document.getElementById('root');
    if (!rootEl) return;
    var wrap = el('div', 'min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:#0f172a;color:#f8fafc;font-family:sans-serif;');
    var box = el('div', 'max-width:480px;width:100%%;background:#1e293b;border:2px solid #f43f5e;border-radius:24px;padding:28px;text-align:center;');
    var img = el('img', 'width:56px;height:56px;margin:0 auto 12px auto;display:block;');
    img.src = './logo.svg'; img.alt = 'SrmaLingua Logo';
    box.appendChild(img);
    box.appendChild(el('h2', 'margin:0 0 8px 0;font-size:18px;font-weight:800;', title));
    box.appendChild(el('p', 'margin:0 0 16px 0;font-size:13px;color:#cbd5e1;line-height:1.5;word-break:break-word;', details));
    var btns = el('div', 'display:flex;flex-direction:column;gap:8px;');
    var b1 = el('button', 'padding:12px 16px;border-radius:14px;border:none;background:#2BB673;color:#fff;font-weight:800;font-size:13px;cursor:pointer;', 'Zkusit znovu načíst stránku');
    b1.addEventListener('click', function () { window.location.reload(); });
    var b2 = el('button', 'padding:10px 16px;border-radius:14px;border:1px solid #475569;background:#334155;color:#e2e8f0;font-weight:700;font-size:12px;cursor:pointer;', 'Vymazat mezipaměť prohlížeče a obnovit');
    b2.addEventListener('click', function () { try { localStorage.clear(); } catch (e) {} window.location.reload(); });
    btns.appendChild(b1); btns.appendChild(b2); box.appendChild(btns);
    box.appendChild(el('p', 'margin:14px 0 0 0;font-size:11px;color:#94a3b8;', 'SrmaLingua (www.srma.cz) • Provozovatel: Marek Šrajer, Malá Bělá 134, Bakov nad Jizerou, IČO: 19177682'));
    wrap.appendChild(box);
    rootEl.textContent = '';
    rootEl.appendChild(wrap);
  }

  window.addEventListener('error', function (ev) {
    var rootEl = document.getElementById('root');
    if (rootEl && rootEl.querySelector('#srma-boot-loader')) {
      renderFatalFallback('Chyba při spouštění aplikace SrmaLingua', (ev && ev.message) ? ev.message : 'Nepodařilo se inicializovat skript aplikace.');
    }
  });

  function mountSrmaLingua() {
    try {
      var AppComponent = window.__SrmaLinguaApp;
      var rootEl = document.getElementById('root');
      if (rootEl && AppComponent) {
        ReactDOM.createRoot(rootEl).render(React.createElement(AppComponent));
      } else {
        renderFatalFallback('Nepodařilo se připojit hlavní komponentu App', 'Komponenta SrmaLingua nebyla nalezena po kompilaci.');
      }
    } catch (err) {
      renderFatalFallback('Chyba při inicializaci SrmaLingua', err && err.message ? err.message : String(err));
    }
  }

  function bootSrmaLingua() {
    try {
      if (typeof React === 'undefined' || typeof ReactDOM === 'undefined') {
        renderFatalFallback('Knihovna React se nenačetla', 'Zkontrolujte prosím připojení k internetu a obnovte stránku (www.srma.cz).');
        return;
      }
      // Jádro (app.js) a kurz (kurzy/<id>.js) se stahují souběžně a spustí se v pořadí
      window.__SRMA_COURSE = courseId;
      window.__SRMA_COURSE_FILES = COURSE_FILES;
      var failed = false;
      var addScript = function (src, onload) {
        var s = document.createElement('script');
        s.src = './' + src;
        s.async = false;
        s.onerror = function () {
          if (failed) return;
          failed = true;
          renderFatalFallback('Aplikace se nenačetla', 'Soubor ' + src.split('?')[0] + ' se nepodařilo stáhnout. Zkontrolujte připojení k internetu a obnovte stránku.');
        };
        if (onload) s.onload = onload;
        document.head.appendChild(s);
      };
      addScript(APP_FILE);
      addScript(COURSE_FILES[courseId], function () {
        if (failed) return;
        window.__SrmaLinguaApp = typeof App !== 'undefined' ? App : window.App;
        mountSrmaLingua();
      });
    } catch (err) {
      renderFatalFallback('Chyba při inicializaci SrmaLingua', err && err.message ? err.message : String(err));
    }
  }

  // boot.js je v hlavičce před Reactem: aplikaci spustíme, až je stránka načtená (React i #root už existují)
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootSrmaLingua);
  else bootSrmaLingua();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }
})();
""" % {'courses': COURSE_FILES_JSON, 'app': _json.dumps(APP_FILE)}
BOOT_FILE = 'boot.js?v=' + hashlib.sha256(BOOT_JS.encode('utf-8')).hexdigest()[:10]
for _d in (ROOT_DIR, DIST_DIR):
    with open(os.path.join(_d, 'boot.js'), 'w', encoding='utf-8') as _f:
        _f.write(BOOT_JS)


# Nový vzhled: barvy Tailwindu přemapované na paletu z návrhu (tools/retheme.py); verze v adrese kvůli mezipaměti
subprocess.run(['python3', os.path.join(ROOT_DIR, 'tools', 'retheme.py')], check=True)
CSS_VER = hashlib.sha256(open(os.path.join(PUBLIC_DIR, 'tailwind.css'), 'rb').read()).hexdigest()[:10]

HTML_TEMPLATE = f"""<!DOCTYPE html>
<html lang="cs">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>SrmaLingua – němčina, angličtina a španělština zdarma</title>
    <meta name="description" content="Naučte se německy, anglicky i španělsky zdarma: zhruba 2500 nejdůležitějších slovíček A1–C1 v každém jazyce, chytré opakování a skládání vět bez psaní." />
    <link rel="canonical" href="https://www.srma.cz/" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://www.srma.cz/" />
    <meta property="og:title" content="SrmaLingua | Němčina, angličtina a španělština chytře a bez psaní" />
    <meta property="og:description" content="Zhruba 2500 nejdůležitějších slovíček v němčině, angličtině i španělštině a trénink slovosledu skládáním přehledných bloků. Zdarma a bez reklam." />
    <meta property="og:image" content="https://www.srma.cz/og-image.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:locale" content="cs_CZ" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="SrmaLingua | Němčina, angličtina a španělština chytře a bez psaní" />
    <meta name="twitter:description" content="Zhruba 2500 nejdůležitějších slovíček v němčině, angličtině i španělštině a trénink slovosledu skládáním přehledných bloků. Zdarma a bez reklam." />
    <meta name="twitter:image" content="https://www.srma.cz/og-image.png" />
    <script type="application/ld+json">
      {{
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "name": "SrmaLingua",
        "url": "https://www.srma.cz",
        "description": "Výuka němčiny, angličtiny a španělštiny online: pro každý jazyk zhruba 2500 nejdůležitějších slovíček (A1–C1) a trénink větné skladby skládáním bloků bez psaní na klávesnici.",
        "applicationCategory": "EducationalApplication",
        "operatingSystem": "Web",
        "inLanguage": ["cs", "de", "en", "es"],
        "isAccessibleForFree": true,
        "author": {{ "@type": "Person", "name": "Marek Šrajer" }},
        "sameAs": [
          "https://www.facebook.com/profile.php?id=61596492007553",
          "https://www.instagram.com/srmalingua/",
          "https://www.tiktok.com/@srmalingua",
          "https://www.youtube.com/@srmalingua"
        ],
        "offers": {{
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "CZK"
        }}
      }}
    </script>
    <script type="application/ld+json">
{{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {{
      "@type": "Question",
      "name": "Je SrmaLingua opravdu zdarma?",
      "acceptedAnswer": {{
        "@type": "Answer",
        "text": "Ano. Celá aplikace je zdarma, bez reklam a bez sledovacích cookies. Provoz je možné dobrovolně podpořit."
      }}
    }},
    {{
      "@type": "Question",
      "name": "Jaké jazyky se v SrmaLingua naučím?",
      "acceptedAnswer": {{
        "@type": "Answer",
        "text": "Němčinu, angličtinu a španělštinu. Pro každý jazyk je připraveno zhruba 2500 nejdůležitějších slovíček a lekce od úrovně A1 po C1."
      }}
    }},
    {{
      "@type": "Question",
      "name": "Musím umět anglicky, abych se učil(a) němčinu?",
      "acceptedAnswer": {{
        "@type": "Answer",
        "text": "Nemusíte. Všechno se vysvětluje česky a věty se překládají z češtiny – němčina ani španělština se neučí přes angličtinu."
      }}
    }},
    {{
      "@type": "Question",
      "name": "Proč se v aplikaci nepíše na klávesnici?",
      "acceptedAnswer": {{
        "@type": "Answer",
        "text": "Věty skládáte z barevných bloků. Barvy ukazují slovní druhy, takže je vidět stavba věty (třeba německé pravidlo, že sloveso stojí na 2. místě). Hodí se to i na mobilu."
      }}
    }},
    {{
      "@type": "Question",
      "name": "Potřebuji účet?",
      "acceptedAnswer": {{
        "@type": "Answer",
        "text": "Vyzkoušet to můžete hned jako host. Po registraci zdarma se ukládá váš postup a odemkne se celý kurz A1–C1, Trezor slovíček, žebříček a výzvy s přáteli."
      }}
    }},
    {{
      "@type": "Question",
      "name": "Je to vhodné i pro školy?",
      "acceptedAnswer": {{
        "@type": "Answer",
        "text": "Ano. Učitel si může požádat o učitelský účet, založit školní třídu, zadávat žákům lekce a sledovat jejich pokrok."
      }}
    }}
  ]
}}
    </script>
    <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
    <link rel="icon" type="image/png" sizes="32x32" href="./favicon-32.png" />
    <link rel="apple-touch-icon" href="./apple-touch-icon.png" />
    <link rel="manifest" href="./manifest.webmanifest" />
    <meta name="theme-color" content="#2BB673" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-title" content="SrmaLingua" />
    <!-- Tailwind 3.4.17: předgenerované styly (generuje se z tříd v TSX, viz CLAUDE.md) -->
    <link href="./tailwind.css?v={CSS_VER}" rel="stylesheet" />
    <!-- Písmo, React i Tailwind se načítají z vlastního serveru (žádné předávání IP adres Googlu ani CDN) -->
    <link rel="preload" href="./fonts/nunito-latin.woff2" as="font" type="font/woff2" crossorigin />
    <link href="./nunito.css" rel="stylesheet" />
    <style>
      html,
      body,
      #root {{
        width: 100%;
        max-width: 100%;
        min-height: 100vh;
        margin: 0;
        padding: 0;
      }}
      /* jen body: jeho overflow se přenese na okno, takže body nebude posuvný kontejner */
      body {{
        overflow-x: hidden;
      }}
      #root {{
        overflow-x: clip;
      }}
      /* clip místo hidden: hidden dělá z obalu posuvný kontejner a rozbije „sticky“ boční panel */
      div.overflow-x-hidden,
      main.overflow-x-hidden {{
        overflow-x: clip;
      }}
      body {{
        font-family: 'Nunito', -apple-system, BlinkMacSystemFont, sans-serif;
      }}
    </style>
    <!-- Jádro a kurz se začnou stahovat hned, souběžně s Reactem -->
    <link rel="preload" href="./{APP_FILE}" as="script" />
    <!-- Spouštění aplikace je v samostatném souboru: CSP pak nemusí povolovat vložené skripty -->
    <script src="./{BOOT_FILE}"></script>
    <!-- React 18.3.1 UMD z vlastního serveru -->
    <script src="./react.production.min.js"></script>
    <script src="./react-dom.production.min.js"></script>
  </head>
  <body class="bg-[#F7F9FC] dark:bg-slate-950 text-slate-800 dark:text-slate-100 antialiased transition-colors duration-200">
    <noscript>
      <h1>SrmaLingua – výuka němčiny, angličtiny a španělštiny online</h1>
      <p>SrmaLingua je bezplatná webová aplikace pro výuku němčiny, angličtiny a španělštiny. Pro každý jazyk se naučíte zhruba 2500 nejdůležitějších slovíček (A1–C1) a trénujete větnou skladbu skládáním barevných bloků bez psaní na klávesnici.</p>
      <ul>
        <li>Zhruba 2500 nejdůležitějších německých, anglických i španělských slovíček s chytrým opakováním</li>
        <li>Trénink slovosledu a pravidla V2 bez psaní</li>
        <li>Chybovník, poslechová cvičení a procvičování rodů der, die, das</li>
      </ul>
      <p>Pro spuštění aplikace prosím povolte JavaScript.</p>
      <p>Přehledy zdarma: <a href="/nemecka-slovicka-a1/">Německá slovíčka A1</a>, <a href="/nemecka-slovicka-a2/">A2</a>, <a href="/nemecka-slovicka-b1/">B1</a>, <a href="/nemecka-slovicka-b2/">B2</a>, <a href="/nemecka-slovicka-c1/">C1</a> · <a href="/anglicka-slovicka-a1/">Anglická slovíčka A1</a>, <a href="/anglicka-slovicka-a2/">A2</a>, <a href="/anglicka-slovicka-b1/">B1</a>, <a href="/anglicka-slovicka-b2/">B2</a>, <a href="/anglicka-slovicka-c1/">C1</a> · <a href="/spanelska-slovicka-a1/">Španělská slovíčka A1</a>, <a href="/spanelska-slovicka-a2/">A2</a>, <a href="/spanelska-slovicka-b1/">B1</a>, <a href="/spanelska-slovicka-b2/">B2</a>, <a href="/spanelska-slovicka-c1/">C1</a> · <a href="/der-die-das/">Der, die, das</a>, <a href="/slovosled-v2/">Slovosled V2</a>, <a href="/perfektum/">Perfektum</a>, <a href="/vedlejsi-vety-weil-dass/">Weil a dass</a>, <a href="/treti-pad-dativ/">3. pád</a>, <a href="/mnozne-cislo/">Množné číslo</a>, <a href="/pasivum/">Trpný rod</a>, <a href="/konjunktiv-ii/">Konjunktiv II</a> · Nepravidelná slovesa: <a href="/nemecka-nepravidelna-slovesa/">němčina</a>, <a href="/anglicka-nepravidelna-slovesa/">angličtina</a>, <a href="/spanelska-nepravidelna-slovesa/">španělština</a> · Pro děti: <a href="/anglicka-slovicka-pro-deti/">Anglická slovíčka s obrázky</a>, <a href="/pracovni-listy-anglictina-pro-deti/">Pracovní listy</a>, <a href="/anglictina-pro-deti-aplikace/">Angličtina pro děti</a> · <a href="/pro-ucitele/">Pro učitele</a></p>
    </noscript>
    <!-- Visible Initial Loading / Error Boundary Container (Never silently white) -->
    <div id="root">
      <div
        id="srma-boot-loader"
        style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:#FFF8EE;color:#262A4A;font-family:'Nunito',sans-serif;"
      >
        <div
          style="max-width:420px;width:100%;background:#ffffff;border:2px solid #ECE3D6;border-bottom:4px solid #DAD1C3;border-radius:24px;padding:28px;text-align:center;box-shadow:0 10px 25px -5px rgba(0,0,0,0.06);"
        >
          <img
            src="./logo.svg"
            alt="SrmaLingua Logo"
            style="width:64px;height:64px;margin:0 auto 14px auto;display:block;"
          />
          <div style="margin:0 0 6px 0;font-size:22px;font-weight:900;color:#1A1D38;">
            Srma<span style="color:#2BB673;">Lingua</span>
          </div>
          <p id="srma-boot-status" style="margin:0;font-size:13px;font-weight:700;color:#64748b;">
            Načítání výukového prostředí…
          </p>
        </div>
      </div>
      <!-- Statický obsah pro vyhledávače a prohlížeče bez JavaScriptu; aplikace ho po načtení nahradí -->
      <main id="srma-static" style="max-width:760px;margin:0 auto;padding:32px 20px 48px;color:#262A4A;font-family:'Nunito',sans-serif;line-height:1.6;background:#FFF8EE;">
        <h1 style="font-size:28px;line-height:1.25;margin:0 0 10px;">SrmaLingua – němčina, angličtina a španělština online zdarma</h1>
        <p>SrmaLingua je bezplatná webová aplikace pro Čechy, kteří se chtějí naučit <strong>německy, anglicky nebo španělsky</strong>. V každém jazyce vás provede zhruba 2500 nejdůležitějšími slovíčky od úrovně A1 po C1 a naučí vás správně stavět věty – bez biflování tabulek a bez psaní na klávesnici.</p>
        <h2 style="font-size:20px;margin:24px 0 6px;">Jak to funguje</h2>
        <ul>
          <li><strong>Skládání vět z barevných bloků:</strong> barvy ukazují slovní druhy, takže hned vidíte stavbu věty – třeba německé pravidlo „sloveso na 2. místě“.</li>
          <li><strong>Výuka přímo z češtiny:</strong> vysvětlení i překlady jsou česky, cizí jazyk se neučí přes angličtinu.</li>
          <li><strong>Trezor slovíček s chytrým opakováním:</strong> slovíčka se připomenou těsně předtím, než byste je zapomněli.</li>
          <li><strong>Chybovník, poslech a testy:</strong> věty s chybou si procvičíte znovu, výslovnost si pustíte jedním klepnutím.</li>
          <li><strong>Motivace:</strong> denní cíl, série dní, žebříček, výzvy a živé souboje s přáteli.</li>
        </ul>
        <h2 style="font-size:20px;margin:24px 0 6px;">Časté otázky</h2>
            <h3 style="font-size:16px;margin:16px 0 4px;">Je SrmaLingua opravdu zdarma?</h3>
            <p style="margin:0;">Ano. Celá aplikace je zdarma, bez reklam a bez sledovacích cookies. Provoz je možné dobrovolně podpořit.</p>
            <h3 style="font-size:16px;margin:16px 0 4px;">Jaké jazyky se v SrmaLingua naučím?</h3>
            <p style="margin:0;">Němčinu, angličtinu a španělštinu. Pro každý jazyk je připraveno zhruba 2500 nejdůležitějších slovíček a lekce od úrovně A1 po C1.</p>
            <h3 style="font-size:16px;margin:16px 0 4px;">Musím umět anglicky, abych se učil(a) němčinu?</h3>
            <p style="margin:0;">Nemusíte. Všechno se vysvětluje česky a věty se překládají z češtiny – němčina ani španělština se neučí přes angličtinu.</p>
            <h3 style="font-size:16px;margin:16px 0 4px;">Proč se v aplikaci nepíše na klávesnici?</h3>
            <p style="margin:0;">Věty skládáte z barevných bloků. Barvy ukazují slovní druhy, takže je vidět stavba věty (třeba německé pravidlo, že sloveso stojí na 2. místě). Hodí se to i na mobilu.</p>
            <h3 style="font-size:16px;margin:16px 0 4px;">Potřebuji účet?</h3>
            <p style="margin:0;">Vyzkoušet to můžete hned jako host. Po registraci zdarma se ukládá váš postup a odemkne se celý kurz A1–C1, Trezor slovíček, žebříček a výzvy s přáteli.</p>
            <h3 style="font-size:16px;margin:16px 0 4px;">Je to vhodné i pro školy?</h3>
            <p style="margin:0;">Ano. Učitel si může požádat o učitelský účet, založit školní třídu, zadávat žákům lekce a sledovat jejich pokrok.</p>
        <h2 style="font-size:20px;margin:24px 0 6px;">Přehledy zdarma</h2>
        <p><a href="/nemecka-slovicka-a1/">Německá slovíčka A1</a>, <a href="/nemecka-slovicka-a2/">A2</a>, <a href="/nemecka-slovicka-b1/">B1</a>, <a href="/nemecka-slovicka-b2/">B2</a>, <a href="/nemecka-slovicka-c1/">C1</a> · <a href="/anglicka-slovicka-a1/">Anglická slovíčka A1</a>, <a href="/anglicka-slovicka-a2/">A2</a>, <a href="/anglicka-slovicka-b1/">B1</a>, <a href="/anglicka-slovicka-b2/">B2</a>, <a href="/anglicka-slovicka-c1/">C1</a> · <a href="/spanelska-slovicka-a1/">Španělská slovíčka A1</a>, <a href="/spanelska-slovicka-a2/">A2</a>, <a href="/spanelska-slovicka-b1/">B1</a>, <a href="/spanelska-slovicka-b2/">B2</a>, <a href="/spanelska-slovicka-c1/">C1</a> · <a href="/der-die-das/">Der, die, das</a>, <a href="/slovosled-v2/">Slovosled V2</a>, <a href="/perfektum/">Perfektum</a>, <a href="/vedlejsi-vety-weil-dass/">Weil a dass</a>, <a href="/treti-pad-dativ/">3. pád</a>, <a href="/mnozne-cislo/">Množné číslo</a>, <a href="/pasivum/">Trpný rod</a>, <a href="/konjunktiv-ii/">Konjunktiv II</a> · Nepravidelná slovesa: <a href="/nemecka-nepravidelna-slovesa/">němčina</a>, <a href="/anglicka-nepravidelna-slovesa/">angličtina</a>, <a href="/spanelska-nepravidelna-slovesa/">španělština</a> · Pro děti: <a href="/anglicka-slovicka-pro-deti/">Anglická slovíčka s obrázky</a>, <a href="/pracovni-listy-anglictina-pro-deti/">Pracovní listy</a>, <a href="/anglictina-pro-deti-aplikace/">Angličtina pro děti</a> · <a href="/pro-ucitele/">Pro učitele</a></p>
      </main>
    </div>


  </body>
</html>
"""

with open(INDEX_PATH, 'w', encoding='utf-8') as f:
    f.write(HTML_TEMPLATE)

with open(DIST_INDEX_PATH, 'w', encoding='utf-8') as f:
    f.write(HTML_TEMPLATE)

# Small WebP logo used by the app (the large JPG stays only as a fallback)
if os.path.exists(os.path.join(ROOT_DIR, 'srmalogo.webp')):
    for target_dir in [PUBLIC_DIR, DIST_DIR]:
        dst = os.path.join(target_dir, 'srmalogo.webp')
        if not (os.path.exists(dst) and filecmp.cmp(os.path.join(ROOT_DIR, 'srmalogo.webp'), dst, shallow=False)):
            shutil.copy2(os.path.join(ROOT_DIR, 'srmalogo.webp'), target_dir)

# Nový vzhled: barvy Tailwindu přemapované na paletu z návrhu (tools/retheme.py)
for name in ['tailwind.css', 'nunito.css']:
    shutil.copy2(os.path.join(PUBLIC_DIR, name), DIST_DIR)
os.makedirs(os.path.join(DIST_DIR, 'fonts'), exist_ok=True)
for name in os.listdir(os.path.join(PUBLIC_DIR, 'fonts')):
    shutil.copy2(os.path.join(PUBLIC_DIR, 'fonts', name), os.path.join(DIST_DIR, 'fonts'))

# Namluvené zvuky (pohádky, slovíčka a pokyny dětského režimu) – public/audio/
shutil.copytree(os.path.join(PUBLIC_DIR, 'audio'), os.path.join(DIST_DIR, 'audio'), dirs_exist_ok=True,
                copy_function=lambda src, dst: None if os.path.exists(dst) and filecmp.cmp(src, dst, shallow=False) else shutil.copy2(src, dst))

# robots.txt and sitemap.xml for search engines
for name in ['robots.txt', 'llms.txt', 'sitemap.xml', 'tailwind.css', 'podpora-qr.png', 'manifest.webmanifest', 'sw.js',
             'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png',
             'logo.svg', 'favicon.svg', 'favicon-32.png', 'og-image.png', '404.html', 'send-mail.php']:
    src, dst = os.path.join(PUBLIC_DIR, name), os.path.join(DIST_DIR, name)
    if os.path.exists(src) and not (os.path.exists(dst) and filecmp.cmp(src, dst, shallow=False)):
        shutil.copy2(src, DIST_DIR)

# Statické stránky pro vyhledávače (slovíčka A1–B2, der/die/das, slovosled V2)
seo = subprocess.run(['node', os.path.join(ROOT_DIR, 'seo-pages.js'), os.path.join(ROOT_DIR, 'kurzy', 'de.tsx'), DIST_DIR,
                      os.path.join(ROOT_DIR, 'kurzy', 'en.tsx'), os.path.join(ROOT_DIR, 'kurzy', 'es.tsx')],
                     capture_output=True, text=True)
print(seo.stdout.strip() or seo.stderr.strip())

# Browser cache rules for images
if os.path.exists(os.path.join(PUBLIC_DIR, '.htaccess')):
    shutil.copy2(os.path.join(PUBLIC_DIR, '.htaccess'), DIST_DIR)

# Copy the PHP + MySQL backend (public/api) to dist/api for FTP upload
API_SRC = os.path.join(PUBLIC_DIR, 'api')
if os.path.isdir(API_SRC):
    # config.php (hesla) a install.php se nikdy nekopírují – vyplněný dist/api/config.php zůstane nedotčený
    shutil.copytree(API_SRC, os.path.join(DIST_DIR, 'api'), dirs_exist_ok=True,
                    ignore=shutil.ignore_patterns('config.php', 'install.php', '.DS_Store'),
                    copy_function=lambda src, dst: None if os.path.exists(dst) and filecmp.cmp(src, dst, shallow=False) else shutil.copy2(src, dst))

# Názvy lekcí a zadání vět pro provoz.srma.cz (Kde lidé odpadají) – až po zkopírování api/
lekce = subprocess.run(['node', os.path.join(ROOT_DIR, 'tools', 'lekce-json.cjs'), DIST_DIR], capture_output=True, text=True)
print(lekce.stdout.strip() or lekce.stderr.strip())

print("Successfully generated self-contained index.html and dist/index.html!")
print("index.html size:", os.path.getsize(INDEX_PATH), "bytes")
print("dist/index.html size:", os.path.getsize(DIST_INDEX_PATH), "bytes")
