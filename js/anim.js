/* ============================================================
   FIXEL AI — anim.js (V2)
   Scroll suave (Lenis) · GSAP + ScrollTrigger · canvas de red
   de nodos (héroe y footer) · titular por palabras · contadores
   chat del agente auto-animado · video en pantalla · parallax
   Todo es progresivo: sin CDN o con prefers-reduced-motion,
   el contenido queda visible y estático.
   ============================================================ */
(function () {
  'use strict';

  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = typeof window.gsap !== 'undefined';
  var hasST = hasGsap && typeof window.ScrollTrigger !== 'undefined';
  if (hasST) gsap.registerPlugin(ScrollTrigger);

  function safe(fn) { try { fn(); } catch (e) { /* degradación elegante */ } }

  /* ---------------- scroll suave (Lenis) ---------------- */
  function initSmooth() {
    if (REDUCED || typeof window.Lenis === 'undefined') return;
    var lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    document.documentElement.classList.add('has-lenis');
    if (hasST) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    } else {
      var raf = function (t) { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  /* ---------------- red de nodos en canvas ---------------- */
  function NodeNet(canvas, opts) {
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var W = 0, H = 0, nodes = [], raf = null, running = false;
    var mouse = { x: -9999, y: -9999 };
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var linkDist = opts.linkDist || 130;

    function seed() {
      var n = Math.round((W * H) / (opts.areaPerNode || 16000));
      if (window.innerWidth < 760) n = Math.round(n * 0.45); /* móvil: menos densidad */
      n = Math.max(opts.minNodes || 10, Math.min(opts.maxNodes || 90, n));
      nodes = [];
      for (var i = 0; i < n; i++) {
        nodes.push({
          x: Math.random() * W, y: Math.random() * H,
          vx: (Math.random() - 0.5) * (opts.speed || 0.35),
          vy: (Math.random() - 0.5) * (opts.speed || 0.35),
          r: 1.1 + Math.random() * 1.8
        });
      }
    }
    function resize() {
      var r = canvas.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = Math.max(1, Math.round(W * dpr));
      canvas.height = Math.max(1, Math.round(H * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    }
    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      var i, j, a, b, dx, dy, d2, al;
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        a.x += a.vx; a.y += a.vy;
        if (opts.mouse) {
          dx = mouse.x - a.x; dy = mouse.y - a.y; d2 = dx * dx + dy * dy;
          if (d2 < 22500) { a.x += dx * 0.0016; a.y += dy * 0.0016; }
        }
        if (a.x < -20) a.x = W + 20; else if (a.x > W + 20) a.x = -20;
        if (a.y < -20) a.y = H + 20; else if (a.y > H + 20) a.y = -20;
      }
      ctx.lineWidth = 1;
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        for (j = i + 1; j < nodes.length; j++) {
          b = nodes[j];
          dx = a.x - b.x; dy = a.y - b.y; d2 = dx * dx + dy * dy;
          if (d2 < linkDist * linkDist) {
            al = (1 - Math.sqrt(d2) / linkDist) * (opts.lineAlpha || 0.32);
            ctx.strokeStyle = 'rgba(0,230,118,' + al.toFixed(3) + ')';
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        if (opts.mouse) {
          dx = a.x - mouse.x; dy = a.y - mouse.y; d2 = dx * dx + dy * dy;
          if (d2 < 28900) {
            al = (1 - Math.sqrt(d2) / 170) * 0.5;
            ctx.strokeStyle = 'rgba(0,230,118,' + al.toFixed(3) + ')';
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
          }
        }
      }
      ctx.fillStyle = 'rgba(0,230,118,' + (opts.dotAlpha || 0.75) + ')';
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.2832); ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }
    function start() { if (!running) { running = true; raf = requestAnimationFrame(frame); } }
    function stop() { running = false; if (raf) cancelAnimationFrame(raf); }

    resize();
    var rt = null;
    window.addEventListener('resize', function () {
      clearTimeout(rt); rt = setTimeout(resize, 200);
    });
    if (opts.mouse && canvas.parentElement) {
      canvas.parentElement.addEventListener('pointermove', function (e) {
        var r = canvas.getBoundingClientRect();
        mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
      });
      canvas.parentElement.addEventListener('pointerleave', function () {
        mouse.x = -9999; mouse.y = -9999;
      });
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) start(); else stop(); });
      }, { threshold: 0.02 }).observe(canvas);
    } else { start(); }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
    });
  }

  function initCanvases() {
    if (REDUCED) return;
    var hero = document.getElementById('hero-canvas');
    if (hero) NodeNet(hero, { mouse: true, areaPerNode: 15000, maxNodes: 85, linkDist: 135, speed: 0.35, lineAlpha: 0.32, dotAlpha: 0.8 });
    document.querySelectorAll('.foot-canvas').forEach(function (c) {
      NodeNet(c, { mouse: false, areaPerNode: 26000, maxNodes: 46, minNodes: 8, linkDist: 120, speed: 0.18, lineAlpha: 0.2, dotAlpha: 0.5 });
    });
  }

  /* ---------------- titular revelado por palabras ---------------- */
  function splitWords(el) {
    if (!el || el.dataset.split === '1') return;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var mask = document.createElement('span'); mask.className = 'wmask';
            var w = document.createElement('span'); w.className = 'w'; w.textContent = part;
            mask.appendChild(w); frag.appendChild(mask);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) { walk(n); }
      });
    })(el);
    el.dataset.split = '1';
  }

  function heroIntro() {
    var hero = document.querySelector('.hero-cine');
    if (!hero) return;
    var title = hero.querySelector('.hero-title');
    if (title) splitWords(title);
    if (REDUCED || !hasGsap) return;
    var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo(hero.querySelector('.kicker'), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0);
    if (title) {
      tl.fromTo(title.querySelectorAll('.w'),
        { yPercent: 118 }, { yPercent: 0, duration: 0.9, stagger: 0.055, ease: 'power4.out' }, 0.05);
    }
    tl.fromTo(hero.querySelector('.lead'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.35)
      .fromTo(hero.querySelector('.hero-ctas'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.5)
      .fromTo(hero.querySelector('.hero-facts'), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.65)
      .fromTo(hero.querySelector('.iso-wrap'), { scale: 0.86, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.1, ease: 'power2.out' }, 0.25)
      .fromTo(hero.querySelector('.tagfloat'), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.95)
      .fromTo(hero.querySelector('.scroll-cue'), { opacity: 0 }, { opacity: 1, duration: 0.8 }, 1.15);
  }

  /* ---------------- parallax suave ---------------- */
  function initParallax() {
    if (REDUCED || !hasST) return;
    gsap.utils.toArray('[data-plx]').forEach(function (el) {
      var amt = parseFloat(el.getAttribute('data-plx')) || 5;
      gsap.fromTo(el, { yPercent: -amt }, {
        yPercent: amt, ease: 'none',
        scrollTrigger: { trigger: el.closest('section') || el, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });
    var iso = document.querySelector('.hero-cine .iso-wrap');
    if (iso) {
      gsap.to(iso, {
        yPercent: 9, ease: 'none',
        scrollTrigger: { trigger: '.hero-cine', start: 'top top', end: 'bottom top', scrub: true }
      });
    }
  }

  /* ---------------- contadores animados ---------------- */
  function initCounters() {
    var els = document.querySelectorAll('.count[data-count-to]');
    if (!els.length) return;
    function fmt(el, v) {
      el.textContent = (el.getAttribute('data-count-prefix') || '') +
        Math.round(v) + (el.getAttribute('data-count-suffix') || '');
    }
    function run(el) {
      var to = parseFloat(el.getAttribute('data-count-to'));
      var from = parseFloat(el.getAttribute('data-count-from') || '0');
      if (REDUCED) { fmt(el, to); return; }
      var t0 = null, dur = 1500;
      (function tick(ts) {
        if (!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / dur);
        var e = 1 - Math.pow(1 - p, 3);
        fmt(el, from + (to - from) * e);
        if (p < 1) requestAnimationFrame(tick);
      })(performance.now());
    }
    if (!('IntersectionObserver' in window)) { els.forEach(run); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.4 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- chat del agente: reproducción automática ---------------- */
  function initChatMock() {
    var mock = document.querySelector('.chatmock');
    if (!mock || REDUCED) return;
    var bubbles = Array.prototype.slice.call(mock.querySelectorAll('.bub'));
    if (!bubbles.length) return;
    mock.classList.add('play');
    var typing = document.createElement('div');
    typing.className = 'typing';
    typing.setAttribute('aria-hidden', 'true');
    typing.innerHTML = '<i></i><i></i><i></i>';
    var timers = [], playing = false, idx = 0;
    function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
    function clearTimers() { timers.forEach(clearTimeout); timers = []; }
    function detachTyping() { if (typing.parentNode) typing.parentNode.removeChild(typing); }
    function reset() {
      clearTimers(); detachTyping();
      bubbles.forEach(function (b) { b.classList.remove('show'); });
      idx = 0;
    }
    function step() {
      if (!playing) return;
      if (idx >= bubbles.length) {
        later(function () { reset(); later(step, 700); }, 4600);
        return;
      }
      var b = bubbles[idx];
      typing.className = 'typing ' + (b.classList.contains('me') ? 'me' : 'them');
      mock.appendChild(typing);
      var typeMs = 650 + Math.min(900, b.textContent.length * 9);
      later(function () {
        detachTyping();
        b.classList.add('show');
        idx++;
        later(step, 620);
      }, typeMs);
    }
    function start() { if (playing) return; playing = true; reset(); later(step, 350); }
    function stop() { playing = false; clearTimers(); }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) start(); else stop(); });
      }, { threshold: 0.3 }).observe(mock);
    } else { start(); }
  }

  /* ---------------- video: reproducir solo en pantalla ---------------- */
  function initVideos() {
    var vids = document.querySelectorAll('video[data-autoplay]');
    if (!vids.length) return;
    if (REDUCED) {
      vids.forEach(function (v) {
        v.removeAttribute('autoplay');
        v.pause();
        v.setAttribute('controls', '');
      });
      return;
    }
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) {
          var p = v.play(); if (p && p.catch) p.catch(function () {});
        } else { v.pause(); }
      });
    }, { threshold: 0.35 });
    vids.forEach(function (v) { io.observe(v); });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) vids.forEach(function (v) { v.pause(); });
    });
  }

  /* ------------- red de seguridad para revelados (.rv) -------------
     main.js revela con IO (threshold 0.12); en contenedores muy altos
     o entornos sin frames continuos eso puede tardar. Este observador
     con threshold mínimo garantiza que nada quede invisible. */
  function initReveals() {
    var els = document.querySelectorAll('.rv:not(.in)');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.01, rootMargin: '0px 0px -4% 0px' });
    els.forEach(function (el) { io.observe(el); });
    setTimeout(function () {
      var vh = window.innerHeight || 900;
      document.querySelectorAll('.rv:not(.in)').forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < vh && r.bottom > 0) el.classList.add('in');
      });
    }, 2600);
  }

  /* ---------------- gancho de idioma (main.js lo llama) ---------------- */
  window.FXAnim = {
    onLang: function () {
      var title = document.querySelector('.hero-cine .hero-title');
      if (!title) return;
      delete title.dataset.split;
      splitWords(title);
      if (hasGsap) gsap.set(title.querySelectorAll('.w'), { yPercent: 0 });
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    safe(initSmooth);
    safe(initReveals);
    safe(initCanvases);
    safe(heroIntro);
    safe(initCounters);
    safe(initChatMock);
    safe(initVideos);
    safe(initParallax);
    if (hasST) window.addEventListener('load', function () { ScrollTrigger.refresh(); });
  });
})();
