// Učitelský profil má záložku Třídy se zakládáním tříd (i dětských)
module.exports = async (p) => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const posts = [];
  p.on('request', (r) => { if (r.url().includes('classes.php') && r.method() === 'POST') posts.push(r.url().split('?')[1] + ' ' + r.postData()); });
  const click = (t) => p.evaluate((t) => { const b = [...document.querySelectorAll('button')].filter((x) => x.textContent.trim().includes(t) && !x.disabled && x.offsetParent); if (b[0]) { b[0].click(); return true; } return false; }, t);
  if (!(await click('Učitelský profil'))) throw new Error('chybí Učitelský profil');
  await sleep(800);
  if (!(await click('🏫 Třídy'))) throw new Error('chybí záložka Třídy');
  await sleep(800);
  const sel = await p.$('select[aria-label="Jazyk třídy"]');
  if (!sel) throw new Error('chybí zakládání třídy v Učitelském profilu');
  await p.type('input[placeholder^="Název třídy"]', '2.B malí');
  await p.select('select[aria-label="Jazyk třídy"]', 'en-deti');
  await click('Založit');
  await sleep(600);
  if (!posts.some((x) => x.startsWith('action=create') && x.includes('en-deti'))) throw new Error('create en-deti se neodeslal: ' + JSON.stringify(posts));
  console.log('OK tTeacherClasses', JSON.stringify(posts));
};
