'use strict';
// Vzhled před vykreslením (bez bliknutí): uložená volba, jinak podle systému
(function () {
  var t = null;
  try { t = localStorage.getItem('pv_theme'); } catch (e) { /* bez paměti */ }
  if (t !== 'light' && t !== 'dark') t = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', t);
})();
