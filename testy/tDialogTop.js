// Potvrzovací okénko musí být nad celoobrazovkovou tabulí kvízu (zIndex 70)
module.exports = async (p) => {
  const r = await p.evaluate(async () => {
    const cover = document.createElement('div');
    cover.style.cssText = 'position:fixed;inset:0;z-index:70;background:#fff';
    document.body.appendChild(cover);
    const pr = srmaConfirm('Přeskočit na další otázku?');
    await new Promise((res) => setTimeout(res, 100));
    const el = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2);
    const top = !!el && el !== cover && !cover.contains(el);
    [...document.querySelectorAll('button')].find((b) => b.textContent === 'Zrušit').click();
    await pr; cover.remove();
    return top;
  });
  if (!r) throw new Error('potvrzovací okénko je pod tabulí kvízu');
  console.log('OK tDialogTop');
};
