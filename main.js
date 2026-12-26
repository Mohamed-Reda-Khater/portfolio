/* Mohamed Reda Khater — portfolio interactions. No dependencies. */
(function () {
  'use strict';

  var docEl = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- sticky bar + scroll progress ---------- */
  var bar = document.getElementById('topbar');
  var progress = document.getElementById('progress');

  function onScroll() {
    var y = window.scrollY || docEl.scrollTop;
    if (bar) bar.classList.toggle('is-stuck', y > 24);
    if (progress) {
      var h = document.body.scrollHeight - window.innerHeight;
      var p = h > 0 ? Math.min(1, Math.max(0, y / h)) : 0;
      progress.style.transform = 'scaleX(' + p + ')';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- reveal on scroll ---------- */
  var revealables = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if (!('IntersectionObserver' in window) || reduce) {
    revealables.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var siblings = Array.prototype.slice.call(el.parentElement.children);
        var i = siblings.indexOf(el);
        el.style.transitionDelay = Math.min(i, 5) * 70 + 'ms';
        el.classList.add('in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
    revealables.forEach(function (el) { io.observe(el); });
  }

  /* ---------- pointer glow on cards ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.card'), function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%');
      card.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
    });
  });

  /* ---------- language toggle ---------- */
  var AR = 'ar', EN = 'en';
  var toggle = document.getElementById('langToggle');
  var TITLES = {
    en: 'Mohamed Reda Khater — Full-Stack Developer',
    ar: 'محمد رضا خاطر — مطوّر ويب متكامل'
  };

  function applyLang(lang) {
    var isAr = lang === AR;
    docEl.setAttribute('lang', isAr ? 'ar' : 'en');
    docEl.setAttribute('dir', isAr ? 'rtl' : 'ltr');
    document.title = isAr ? TITLES.ar : TITLES.en;

    Array.prototype.forEach.call(document.querySelectorAll('[data-en]'), function (el) {
      var text = el.dataset[lang] || el.dataset.en;
      var textNode = null;
      for (var i = 0; i < el.childNodes.length; i++) {
        var n = el.childNodes[i];
        if (n.nodeType === 3 && n.textContent.trim()) { textNode = n; break; }
      }
      if (textNode) textNode.textContent = text;
      else if (el.children.length) el.insertAdjacentText('afterbegin', text);
      else el.textContent = text;
    });

    if (toggle) {
      toggle.setAttribute('aria-label', isAr ? 'Switch to English' : 'Switch to Arabic');
      Array.prototype.forEach.call(toggle.querySelectorAll('[data-lang-label]'), function (s) {
        s.classList.toggle('on', s.dataset.langLabel === lang);
      });
    }
    try { localStorage.setItem('mrk-lang', lang); } catch (err) {}
  }

  var saved = null;
  try { saved = localStorage.getItem('mrk-lang'); } catch (err) {}
  var forced = null;
  try { forced = new URLSearchParams(window.location.search).get('lang'); } catch (err) {}
  if (forced === AR || forced === EN) applyLang(forced);
  else if (saved === AR) applyLang(AR);

  if (toggle) {
    toggle.addEventListener('click', function () {
      applyLang(docEl.getAttribute('lang') === AR ? EN : AR);
    });
  }

  /* ---------- year in footer stays honest ---------- */
  var y = new Date().getFullYear();
  var yearEl = document.querySelector('.foot-year');
  if (yearEl && y > 2026) yearEl.textContent = '© ' + y;
})();
