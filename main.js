/* Ahmed Elrefaie — portfolio interactions */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- nav background ---------- */
  var nav = document.getElementById('nav');
  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Cairo clock ---------- */
  var clockFmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
  });
  var shortFmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit', hour12: false
  });
  var clockEl = document.getElementById('clock');
  var footClockEl = document.getElementById('footClock');
  function tick() {
    var now = new Date();
    if (clockEl) clockEl.textContent = clockFmt.format(now);
    if (footClockEl) footClockEl.textContent = shortFmt.format(now) + ' EET';
  }
  tick(); setInterval(tick, 1000);

  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- counters ---------- */
  var nums = document.querySelectorAll('.num[data-count]');
  function runCounter(el) {
    var target = parseFloat(el.getAttribute('data-count')) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    if (reduce) { el.textContent = target + suffix; return; }
    var start = performance.now(), dur = 1500;
    function frame(t) {
      var p = Math.min(1, (t - start) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * e) + (p === 1 ? suffix : '');
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { runCounter(en.target); cio.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { cio.observe(n); });
  } else {
    nums.forEach(function (n) { n.textContent = n.getAttribute('data-count') + (n.getAttribute('data-suffix') || ''); });
  }

  /* ---------- filmstrip ---------- */
  var strip = document.getElementById('strip');
  var bar = document.getElementById('stripBar');
  if (strip) {
    var down = false, startX = 0, startScroll = 0;
    strip.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'touch') return;
      down = true; startX = e.clientX; startScroll = strip.scrollLeft;
      strip.classList.add('dragging');
      try { strip.setPointerCapture(e.pointerId); } catch (err) {}
    });
    strip.addEventListener('pointermove', function (e) {
      if (!down) return;
      strip.scrollLeft = startScroll - (e.clientX - startX);
    });
    function endDrag() { down = false; strip.classList.remove('dragging'); }
    strip.addEventListener('pointerup', endDrag);
    strip.addEventListener('pointercancel', endDrag);
    strip.addEventListener('pointerleave', endDrag);

    function step(dir) {
      var card = strip.querySelector('.card');
      var gap = 18;
      var amount = card ? card.getBoundingClientRect().width + gap : 320;
      strip.scrollBy({ left: dir * amount, behavior: reduce ? 'auto' : 'smooth' });
    }
    var prev = document.getElementById('stripPrev');
    var next = document.getElementById('stripNext');
    if (prev) prev.addEventListener('click', function () { step(-1); });
    if (next) next.addEventListener('click', function () { step(1); });

    function updateBar() {
      var max = strip.scrollWidth - strip.clientWidth;
      var ratio = max > 0 ? strip.scrollLeft / max : 0;
      if (bar) {
        var w = Math.max(14, (strip.clientWidth / strip.scrollWidth) * 100);
        bar.style.width = w + '%';
        bar.style.left = (ratio * (100 - w)) + '%';
      }
    }
    strip.addEventListener('scroll', updateBar, { passive: true });
    window.addEventListener('resize', updateBar);
    updateBar();
  }

  /* ---------- hero: portrait rendered as code ---------- */
  var canvas = document.getElementById('codeCanvas');
  var frame = canvas ? canvas.closest('.frame') : null;
  var photo = frame ? frame.querySelector('.photo') : null;

  if (canvas && frame && photo) {
    var ctx = canvas.getContext('2d');
    var PAPER = '#EFE8DA';
    var INK = '19,18,16';
    var RAMP = ' .\'`^",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$';
    var cols = 0, rows = 0, lum = null, rawLum = null, cssW = 0, cssH = 0;
    var sampler = document.createElement('canvas');
    var sctx = sampler.getContext('2d', { willReadFrequently: true });
    var bandY = 0, visible = true, raf = null;

    function charFor(L, jitter) {
      if (L > 252) return '';
      var v = Math.pow((255 - L) / 255, 0.42);
      var idx = Math.round(v * (RAMP.length - 1)) + (jitter || 0);
      idx = Math.max(0, Math.min(RAMP.length - 1, idx));
      return RAMP.charAt(idx);
    }

    function paint() {
      ctx.fillStyle = PAPER;
      ctx.fillRect(0, 0, cssW, cssH);
      ctx.font = '500 ' + (CELL_H * 1.08).toFixed(1) + 'px "IBM Plex Mono", ui-monospace, monospace';
      ctx.textBaseline = 'middle';
      for (var y = 0; y < rows; y++) {
        for (var x = 0; x < cols; x++) {
          if (rawLum[y * cols + x] > 246) continue;
          var ch = charFor(lum[y * cols + x], 0);
          if (!ch || ch === ' ') continue;
          ctx.fillStyle = 'rgba(' + INK + ',0.9)';
          ctx.fillText(ch, x * CELL_W, y * CELL_H + CELL_H / 2);
        }
      }
    }

    function band() {
      var h = 4;
      ctx.fillStyle = PAPER;
      ctx.fillRect(0, bandY * CELL_H, cssW, h * CELL_H);
      for (var y = bandY; y < bandY + h && y < rows; y++) {
        for (var x = 0; x < cols; x++) {
          if (rawLum[y * cols + x] > 246) continue;
          var ch = charFor(lum[y * cols + x], (x + y) % 5 === 0 ? 1 : 0);
          if (!ch || ch === ' ') continue;
          ctx.fillStyle = 'rgba(' + INK + ',0.9)';
          ctx.fillText(ch, x * CELL_W, y * CELL_H + CELL_H / 2);
        }
      }
      bandY = (bandY + h) % rows;
    }

    function loop() {
      raf = null;
      if (!visible || !lum) return;
      band();
      raf = setTimeout(function () { loop(); }, 90);
    }

    function layout() {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !photo.complete || !photo.naturalWidth) return;
      cssW = rect.width; cssH = rect.height;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.max(10, Math.floor(cssW / 4.6));
      rows = Math.max(10, Math.floor(cssH / 7.2));
      CELL_W = cssW / cols;
      CELL_H = cssH / rows;
      sampler.width = cols; sampler.height = rows;
      var iw = photo.naturalWidth, ih = photo.naturalHeight;
      var scale = Math.max(cols / iw, rows / ih);
      var dw = iw * scale, dh = ih * scale;
      sctx.clearRect(0, 0, cols, rows);
      sctx.drawImage(photo, (cols - dw) * 0.5, (rows - dh) * 0.14, dw, dh);
      var data = sctx.getImageData(0, 0, cols, rows).data;
      var raw = new Float32Array(cols * rows);
      for (var i = 0; i < cols * rows; i++) {
        var r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2], al = data[i * 4 + 3];
        raw[i] = al < 20 ? 255 : (0.2126 * r + 0.7152 * g + 0.0722 * b);
      }
      /* local contrast (unsharp on the luminance grid) so facial features read */
      rawLum = raw;
      lum = new Float32Array(cols * rows);
      for (var y2 = 0; y2 < rows; y2++) {
        for (var x2 = 0; x2 < cols; x2++) {
          var sum = 0, cnt = 0;
          for (var dy = -2; dy <= 2; dy++) {
            for (var dx = -2; dx <= 2; dx++) {
              var yy = y2 + dy, xx = x2 + dx;
              if (yy >= 0 && yy < rows && xx >= 0 && xx < cols) { sum += raw[yy * cols + xx]; cnt++; }
            }
          }
          var blur = sum / cnt;
          var v2 = raw[y2 * cols + x2] + 1.15 * (raw[y2 * cols + x2] - blur);
          lum[y2 * cols + x2] = Math.max(0, Math.min(255, v2));
        }
      }
      paint();
    }

    var CELL_W = 4.6, CELL_H = 7.2;

    /* pointer reveal */
    var r = 0, target = 0, mx = 50, my = 42, tx = 50, ty = 42, rafReveal = null;
    function applyReveal() {
      r += (target - r) * 0.14;
      mx += (tx - mx) * 0.18;
      my += (ty - my) * 0.18;
      canvas.style.setProperty('--r', r.toFixed(1) + 'px');
      canvas.style.setProperty('--mx', mx.toFixed(1) + '%');
      canvas.style.setProperty('--my', my.toFixed(1) + '%');
      if (Math.abs(target - r) > 0.4 || Math.abs(tx - mx) > 0.2 || Math.abs(ty - my) > 0.2) {
        rafReveal = requestAnimationFrame(applyReveal);
      } else {
        rafReveal = null;
      }
    }
    function wakeReveal() { if (!rafReveal) rafReveal = requestAnimationFrame(applyReveal); }
    function move(e) {
      var rect = frame.getBoundingClientRect();
      tx = ((e.clientX - rect.left) / rect.width) * 100;
      ty = ((e.clientY - rect.top) / rect.height) * 100;
      target = Math.max(150, Math.min(230, rect.width * 0.46));
      wakeReveal();
    }
    frame.addEventListener('pointermove', move);
    frame.addEventListener('pointerdown', move);
    frame.addEventListener('pointerleave', function () { target = 0; wakeReveal(); });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible && !raf) loop();
      }, { threshold: 0.05 }).observe(frame);
    }

    photo.addEventListener('load', layout);
    if (photo.complete) layout();
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(layout); }
    var rt;
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(layout, 180); });
    if (!reduce) loop();
  }
})();

/* ---------- mobile menu ---------- */
(function () {
  var btn = document.getElementById('menuBtn');
  var panel = document.getElementById('menuPanel');
  if (!btn || !panel) return;
  function setOpen(open) {
    panel.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    panel.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.classList.toggle('menu-open', open);
  }
  btn.addEventListener('click', function () {
    setOpen(!panel.classList.contains('open'));
  });
  panel.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setOpen(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });
})();

/* ---------- CV download from in-repo PDF ---------- */
(function () {
  var links = document.querySelectorAll('.cv-dl');
  if (!links.length || !window.CV_PDF_B64) return;
  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      try {
        var bin = atob(window.CV_PDF_B64);
        var bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        var blob = new Blob([bytes], { type: 'application/pdf' });
        var url = URL.createObjectURL(blob);
        var t = document.createElement('a');
        t.href = url; t.download = 'Ahmed Elrefaie CV.pdf';
        document.body.appendChild(t); t.click(); t.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
      } catch (err) {
        window.location.href = a.getAttribute('href');
      }
    });
  });
})();
