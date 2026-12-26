// 蝸牛的造型與配色，首頁和設定頁共用
window.Snail = (function () {
  'use strict';

  var SVGNS = 'http://www.w3.org/2000/svg';
  var KEY = 'snail-colors';
  var DEFAULTS = { shell: '#e8913a', body: '#a9cf6b' };
  var SPEED_KEY = 'snail-seconds';
  var DEFAULT_SECONDS = 12; // 爬完全程要幾秒

  // 原點是腹足底部中央，頭朝右
  function make() {
    function svg(tag, attrs) {
      var node = document.createElementNS(SVGNS, tag);
      Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); });
      return node;
    }
    var g = svg('g', { class: 'snail', 'aria-hidden': 'true' });
    [
      // 身體與頭
      ['path', { class: 'body', d: 'M-17,0 Q-10,-6 0,-5 L7,-6 Q8,-15 13,-15 Q18,-14 17,-7 Q17,0 11,0 Z' }],
      // 觸角與眼睛
      ['path', { class: 'feeler', d: 'M11,-14 L9,-21 M15,-13 L18,-20' }],
      ['circle', { class: 'eye', cx: 9, cy: -21, r: 1.8 }],
      ['circle', { class: 'eye', cx: 18, cy: -20, r: 1.8 }],
      ['circle', { class: 'eye', cx: 13.5, cy: -9, r: 1.2 }],
      // 殼
      ['circle', { class: 'shell', cx: -3, cy: -12, r: 10 }],
      ['path', { class: 'swirl', d: 'M-3,-12 a2,2 0 0 1 4,0 a4,4 0 0 1 -8,0 a6,6 0 0 1 12,0' }]
    ].forEach(function (d) { g.appendChild(svg(d[0], d[1])); });
    return g;
  }

  function load() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY));
      if (c && c.shell && c.body) return c;
    } catch (e) { /* 忽略 */ }
    return DEFAULTS;
  }
  function apply(colors) {
    var style = document.documentElement.style;
    style.setProperty('--snail-shell', colors.shell);
    style.setProperty('--snail-body', colors.body);
  }
  function save(colors) {
    try { localStorage.setItem(KEY, JSON.stringify({ shell: colors.shell, body: colors.body })); } catch (e) { /* 忽略 */ }
  }

  function loadSeconds() {
    try {
      var n = Number(localStorage.getItem(SPEED_KEY));
      if (n > 0) return n;
    } catch (e) { /* 忽略 */ }
    return DEFAULT_SECONDS;
  }
  function saveSeconds(n) {
    try { localStorage.setItem(SPEED_KEY, String(n)); } catch (e) { /* 忽略 */ }
  }

  // 把蝸牛放進頁面上預留的 <svg data-snail>
  var slots = document.querySelectorAll('svg[data-snail]');
  for (var i = 0; i < slots.length; i++) slots[i].appendChild(make());
  apply(load());
  // 按上一頁回來時，重新讀取配色
  window.addEventListener('pageshow', function () { apply(load()); });

  return {
    make: make, load: load, apply: apply, save: save, DEFAULTS: DEFAULTS,
    loadSeconds: loadSeconds, saveSeconds: saveSeconds
  };
})();
