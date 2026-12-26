(function () {
  'use strict';

  var presets = [
    { name: '原色', shell: Snail.DEFAULTS.shell, body: Snail.DEFAULTS.body },
    { name: '藍色', shell: '#257de0', body: '#a8d4f5' },
    { name: '粉紅', shell: '#e8689a', body: '#f3d9c4' },
    { name: '紫色', shell: '#8e5bd0', body: '#d3c1ee' },
    { name: '金色', shell: '#e0b12c', body: '#f4e4b0' }
  ];
  var menu = document.getElementById('snail-menu');
  var inputs = menu.querySelectorAll('input[data-part]');
  var buttons = presets.map(function (p) {
    var dot = document.createElement('span');
    dot.className = 'swatch';
    dot.style.background = p.shell;
    var b = document.createElement('button');
    b.type = 'button';
    b.appendChild(dot);
    b.appendChild(document.createTextNode(p.name));
    b.addEventListener('click', function () { show(p); Snail.save(p); });
    menu.querySelector('.presets').appendChild(b);
    return b;
  });

  // 色盤：每一列是一個部位，點一下只換那個部位
  var palettes = {
    shell: ['#e8913a', '#d9483b', '#e8689a', '#8e5bd0', '#257de0', '#1fa59a', '#e0b12c', '#8b5a2b', '#555a66'],
    body: ['#a9cf6b', '#f3d9c4', '#f4e4b0', '#f5b8c4', '#d3c1ee', '#a8d4f5', '#a5e0d4', '#d9b38c', '#e4e4e4']
  };
  var swatches = [];
  Object.keys(palettes).forEach(function (part) {
    var row = menu.querySelector('[data-palette="' + part + '"]');
    var custom = row.querySelector('label');
    palettes[part].forEach(function (color) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.style.background = color;
      b.setAttribute('aria-label', color);
      b.addEventListener('click', function () {
        var colors = { shell: inputs[0].value, body: inputs[1].value };
        colors[part] = color;
        show(colors);
        Snail.save(colors);
      });
      row.insertBefore(b, custom);
      swatches.push({ part: part, color: color, button: b });
    });
  });

  function show(colors) {
    Snail.apply(colors);
    for (var i = 0; i < inputs.length; i++) inputs[i].value = colors[inputs[i].getAttribute('data-part')];
    swatches.forEach(function (w) {
      w.button.setAttribute('aria-pressed', String(w.color === colors[w.part]));
    });
    presets.forEach(function (p, j) {
      buttons[j].setAttribute('aria-pressed', String(p.shell === colors.shell && p.body === colors.body));
    });
  }

  menu.addEventListener('input', function () {
    var colors = {};
    for (var i = 0; i < inputs.length; i++) colors[inputs[i].getAttribute('data-part')] = inputs[i].value;
    show(colors);
    Snail.save(colors);
  });

  show(Snail.load());

  var speeds = [
    { name: '很慢', seconds: 20 },
    { name: '慢', seconds: 12 },
    { name: '中', seconds: 7 },
    { name: '快', seconds: 3 }
  ];
  var row = document.querySelector('#speed-menu .pills');
  var speedButtons = speeds.map(function (sp) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = sp.name + '（' + sp.seconds + ' 秒）';
    b.addEventListener('click', function () { Snail.saveSeconds(sp.seconds); showSpeed(sp.seconds); });
    row.appendChild(b);
    return b;
  });
  function showSpeed(seconds) {
    speeds.forEach(function (sp, i) {
      speedButtons[i].setAttribute('aria-pressed', String(sp.seconds === seconds));
    });
  }
  showSpeed(Snail.loadSeconds());
})();
