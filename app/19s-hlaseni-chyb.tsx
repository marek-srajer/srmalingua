// ============================================================================
// ANONYMNÍ HLÁŠENÍ CHYB (pro hlídač provozu): když aplikace v prohlížeči spadne, pošle se jen
// text chyby, soubor:řádek a verze aplikace (api/clienterr.php). Bez uživatele, IP i cookie; nejvýš 5 za načtení.
// ============================================================================
(function srmaErrorReporter() {
  if (typeof window === 'undefined' || (window as unknown as { __srmaErr?: boolean }).__srmaErr) return;
  (window as unknown as { __srmaErr?: boolean }).__srmaErr = true;
  let left = 5;
  const seen = new Set<string>();
  const ver = ((document.querySelector('script[src*="app.js"]') as HTMLScriptElement | null)?.src.match(/[?&]v=([^&]+)/) || [])[1] || '';
  const send = (msg: string, src: string) => {
    const m = String(msg || '').slice(0, 300);
    if (!m || left <= 0 || seen.has(m)) return;
    // chyby z rozšíření prohlížeče a cizích skriptů nejsou naše
    if (/^(chrome|moz|safari)-extension:/.test(src) || m === 'Script error.') return;
    // proměnné, které do stránky vkládá prohlížeč nebo doplněk (Firefox na iOS, kryptopeněženky, Dark Reader)
    if (/__firefox__|window\.ethereum|DarkReader/.test(m)) return;
    seen.add(m);
    left--;
    try {
      fetch('api/clienterr.php', {
        method: 'POST',
        credentials: 'omit',
        keepalive: true,
        headers: { 'Content-Type': 'application/json', 'X-SRMA-Request': '1' },
        body: JSON.stringify({ m, s: src.slice(0, 200), v: ver })
      }).catch(() => undefined);
    } catch {
      /* hlášení nesmí nic rozbít */
    }
  };
  window.addEventListener('error', (e) => send(e.message, (e.filename || '') + ':' + (e.lineno || 0)));
  window.addEventListener('unhandledrejection', (e) => {
    const r = (e as PromiseRejectionEvent).reason;
    // zamítnutá volání API (např. bez sítě) nejsou chyby aplikace
    if (r && typeof r === 'object' && /fetch|network|síť|Failed to fetch|Load failed/i.test(String((r as Error).message || ''))) return;
    send('Promise: ' + (r instanceof Error ? r.message : String(r)), r instanceof Error && r.stack ? (r.stack.split('\n')[1] || '').trim() : '');
  });
})();
