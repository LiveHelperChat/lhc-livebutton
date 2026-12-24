(function () {
  'use strict';
  
  var i18n = {
    ita: {
      tabTitle: 'Live button',
      heading: 'Live button',
      department: 'Dipartimento',
      allDepartments: 'Tutti i dipartimenti',
      chatTheme: 'Tema chat',
      defaultTheme: 'Predefinito',
      siteLang: 'Lingua accesso sito',
      baseUrl: 'URL base LHC',
      clickAction: 'Azione al click',
      popup: 'Popup',
      openLink: 'Apri link',
      color: 'Colore',
      followSystem: 'Segui sistema',
      light: 'Chiaro',
      dark: 'Scuro',
      onlineText: 'Testo online',
      offlineText: 'Testo offline',
      websiteCode: 'Codice per il sito web',
      copyWebsite: 'Copia codice website',
      emailSignature: 'Firma email (HTML)',
      alignment: 'Allineamento',
      left: 'Sinistra',
      center: 'Centro',
      right: 'Destra',
      emailAppearance: 'Aspetto pulsante email',
      autoDark: 'Dark mode automatico',
      alwaysLight: 'Sempre chiaro',
      alwaysDark: 'Sempre scuro',
      copyEmail: 'Copia codice email',
      copied: 'Copiato'
    },
    eng: {
      tabTitle: 'Live button',
      heading: 'Live button',
      department: 'Department',
      allDepartments: 'All departments',
      chatTheme: 'Chat theme',
      defaultTheme: 'Default',
      siteLang: 'Site access language',
      baseUrl: 'LHC base URL',
      clickAction: 'Click action',
      popup: 'Popup',
      openLink: 'Open link',
      color: 'Color',
      followSystem: 'Follow system',
      light: 'Light',
      dark: 'Dark',
      onlineText: 'Online text',
      offlineText: 'Offline text',
      websiteCode: 'Website embed code',
      copyWebsite: 'Copy website code',
      emailSignature: 'Email signature (HTML)',
      alignment: 'Alignment',
      left: 'Left',
      center: 'Center',
      right: 'Right',
      emailAppearance: 'Email button appearance',
      autoDark: 'Automatic dark mode',
      alwaysLight: 'Always light',
      alwaysDark: 'Always dark',
      copyEmail: 'Copy email code',
      copied: 'Copied'
    }
  };
  
  function getAdminLang() {
    var lang = (document.documentElement.lang || '').substring(0, 2).toLowerCase();
    return lang === 'it' ? 'ita' : 'eng';
  }
  
  function t(key) {
    var lang = getAdminLang();
    return (i18n[lang] && i18n[lang][key]) || i18n.eng[key] || key;
  }
  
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
      li.innerHTML = '<a class="nav-link" href="#lb-generator-pane" aria-controls="lb-generator-pane" role="tab" data-bs-toggle="tab">' + t('tabTitle') + '</a>';
      nav.appendChild(li);
      
      var pane = document.createElement('div'); pane.className = 'tab-pane'; pane.id = 'lb-generator-pane'; pane.setAttribute('data-lb-generator', '1');
      pane.innerHTML = '<div class="p-3"><h4>' + t('heading') + '</h4><div class="row g-2">' +
        '<div class="col-md-4"><label class="form-label">' + t('department') + '</label><select class="form-select" data-k="dep"><option value="0">' + t('allDepartments') + '</option></select></div>' +
        '<div class="col-md-4"><label class="form-label">' + t('chatTheme') + '</label><select class="form-select" data-k="theme"><option value="0">' + t('defaultTheme') + '</option></select></div>' +
        '<div class="col-md-4"><label class="form-label">' + t('siteLang') + '</label><input class="form-control" data-k="lang" value="' + getAdminLang() + '"></div>' +
        '<div class="col-md-6"><label class="form-label">' + t('baseUrl') + '</label><input class="form-control" data-k="base"></div>' +
        '<div class="col-md-3"><label class="form-label">' + t('clickAction') + '</label><select class="form-select" data-k="mode"><option value="popup">' + t('popup') + '</option><option value="link">' + t('openLink') + '</option></select></div>' +
        '<div class="col-md-3"><label class="form-label">' + t('color') + '</label><select class="form-select" data-k="color"><option value="auto">' + t('followSystem') + '</option><option value="light">' + t('light') + '</option><option value="dark">' + t('dark') + '</option></select></div>' +
        '<div class="col-md-6"><label class="form-label">' + t('onlineText') + '</label><input class="form-control" data-k="online" value="Live chat online" maxlength="30"></div>' +
        '<div class="col-md-6"><label class="form-label">' + t('offlineText') + '</label><input class="form-control" data-k="offline" value="Live chat offline" maxlength="30"></div>' +
        '</div><h5 class="mt-3">' + t('websiteCode') + '</h5><div class="row"><div class="col-md-6"><label class="form-label" for="lb-web-align">' + t('alignment') + '</label><select class="form-select mb-2" id="lb-web-align" data-web-align><option value="left">' + t('left') + '</option><option value="center">' + t('center') + '</option><option value="right">' + t('right') + '</option></select></div></div><div data-preview class="mb-2 p-3 border rounded bg-light" style="overflow:auto;min-height:60px"></div><textarea class="form-control" data-web rows="5" readonly></textarea><div class="mt-2"><button type="button" class="btn btn-secondary btn-sm" data-copy-web>' + t('copyWebsite') + '</button></div>' +
        '<h5 class="mt-3">' + t('emailSignature') + '</h5><div class="row"><div class="col-md-6"><label class="form-label" for="lb-mail-align">' + t('alignment') + '</label><select class="form-select mb-2" id="lb-mail-align" data-mail-align><option value="left">' + t('left') + '</option><option value="center">' + t('center') + '</option><option value="right">' + t('right') + '</option></select></div><div class="col-md-6"><label class="form-label" for="lb-mail-color">' + t('emailAppearance') + '</label><select class="form-select mb-2" id="lb-mail-color" data-mail-color><option value="auto">' + t('autoDark') + '</option><option value="light">' + t('alwaysLight') + '</option><option value="dark">' + t('alwaysDark') + '</option></select></div></div><div data-mailpreview class="mb-2 p-3 border rounded bg-light" style="overflow:auto;min-height:60px"></div><textarea class="form-control" data-mail rows="5" readonly></textarea><div class="mt-2"><button type="button" class="btn btn-secondary btn-sm" data-copy-mail>' + t('copyEmail') + '</button></div></div>';
      
      panes.appendChild(pane);
      
      li.firstElementChild.addEventListener('click', function () {
        document.querySelectorAll('.tab-pane').forEach(function (item) { item.classList.remove('active', 'show'); });
        pane.classList.add('active', 'show');
        li.parentElement.querySelectorAll('.nav-link').forEach(function (item) { item.classList.remove('active'); });
        li.firstElementChild.classList.add('active');
        hideLegacyWidgetEmbed();
      });
      
      function hideLegacyWidgetEmbed() {
        var heading = document.getElementById('HMLTContent');
        var block = heading;
        for (var depth = 0; heading && depth < 8 && block.parentElement; depth++) {
          block = block.parentElement;
          if (block.contains(pane)) continue;
          if (block.querySelector('textarea') && block.textContent.indexOf('Static URL') >= 0) { block.style.display = 'none'; return; }
        }
      }
      
      var fields = pane.querySelectorAll('[data-k]');
      var currentOnline = null;
      var baseField = pane.querySelector('[data-k="base"]'); var adminBase = location.origin + (location.pathname.split('/site_admin/')[0] || '').replace(/\/index\.php(\/.*)?$/i, '') + '/';
      baseField.value = adminBase;
      
      function normalizeBase(value) {
        try {
          var url = new URL(value || adminBase, adminBase);
          if (url.protocol === 'http:' || url.protocol === 'https:') {
            return url.href.replace(/\/index\.php\/?$/i, '').replace(/\/?$/, '/');
          }
        } catch (e) {}
        return adminBase;
      }
      
      // Builds an element with attributes set through the DOM, so values are never parsed as HTML.
      function el(tag, attrs, children) {
        var node = document.createElement(tag);
        Object.keys(attrs).forEach(function (name) { node.setAttribute(name, attrs[name]); });
        (children || []).forEach(function (child) { node.appendChild(child); });
        return node;
      }
      
      fetch(baseField.value + 'index.php/livebutton/departments').then(function (r) { return r.ok ? r.json() : []; }).then(function (items) { items.forEach(function (x) { var o = document.createElement('option'); o.value=x.id; o.textContent=x.name; pane.querySelector('[data-k="dep"]').appendChild(o); }); }).catch(function () {});
      fetch(baseField.value + 'index.php/livebutton/themes').then(function (r) { return r.ok ? r.json() : []; }).then(function (items) { items.forEach(function (x) { var o = document.createElement('option'); o.value=x.id; o.textContent=x.name; pane.querySelector('[data-k="theme"]').appendChild(o); }); }).catch(function () {});
      
      function update() {
        var v = {}; fields.forEach(function (f) { v[f.dataset.k] = f.value.trim(); });
        v.base = normalizeBase(v.base);
        var webAlign = pane.querySelector('[data-web-align]').value;
        var webAttrs = { 'class': 'lhc-livebutton' };
        if (webAlign !== 'left') webAttrs.style = 'text-align:' + webAlign;
        Object.keys(v).forEach(function (k) { webAttrs['data-' + k] = v[k]; });
        var button = el('div', webAttrs);
        var markup = button.outerHTML;
        var scriptUrl = v.base + 'extension/livebutton/design/livebuttontheme/js/livebutton.js';
        pane.querySelector('[data-web]').value = markup + '\n<script src="' + scriptUrl + '" defer><\/script>';
        pane.querySelector('[data-preview]').replaceChildren(button);
        if (window.lhcLiveButtonInit) window.lhcLiveButtonInit();
        
        var route = v.base + 'index.php/' + (v.lang ? v.lang + '/' : '') + 'chat/start' + (+v.dep ? '/(department)/' + v.dep : '') + (+v.theme ? '/(theme)/' + v.theme : '');
        var imageBase = v.base + 'index.php/livebutton/image/' + v.dep + '?online=' + encodeURIComponent(v.online) + '&offline=' + encodeURIComponent(v.offline);
        var altText = currentOnline === null ? 'Live chat status: online or offline' : (currentOnline ? v.online : v.offline);
        var alignment = pane.querySelector('[data-mail-align]').value;
        var mailColor = pane.querySelector('[data-mail-color]').value;
        var tableStyle = alignment === 'center' ? 'margin-left:auto;margin-right:auto;' : (alignment === 'right' ? 'margin-left:auto;margin-right:0;' : 'margin-left:0;margin-right:auto;');
        
        function emailImage(theme, className, display) {
          var attrs = {};
          if (className) attrs['class'] = className;
          attrs.src = imageBase + '&theme=' + theme;
          attrs.width = '196';
          attrs.height = '49';
          attrs.alt = altText;
          attrs.style = 'display:' + display + ';width:196px;height:49px;border:0;outline:none;text-decoration:none';
          return el('img', attrs);
        }
        var images = mailColor === 'dark' ? [emailImage('dark', '', 'block')] : (mailColor === 'light' ? [emailImage('light', '', 'block')] : [emailImage('dark', 'lhc-email-button-dark', 'block'), emailImage('light', 'lhc-email-button-light', 'none')]);
        var link = el('a', { href: route, target: '_blank', style: 'text-decoration:none;border:0' }, images);
        var table = el('table', {
          role: 'presentation', align: alignment, cellpadding: '0', cellspacing: '0', border: '0',
          style: 'border-collapse:collapse;color-scheme:light dark;supported-color-schemes:light dark;' + tableStyle
        }, [el('tr', {}, [el('td', { style: 'padding:0' }, [link])])]);
        var mailNodes = [table];
        if (mailColor === 'auto') {
          var darkModeStyle = el('style', { type: 'text/css' });
          darkModeStyle.textContent = ':root{color-scheme:light dark;supported-color-schemes:light dark}.lhc-email-button-dark{display:block}.lhc-email-button-light{display:none}@media (prefers-color-scheme:light){.lhc-email-button-dark{display:none!important}.lhc-email-button-light{display:block!important}}@media screen and (prefers-color-scheme:light){.lhc-email-button-dark{display:none!important}.lhc-email-button-light{display:block!important}}@media (prefers-color-scheme:dark){.lhc-email-button-light{display:none!important}.lhc-email-button-dark{display:block!important}}[data-ogsc] .lhc-email-button-light{display:none!important}[data-ogsc] .lhc-email-button-dark{display:block!important}';
          mailNodes.unshift(darkModeStyle);
        }
        var mail = mailNodes.map(function (node) { return node.outerHTML; }).join('');
        
        pane.querySelector('[data-mail]').value = mail;
        var mailPreview = pane.querySelector('[data-mailpreview]');
        mailPreview.replaceChildren.apply(mailPreview, mailNodes);
        // Preview only: stop the admin theme from painting a box behind the signature.
        pane.querySelectorAll('[data-mailpreview] table, [data-mailpreview] tbody, [data-mailpreview] tr, [data-mailpreview] td, [data-mailpreview] a, [data-mailpreview] img').forEach(function (el) {
          el.style.setProperty('background', 'transparent', 'important');
          el.style.setProperty('box-shadow', 'none', 'important');
          el.style.setProperty('color-scheme', 'normal', 'important');
        });
      }
      
      fields.forEach(function (f) { f.addEventListener('input', update); f.addEventListener('change', update); });
      pane.querySelector('[data-web-align]').addEventListener('change', update);
      pane.querySelector('[data-mail-align]').addEventListener('change', update);
      pane.querySelector('[data-mail-color]').addEventListener('change', update);
      
      function copyCode(selector, button) {
        var area = pane.querySelector(selector);
        var original = button.getAttribute('data-original-text') || button.textContent;
        if (!button.getAttribute('data-original-text')) button.setAttribute('data-original-text', original);
        var copiedText = t('copied');
        function copied() { button.textContent = copiedText; setTimeout(function () { button.textContent = original; }, 1500); }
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
      
      var script = document.createElement('script'); script.src = adminBase + 'extension/livebutton/design/livebuttontheme/js/livebutton.js'; script.onload = function () { if (window.lhcLiveButtonInit) window.lhcLiveButtonInit(); }; document.head.appendChild(script);
    }
  }
  
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
