(function () {
  'use strict';
  function start() {
    if (!/\/site_admin\/system\/htmlcodebeta(?:\/|$)/.test(location.pathname)) return;
    if (!document.querySelector('[data-lb-generator]')) {
      var nav = document.querySelector('.nav-tabs');
      if (!nav) return;
      var panes = null;
      var firstTab = nav.querySelector('[data-bs-toggle="tab"]');
      var firstTarget = firstTab && (firstTab.getAttribute('data-bs-target') || firstTab.getAttribute('href'));
      if (firstTarget && firstTarget.charAt(0) === '#') {
        var firstPane = document.querySelector(firstTarget);
        if (firstPane) panes = firstPane.parentElement;
      }
      if (!panes) panes = nav.parentElement && nav.parentElement.nextElementSibling;
      if (!panes || !panes.classList.contains('tab-content')) panes = document.querySelector('.tab-content');
      if (!panes) return;
      
      var li = document.createElement('li'); li.className = 'nav-item'; li.role = 'presentation';
      li.innerHTML = '<a class="nav-link" href="#lb-generator-pane" aria-controls="lb-generator-pane" role="tab" data-bs-toggle="tab">Live button</a>';
      nav.appendChild(li);
      
      var pane = document.createElement('div'); pane.className = 'tab-pane'; pane.id = 'lb-generator-pane'; pane.setAttribute('data-lb-generator', '1');
      pane.innerHTML = '<div class="p-3"><h4>Live button</h4><div class="row g-2">' +
        '<div class="col-md-4"><label class="form-label">Dipartimento</label><select class="form-select" data-k="dep"><option value="0">Tutti i dipartimenti</option></select></div>' +
        '<div class="col-md-4"><label class="form-label">Tema chat</label><select class="form-select" data-k="theme"><option value="0">Predefinito</option></select></div>' +
        '<div class="col-md-4"><label class="form-label">Lingua accesso sito</label><input class="form-control" data-k="lang" value="ita"></div>' +
        '<div class="col-md-6"><label class="form-label">URL base LHC</label><input class="form-control" data-k="base"></div>' +
        '<div class="col-md-3"><label class="form-label">Azione al click</label><select class="form-select" data-k="mode"><option value="popup">Popup</option><option value="link">Apri link</option></select></div>' +
        '<div class="col-md-3"><label class="form-label">Colore</label><select class="form-select" data-k="color"><option value="auto">Segui sistema</option><option value="light">Chiaro</option><option value="dark">Scuro</option></select></div>' +
        '<div class="col-md-6"><label class="form-label">Testo online</label><input class="form-control" data-k="online" value="Live chat online" maxlength="30"></div>' +
        '<div class="col-md-6"><label class="form-label">Testo offline</label><input class="form-control" data-k="offline" value="Live chat offline" maxlength="30"></div>' +
        '</div><h5 class="mt-3">Codice per il sito web</h5><div data-preview class="mb-2 p-2 border rounded bg-light"></div><textarea class="form-control" data-web rows="5" readonly></textarea><div class="mt-2"><button type="button" class="btn btn-secondary btn-sm" data-copy-web>Copia codice website</button></div>' +
        '<h5 class="mt-3">Firma email (HTML)</h5><div class="row"><div class="col-md-6"><label class="form-label" for="lb-mail-align">Allineamento</label><select class="form-select mb-2" id="lb-mail-align" data-mail-align><option value="left">Sinistra</option><option value="center">Centro</option><option value="right">Destra</option></select></div><div class="col-md-6"><label class="form-label" for="lb-mail-color">Aspetto pulsante email</label><select class="form-select mb-2" id="lb-mail-color" data-mail-color><option value="auto">Dark mode automatico</option><option value="light">Sempre chiaro</option><option value="dark">Sempre scuro</option></select></div></div><div data-mailpreview class="mb-2 p-2 border rounded bg-light"></div><textarea class="form-control" data-mail rows="5" readonly></textarea><div class="mt-2"><button type="button" class="btn btn-secondary btn-sm" data-copy-mail>Copia codice email</button></div></div>';
      
      panes.appendChild(pane);
      
      li.firstElementChild.addEventListener('click', function () {
        document.querySelectorAll('.tab-pane').forEach(function (item) { item.classList.remove('active', 'show'); });
        pane.classList.add('active', 'show');
        li.parentElement.querySelectorAll('.nav-link').forEach(function (item) { item.classList.remove('active'); });
        li.firstElementChild.classList.add('active');
        hideLegacyWidgetEmbed();
      });
      
      function hideLegacyWidgetEmbed() {
        var candidates = Array.prototype.slice.call(document.querySelectorAll('body *'));
        var heading = candidates.find(function (item) { return item.children.length === 0 && item.textContent.trim().indexOf('Copia il codice dall’area testo') === 0; });
        if (!heading) heading = candidates.find(function (item) { return item.children.length === 0 && item.textContent.trim().indexOf("Copia il codice dall'area testo") === 0; });
        var block = heading;
        for (var depth = 0; heading && depth < 8 && block.parentElement; depth++) {
          block = block.parentElement;
          if (block.contains(pane)) continue;
          if (block.querySelector('textarea') && block.textContent.indexOf('Static URL') >= 0) { block.style.display = 'none'; return; }
        }
      }
      
      var fields = pane.querySelectorAll('[data-k]');
      var currentOnline = null;
      var baseField = pane.querySelector('[data-k="base"]'); baseField.value = location.origin + (location.pathname.split('/site_admin/')[0] || '').replace(/\/index\.php\/?$/i, '') + '/';
      
      fetch(baseField.value + 'index.php/livebutton/departments').then(function (r) { return r.ok ? r.json() : []; }).then(function (items) { items.forEach(function (x) { var o = document.createElement('option'); o.value=x.id; o.textContent=x.name; pane.querySelector('[data-k="dep"]').appendChild(o); }); }).catch(function () {});
      fetch(baseField.value + 'index.php/livebutton/themes').then(function (r) { return r.ok ? r.json() : []; }).then(function (items) { items.forEach(function (x) { var o = document.createElement('option'); o.value=x.id; o.textContent=x.name; pane.querySelector('[data-k="theme"]').appendChild(o); }); }).catch(function () {});
      
      function update() {
        var v = {}; fields.forEach(function (f) { v[f.dataset.k] = f.value.trim(); });
        v.base = v.base.replace(/\/index\.php\/?$/i, '').replace(/\/?$/, '/');
        var attr = Object.keys(v).map(function (k) { return ' data-' + k + '="' + v[k].replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;') + '"'; }).join('');
        var markup = '<div class="lhc-livebutton"' + attr + '></div>';
        var scriptUrl = v.base + 'extension/livebutton/design/livebuttontheme/js/livebutton.js';
        pane.querySelector('[data-web]').value = markup + '\n<script src="' + scriptUrl + '" defer><\/script>';
        pane.querySelector('[data-preview]').innerHTML = markup;
        if (window.lhcLiveButtonInit) window.lhcLiveButtonInit();
        
        var route = v.base + 'index.php/' + (v.lang ? v.lang + '/' : '') + 'chat/start' + (+v.dep ? '/(department)/' + v.dep : '') + (+v.theme ? '/(theme)/' + v.theme : '');
        var imageBase = v.base + 'index.php/livebutton/image/' + v.dep + '?online=' + encodeURIComponent(v.online) + '&offline=' + encodeURIComponent(v.offline);
        var altText = currentOnline === null ? 'Live chat status: online or offline' : (currentOnline ? v.online : v.offline);
        var alt = altText.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
        var alignment = pane.querySelector('[data-mail-align]').value;
        var mailColor = pane.querySelector('[data-mail-color]').value;
        var tableStyle = alignment === 'center' ? 'margin-left:auto;margin-right:auto;' : (alignment === 'right' ? 'margin-left:auto;margin-right:0;' : 'margin-left:0;margin-right:auto;');
        
        function emailImage(theme, className, display) { var src = (imageBase + '&theme=' + theme).replace(/&/g, '&amp;'); return '<img' + (className ? ' class="' + className + '"' : '') + ' src="' + src + '" width="196" height="49" alt="' + alt + '" style="display:' + display + ';width:196px;height:49px;border:0;outline:none;text-decoration:none">'; }
        var images = mailColor === 'dark' ? emailImage('dark', '', 'block') : (mailColor === 'light' ? emailImage('light', '', 'block') : emailImage('dark', 'lhc-email-button-dark', 'block') + emailImage('light', 'lhc-email-button-light', 'none'));
        var darkModeStyle = mailColor === 'auto' ? '<style type="text/css">:root{color-scheme:light dark;supported-color-schemes:light dark}.lhc-email-button-dark{display:block}.lhc-email-button-light{display:none}@media (prefers-color-scheme:light){.lhc-email-button-dark{display:none!important}.lhc-email-button-light{display:block!important}}@media screen and (prefers-color-scheme:light){.lhc-email-button-dark{display:none!important}.lhc-email-button-light{display:block!important}}@media (prefers-color-scheme:dark){.lhc-email-button-light{display:none!important}.lhc-email-button-dark{display:block!important}}[data-ogsc] .lhc-email-button-light{display:none!important}[data-ogsc] .lhc-email-button-dark{display:block!important}</style>' : '';
        
        // CORREZIONE APPLICATA QUI: aggiunto target="_blank" al tag <a>
        var mail = darkModeStyle + '<table role="presentation" align="' + alignment + '" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;color-scheme:light dark;supported-color-schemes:light dark;' + tableStyle + '"><tr><td style="padding:0"><a href="' + route + '" target="_blank" style="text-decoration:none;border:0">' + images + '</a></td></tr></table>';
        
        pane.querySelector('[data-mail]').value = mail;
        pane.querySelector('[data-mailpreview]').innerHTML = mail;
      }
      
      fields.forEach(function (f) { f.addEventListener('input', update); f.addEventListener('change', update); });
      pane.querySelector('[data-mail-align]').addEventListener('change', update);
      pane.querySelector('[data-mail-color]').addEventListener('change', update);
      
      function copyCode(selector, button) {
        var area = pane.querySelector(selector), original = button.textContent;
        function copied() { button.textContent = 'Copiato'; setTimeout(function () { button.textContent = original; }, 1500); }
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(area.value).then(copied).catch(function () { area.focus(); area.select(); document.execCommand('copy'); copied(); });
        else { area.focus(); area.select(); document.execCommand('copy'); copied(); }
      }
      
      pane.querySelector('[data-copy-web]').addEventListener('click', function () { copyCode('[data-web]', this); });
      pane.querySelector('[data-copy-mail]').addEventListener('click', function () { copyCode('[data-mail]', this); });
      
      update();
      
      function refreshEmailAlt() {
        var dep = pane.querySelector('[data-k="dep"]').value;
        fetch(baseField.value.replace(/\/index\.php\/?$/i, '').replace(/\/?$/, '/') + 'index.php/livebutton/status/' + dep, {cache:'no-store'}).then(function (r) { if (!r.ok) throw new Error('Status request failed'); return r.json(); }).then(function (j) { currentOnline = !!j.isonline; update(); }).catch(function () { currentOnline = null; update(); });
      }
      
      pane.querySelector('[data-k="dep"]').addEventListener('change', refreshEmailAlt);
      refreshEmailAlt();
      
      var script = document.createElement('script'); script.src = baseField.value.replace(/\/index\.php\/?$/i, '').replace(/\/?$/, '/') + 'extension/livebutton/design/livebuttontheme/js/livebutton.js'; script.onload = function () { if (window.lhcLiveButtonInit) window.lhcLiveButtonInit(); }; document.head.appendChild(script);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
