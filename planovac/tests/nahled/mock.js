// Podvržené API pro náhled vzhledu (jen místně, nenasazuje se). Tvary odpovědí podle api/lib/*.php.
(function () {
  const pad = (n) => String(n).padStart(2, '0');
  const utc = (d) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:00`;
  // pondělí tohoto týdne v Praze; v zimě je Praha UTC+1
  const now = new Date();
  const local = new Date(now.getTime() + 3600e3);
  const mon = new Date(Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate() - ((local.getUTCDay() + 6) % 7)));
  const at = (day, hm) => { const [h, m] = hm.split(':').map(Number); return utc(new Date(mon.getTime() + day * 864e5 + (h - 1) * 3600e3 + m * 60e3)); };

  const projects = [
    { id: 1, name: 'SrmaLingua', role: 'admin', langs: ['de', 'en', 'es'], default_time: null, folders: ['youtube', 'reely'] },
    { id: 2, name: 'Mapcap', role: 'admin', langs: [], default_time: '21:00', folders: ['Mapcap'] },
    { id: 3, name: 'Ringbreak', role: 'admin', langs: [], default_time: '22:00', folders: ['Ringbreak'] },
    { id: 4, name: 'Charm Reality', role: 'admin', langs: [], default_time: '18:00', folders: [] },
  ];
  let current = 1;
  const name = (id) => projects.find((p) => p.id === id).name;

  let tid = 1;
  const T = (platform, status, extra) => ({ id: tid++, platform, title: platform === 'youtube' ? extra?.title || null : null, caption_override: null, status, attempts: status === 'error' ? 3 : 0, next_attempt_at: null,
    remote_url: status === 'published' ? 'https://example.invalid/v' : null, error_message: null, published_at: null, uploaded: status === 'published' ? 1 : 0, stats: null, stats_at: null, ...(extra || {}) });
  let pid = 100;
  const P = (brand, day, hm, title, nets, status, o) => {
    const id = pid++;
    const targets = nets.map((n) => T(n, status, { title }));
    return { id, brand_id: brand, drive_file_id: 'f' + id, drive_file_name: title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.mp4', drive_thumb_id: null, video_bytes: 2600000,
      lang: o?.lang || 'cs', kind: o?.kind || 'short', media_type: o?.media_type || 'video', media: o?.media || [], caption: 'Popisek příspěvku.\n#hashtag', publish_at: at(day, hm),
      status: status === 'published' ? 'published' : 'scheduled', file_deleted_at: null, created_at: at(-3, '10:00'), targets };
  };
  const stats = (views, stayed, avg) => ({ views, likes: Math.round(views / 25), comments: Math.round(views / 300), ...(stayed != null ? { stayed_pct: stayed, avg_pct: avg, retention: [1.1, 0.8, 0.6] } : {}) });
  const ALL3 = ['youtube', 'instagram', 'facebook'];
  const posts = [
    // tento týden
    P(1, 1, '17:30', 'Proč Němci počítají pozpátku?', ALL3, 'pending', { lang: 'de' }),
    P(1, 2, '15:30', 'Bin, bist, nebo ist? Máš 3 vteřiny', ALL3, 'pending', { lang: 'de' }),
    P(1, 3, '19:30', '3 falešní přátelé v angličtině, které zná každý', ALL3, 'pending', { lang: 'en' }),
    P(1, 4, '17:30', 'Ser, nebo estar?', ALL3, 'pending', { lang: 'es' }),
    P(2, 1, '21:00', 'Widest countries on Earth, Part 1', ALL3, 'pending'),
    P(2, 2, '21:00', 'Mirror the map, Part 2', ALL3, 'pending'),
    P(2, 5, '23:00', 'They laughed at Portugal', ALL3, 'pending'),
    P(3, 1, '22:00', 'Who breaks out first? #3', ['youtube', 'facebook'], 'pending'),
    P(3, 2, '22:00', 'A very fast ball. 2 hits per tile #2', ['youtube', 'facebook'], 'pending'),
    P(3, 3, '22:00', 'Big or small? Size matters #4', ['youtube', 'facebook'], 'pending'),
    // zveřejněné se statistikami
    P(1, -1, '15:30', 'Proč je holka v němčině TO?', ALL3, 'published', { lang: 'de' }),
    P(1, -3, '15:30', 'Proč Němci mluví pozpátku?', ALL3, 'published', { lang: 'de' }),
    P(1, -5, '19:30', '3 falešní přátelé v angličtině', ALL3, 'published', { lang: 'en' }),
    P(3, -2, '22:00', 'Can the ball reach the center? #1', ['youtube', 'facebook'], 'published'),
    P(2, -4, '21:00', 'Every country that touches the sea', ALL3, 'published'),
    P(1, -9, '17:30', 'Dlouhé video: 10 chyb v němčině', ['youtube'], 'published', { kind: 'long', lang: 'de' }),
  ];
  const setStats = (i, s) => { posts[i].targets[0].stats = s; posts[i].targets[0].stats_at = utc(new Date(now - 2 * 3600e3)); };
  setStats(10, stats(4800, 61, 74)); posts[10].targets[1].stats = stats(1200); posts[10].targets[2].stats = stats(300);
  setStats(11, stats(2000, 52, 66));
  setStats(12, stats(1100, 44, 58));
  setStats(13, stats(310, 47, 81));
  setStats(14, stats(950));
  posts[15].drive_thumb_id = 'thumb-long';
  // chyba: YouTube spadl, Instagram a Facebook čekají
  const bad = P(1, 0, '19:30', 'Slovíčka do kuchyně (chyba nahrání)', ALL3, 'pending', { lang: 'en' });
  bad.publish_at = utc(new Date(now - 30 * 60e3));
  bad.targets[0].status = 'error'; bad.targets[0].attempts = 3; bad.targets[0].error_message = 'YouTube: HTTP 403 – quotaExceeded. Zkus to znovu zítra.';
  posts.push(bad);
  // obrázkový příspěvek
  posts.push(P(1, 5, '15:30', 'Karusel: 5 vět na nádraží', ['instagram', 'facebook'], 'pending', { lang: 'de', media_type: 'images', media: [{ id: 'img1', name: 'grafika.png' }, { id: 'img2', name: 'foto.jpg' }] }));
  posts.forEach((p) => { p.project = name(p.brand_id); });

  const acc = (brand, platform, display, status) => ({ id: brand * 10 + ['youtube', 'instagram', 'facebook'].indexOf(platform), brand_id: brand, platform, external_id: 'x', display_name: display, avatar_url: null, token_expires_at: null, status: status || 'ok', updated_at: utc(now) });
  const accounts = [
    acc(1, 'youtube', 'SrmaLingua'), acc(1, 'instagram', 'srmalingua'), acc(1, 'facebook', 'SrmaLingua'),
    acc(2, 'youtube', 'Mapcap'), acc(2, 'instagram', 'mapcapballs'), acc(2, 'facebook', 'Mapcap'),
    acc(3, 'youtube', 'Ringbreak'), acc(3, 'facebook', 'Ringbreak'),
  ];

  const videos = [
    { id: 'v1', name: '12-1.4-NJ-der-die-das.mp4', folder: 'reely', size: 2700000, width: 1080, height: 1920, duration_ms: 32000, kind: 'short' },
    { id: 'v2', name: '13-1.5-AJ-false-friends.mp4', folder: 'reely', size: 3100000, width: 1080, height: 1920, duration_ms: 41000, kind: 'short' },
    { id: 'v3', name: 'ES-ser-estar.mp4', folder: 'reely', size: 2100000, width: 1080, height: 1920, duration_ms: 28000, kind: 'short' },
    { id: 'v4', name: 'NJ-10-chyb.mp4', folder: 'youtube', size: 98000000, width: 1920, height: 1080, duration_ms: 612000, kind: 'long' },
  ];

  const routes = {
    me: () => ({ logged_in: true, needs_setup: false, multi_user: false }),
    projects: () => ({ user: { id: 1, name: 'Marek', email: 'marek@example.invalid', is_admin: true }, current, projects }),
    posts: (q) => ({ posts: posts.filter((p) => q.get('all') || p.brand_id === current).map((p) => ({ ...p, targets: p.targets.map((t) => ({ ...t })) })) }),
    accounts: (q) => ({
      accounts: accounts.filter((a) => a.brand_id === current).map(({ brand_id, ...a }) => a),
      all: q.get('all') ? accounts.map((a) => ({ brand_id: a.brand_id, platform: a.platform, display_name: a.display_name, status: a.status })) : null,
      drive: { configured: true, service_account: 'planovac-disk@example.iam.gserviceaccount.com', folders: projects.find((p) => p.id === current).folders },
      project: { id: current, name: name(current), role: 'admin' }, images_ok: true, config: { google: true, meta: true }, cron_last_run: utc(new Date(now - 3 * 60e3)),
    }),
    'drive/videos': () => ({ configured: true, videos: current === 1 ? videos : videos.slice(0, 2), images: [{ id: 'thumb-long', name: 'miniatura-NJ-10-chyb.png', folder: 'youtube', size: 200000, width: 1280, height: 720 }], sets: [{ id: 's1', name: 'nadrazi', folder: 'reely', cover: 'img1', count: 4 }] }),
    'drive/set': () => ({ id: 's1', name: 'nadrazi', images: [{ id: 'img1', name: 'grafika.png', cover: true, where: 'prezentace' }, { id: 'img2', name: 'foto1.jpg', cover: false, where: 'fotky' }], caption: 'Na nádraží.' }),
    'posts/logs': () => ({ logs: [{ id: 1, level: 'error', action: 'youtube.upload', target_id: 1, http_code: 403, message: 'quotaExceeded', response: '{"error":{"code":403}}', created_at: utc(new Date(now - 20 * 60e3)) }] }),
    'meta/pages': () => ({ pages: [{ id: 'p1', name: 'Ringbreak', picture: null, instagram: null }] }),
  };

  window.fetch = async (url, opts) => {
    const u = new URL(url, location.origin);
    const route = u.searchParams.get('r');
    const q = u.searchParams;
    let data = { ok: true };
    if ((opts?.method || 'GET') === 'POST') {
      const body = JSON.parse(opts.body || '{}');
      if (route === 'projects/select') current = body.id;
    } else if (routes[route]) data = routes[route](q);
    else return new Response(JSON.stringify({ error: 'Neznámá akce' }), { status: 404 });
    await new Promise((r) => setTimeout(r, 10));
    return new Response(JSON.stringify(data), { status: 200, headers: { 'Content-Type': 'application/json' } });
  };
})();
