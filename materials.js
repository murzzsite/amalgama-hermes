// Кнопка «Скопировать» у каждой готовой реплики
(function () {
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); resolve(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }
  document.querySelectorAll('.say[data-copy]').forEach(function (box) {
    var textEl = box.querySelector('.say__text');
    if (!textEl) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-btn';
    btn.textContent = 'Скопировать';
    btn.addEventListener('click', function () {
      var text = Array.prototype.map.call(textEl.querySelectorAll('p'), function (p) {
        return p.innerText.trim();
      }).join('\n\n') || textEl.innerText.trim();
      copyText(text).then(function () {
        btn.textContent = 'Скопировано';
        btn.classList.add('is-done');
        setTimeout(function () {
          btn.textContent = 'Скопировать';
          btn.classList.remove('is-done');
        }, 1800);
      });
    });
    box.appendChild(btn);
  });
})();
