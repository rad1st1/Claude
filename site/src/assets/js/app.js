(function () {
  'use strict';

  var dataEl = document.getElementById('site-data');
  if (!dataEl) return;
  var data = JSON.parse(dataEl.textContent);

  /* ---------- Мобильное меню ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (ev) {
      if (ev.target.tagName === 'A') {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- Валюта ---------- */
  var CUR_KEY = 'ph-cur';
  var cur = data.defaultCur;
  try {
    var saved = window.localStorage.getItem(CUR_KEY);
    if (saved === 'UAH' || saved === 'USD') cur = saved;
  } catch (e) { /* localStorage недоступен */ }

  function fmt(value, digits) {
    return value.toLocaleString(data.locale, { minimumFractionDigits: 0, maximumFractionDigits: digits });
  }
  function money(uah) {
    if (cur === 'USD') {
      var v = uah / data.usdRate;
      return data.cur.USD + fmt(v, v < 10 ? 2 : 0);
    }
    return fmt(uah, 2) + '\u00a0' + data.cur.UAH;
  }

  var calcs = [];

  function applyCurrency() {
    document.querySelectorAll('[data-cur]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-cur') === cur ? 'true' : 'false');
    });
    document.querySelectorAll('[data-money]').forEach(function (el) {
      el.textContent = money(Number(el.getAttribute('data-money')));
    });
    calcs.forEach(function (c) { c.update(); });
  }

  document.querySelectorAll('button[data-cur]').forEach(function (b) {
    b.addEventListener('click', function () {
      cur = b.getAttribute('data-cur');
      try { window.localStorage.setItem(CUR_KEY, cur); } catch (e) { /* ignore */ }
      applyCurrency();
    });
  });

  /* ---------- Калькуляторы ---------- */
  var lastSummary = '';

  function compute(service, v) {
    var p = data.pricing[service];
    switch (service) {
      case 'perforation':
        return p.rate[v.type][v.material] * v.area;
      case 'stitching':
        return p.rate[v.material] * v.area;
      case 'embroidery':
        return (v.stitches / 1000) * p.per1000Stitches[v.material] + v.width * v.height * p.perCm2[v.material];
      case 'splitting':
        return p.rate * v.area;
      default:
        return NaN;
    }
  }

  function initCalc(form) {
    var service = form.getAttribute('data-calc');
    var result = form.querySelector('.calc-result');
    var c = data.calc;
    var hidden = document.querySelector('[data-request-form] input[name="calculation"]');

    function field(name) {
      return form.querySelector('[name="' + name + '"]');
    }
    function value(name) {
      var el = field(name);
      return el ? el.value : undefined;
    }

    function update() {
      var v = {
        type: value('type'),
        material: value('material') || 'leather',
        area: parseFloat(value('area')),
        stitches: parseFloat(value('stitches')),
        width: parseFloat(value('width')),
        height: parseFloat(value('height'))
      };
      var needed = { perforation: ['area'], stitching: ['area'], embroidery: ['stitches', 'width', 'height'], splitting: ['area'] }[service];
      var valid = needed.every(function (k) { return isFinite(v[k]) && v[k] > 0; });
      if (!valid) {
        result.innerHTML = '<p class="muted"></p>';
        result.firstChild.textContent = c.empty;
        lastSummary = '';
        if (hidden) hidden.value = '';
        return;
      }
      var raw = compute(service, v);
      var min = data.pricing[service].min;
      var minApplied = raw < min;
      var work = Math.round(Math.max(raw, min));
      var urgentEl = field('urgent');
      var urgent = !!(urgentEl && urgentEl.checked);
      var urgentSum = urgent ? Math.round((work * data.urgentPercent) / 100) : 0;
      var maketEl = field('maket');
      var maket = !!(maketEl && maketEl.checked);
      var maketSum = maket ? data.maketPrice : 0;
      var total = work + urgentSum + maketSum;

      var lines = [[c.base + (minApplied ? ' (' + c.minApplied + ')' : ''), work]];
      if (urgent) lines.push([c.urgentLine + ' +' + data.urgentPercent + '%', urgentSum]);
      if (maket) lines.push([c.maketLine, maketSum]);

      result.textContent = '';
      var label = document.createElement('span');
      label.textContent = c.total;
      var totalEl = document.createElement('strong');
      totalEl.className = 'calc-total';
      totalEl.textContent = money(total);
      var list = document.createElement('ul');
      list.className = 'calc-lines';
      lines.forEach(function (l) {
        var li = document.createElement('li');
        var a = document.createElement('span');
        a.textContent = l[0];
        var b = document.createElement('span');
        b.textContent = money(l[1]);
        li.appendChild(a);
        li.appendChild(b);
        list.appendChild(li);
      });
      result.appendChild(label);
      result.appendChild(totalEl);
      result.appendChild(list);

      var params = [];
      if (v.type) params.push(c.type + ': ' + c.types[v.type]);
      if (service !== 'splitting') params.push(c.material + ': ' + c.materials[v.material]);
      if (service === 'embroidery') {
        params.push(c.stitches + ': ' + v.stitches);
        params.push(c.width + ': ' + v.width);
        params.push(c.height + ': ' + v.height);
      } else {
        params.push(c.area + ': ' + v.area);
      }
      if (urgent) params.push(c.urgent);
      if (maket) params.push(c.maket);
      lastSummary =
        c.summaryService + ': ' + data.serviceNames[service] + '\n' +
        params.join('\n') + '\n' +
        c.total + ': ' + money(total) + ' (UAH ' + total + ')';
      if (hidden) hidden.value = lastSummary;
    }

    form.addEventListener('input', update);
    form.addEventListener('change', update);
    calcs.push({ update: update });
  }

  document.querySelectorAll('[data-calc]').forEach(initCalc);

  /* ---------- Заявки ---------- */
  function setStatus(form, text, kind) {
    var s = form.closest('.request').querySelector('.form-status');
    s.textContent = text;
    s.className = 'form-status' + (kind ? ' ' + kind : '');
  }

  document.querySelectorAll('input[name="page"]').forEach(function (i) { i.value = window.location.href; });

  document.querySelectorAll('form[data-request-form]').forEach(function (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var f = data.form;
      var input = form.elements['files[]'];
      var files = input ? Array.prototype.slice.call(input.files) : [];
      var bad = files.length > data.maxFiles || files.some(function (file) {
        return file.size > data.maxFileMb * 1024 * 1024 || !/^image\/(jpeg|png|webp)$/.test(file.type);
      });
      if (bad) {
        setStatus(form, f.errors.files, 'error');
        return;
      }
      var btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      setStatus(form, f.sending, '');
      fetch(form.getAttribute('action'), { method: 'POST', body: new FormData(form) })
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (json) { return { res: res, json: json }; });
        })
        .then(function (r) {
          if (r.res.ok && r.json.ok) {
            var calc = form.elements.calculation.value;
            form.reset();
            form.elements.calculation.value = calc;
            setStatus(form, f.ok, 'ok');
          } else {
            setStatus(form, f.errors[r.json.error] || f.errors.generic, 'error');
          }
        })
        .catch(function () { setStatus(form, f.errors.network, 'error'); })
        .then(function () { btn.disabled = false; });
    });
  });

  /* ---------- Мессенджеры ---------- */
  function messageText() {
    var base = data.serviceNames && lastSummary ? lastSummary : document.title;
    return 'Perfo-hub\n' + base + '\n' + window.location.href;
  }

  function copyText(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { /* нет доступа */ });
      return;
    }
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { if (document.execCommand('copy')) done(); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
  }

  document.querySelectorAll('[data-messenger]').forEach(function (a) {
    a.addEventListener('click', function () {
      var kind = a.getAttribute('data-messenger');
      var text = messageText();
      if (kind === 'whatsapp') {
        a.setAttribute('href', data.messengers.whatsapp + '?text=' + encodeURIComponent(text));
      } else {
        var form = a.closest('.request').querySelector('form');
        copyText(text, function () { setStatus(form, data.form.copied, 'ok'); });
      }
    });
  });

  /* ---------- База знаний: фильтр по услугам ---------- */
  var list = document.querySelector('[data-kb-list]');
  if (list) {
    var chips = Array.prototype.slice.call(document.querySelectorAll('.chip[data-filter]'));
    var cards = Array.prototype.slice.call(list.children);
    var empty = document.querySelector('.kb-empty');
    var apply = function (filter, updateUrl) {
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-filter') === filter ? 'true' : 'false'); });
      var shown = 0;
      cards.forEach(function (card) {
        var ok = filter === 'all' || card.getAttribute('data-services').split(' ').indexOf(filter) !== -1;
        card.hidden = !ok;
        if (ok) shown++;
      });
      if (empty) empty.hidden = shown > 0;
      if (updateUrl && window.history && window.history.replaceState) {
        window.history.replaceState(null, '', filter === 'all' ? window.location.pathname : '#' + filter);
      }
    };
    chips.forEach(function (c) {
      c.addEventListener('click', function () { apply(c.getAttribute('data-filter'), true); });
    });
    var initial = window.location.hash.replace('#', '');
    var known = chips.some(function (c) { return c.getAttribute('data-filter') === initial; });
    apply(known ? initial : 'all', false);
  }

  applyCurrency();
})();
