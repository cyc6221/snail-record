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

  function show(colors) {
    Snail.apply(colors);
    for (var i = 0; i < inputs.length; i++) inputs[i].value = colors[inputs[i].getAttribute('data-part')];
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
})();
