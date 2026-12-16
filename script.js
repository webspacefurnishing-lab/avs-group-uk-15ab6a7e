(function () {
  'use strict';

  /* Copy address */
  var copyBtn = document.querySelector('[data-copy]');
  if (copyBtn) {
    var status = document.querySelector('.copy-status');
    var done = function (ok) {
      if (status) {
        status.textContent = ok ? 'Address copied' : 'Press and hold the address to copy it';
        window.setTimeout(function () { status.textContent = ''; }, 3500);
      }
    };
    copyBtn.addEventListener('click', function () {
      var text = copyBtn.getAttribute('data-copy');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { fallback(text); });
      } else {
        fallback(text);
      }
    });
    var fallback = function (text) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      done(ok);
    };
  }

  /* Food gallery viewer */
  var box = document.querySelector('.lightbox');
  var shots = Array.prototype.slice.call(document.querySelectorAll('.shot'));
  if (box && shots.length && typeof box.showModal === 'function') {
    var big = box.querySelector('.lb-img');
    var index = 0;
    var show = function (i) {
      index = (i + shots.length) % shots.length;
      var img = shots[index].querySelector('img');
      big.src = img.getAttribute('src');
      big.alt = img.getAttribute('alt') || '';
    };
    shots.forEach(function (btn, i) {
      btn.addEventListener('click', function () {
        show(i);
        box.showModal();
      });
    });
    box.querySelector('.lb-close').addEventListener('click', function () { box.close(); });
    box.querySelector('.lb-prev').addEventListener('click', function () { show(index - 1); });
    box.querySelector('.lb-next').addEventListener('click', function () { show(index + 1); });
    box.addEventListener('click', function (e) { if (e.target === box) { box.close(); } });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { show(index - 1); }
      if (e.key === 'ArrowRight') { show(index + 1); }
    });
    box.addEventListener('close', function () {
      if (shots[index]) { shots[index].focus(); }
    });
  } else {
    shots.forEach(function (btn) { btn.style.cursor = 'default'; });
  }
})();
