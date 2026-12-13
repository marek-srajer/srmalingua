module.exports = async (page) => {
  await new Promise(r=>setTimeout(r,1500));
  const r = await page.evaluate(() => ({ st: !!document.getElementById('srma-static'), loader: !!document.getElementById('srma-boot-loader'), len: document.getElementById('root').innerText.length }));
  console.log('STATIC', JSON.stringify(r));
  // po spuštění aplikace zmizí statický SEO obsah i načítací kolečko a místo nich je úvodní stránka
  if (r.st || r.loader || r.len < 100) throw new Error('STATIC FAIL ' + JSON.stringify(r));
};
