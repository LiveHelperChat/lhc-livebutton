<?php if (erLhcoreClassUser::instance()->hasAccessTo('lhsystem','generatejs')) :
$lbHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (isset($_SERVER['HTTP_X_FORWARDED_PROTO']) && $_SERVER['HTTP_X_FORWARDED_PROTO'] === 'https');
$lbBase = ($lbHttps ? 'https://' : 'http://') . $_SERVER['HTTP_HOST'] . rtrim(erLhcoreClassDesign::baseurldirect(), '/') . '/';
?>
<div role="tabpanel" class="tab-pane" id="livebutton">
  <div class="row" id="lb-form">
    <div class="col-md-4 mb-2"><label>Reparto</label>
      <select class="form-control form-control-sm" data-k="dep"><option value="0">Tutti i reparti</option>
      <?php foreach (erLhcoreClassModelDepartament::getList(array('limit' => false, 'sort' => 'name ASC')) as $lbDep) : ?>
        <option value="<?php echo (int)$lbDep->id ?>"><?php echo htmlspecialchars($lbDep->name) ?></option>
      <?php endforeach; ?></select></div>
    <div class="col-md-4 mb-2"><label>Tema della chat</label>
      <select class="form-control form-control-sm" data-k="chattheme"><option value="0">Predefinito</option>
      <?php foreach (erLhAbstractModelWidgetTheme::getList(array('limit' => false)) as $lbTheme) : ?>
        <option value="<?php echo (int)$lbTheme->id ?>"><?php echo htmlspecialchars($lbTheme->name) ?></option>
      <?php endforeach; ?></select></div>
    <div class="col-md-4 mb-2"><label>Lingua (site access)</label><input class="form-control form-control-sm" data-k="lang" value="ita"></div>
    <div class="col-md-12 mb-2"><label>URL base di Live Helper Chat</label><input class="form-control form-control-sm" data-k="base" value="<?php echo htmlspecialchars($lbBase) ?>"></div>
    <div class="col-md-4 mb-2"><label>Al clic sul sito</label>
      <select class="form-control form-control-sm" data-k="mode"><option value="popup">Apri finestra pop-up</option><option value="widget">Apri il widget nella pagina</option></select></div>
    <div class="col-md-4 mb-2"><label>Larghezza (px)</label><input type="number" class="form-control form-control-sm" data-k="width" value="490"></div>
    <div class="col-md-4 mb-2"><label>Altezza (px)</label><input type="number" class="form-control form-control-sm" data-k="height" value="715"></div>
    <div class="col-md-4 mb-2"><label>Colori del pulsante</label>
      <select class="form-control form-control-sm" data-k="color"><option value="light">Chiaro</option><option value="auto">Segui il sistema (chiaro/scuro)</option><option value="dark">Scuro</option></select></div>
    <div class="col-md-4 mb-2"><label>Testo online</label><input class="form-control form-control-sm" data-k="online" maxlength="30" value="Live chat online"></div>
    <div class="col-md-4 mb-2"><label>Testo offline</label><input class="form-control form-control-sm" data-k="offline" maxlength="30" value="Live chat offline"></div>
    <div class="col-md-4 mb-2"><label>Aggiorna stato ogni (secondi)</label><input type="number" min="15" class="form-control form-control-sm" data-k="refresh" value="30"></div>
  </div>

  <h5 class="mt-3">Codice per il sito web</h5>
  <div id="lb-preview" class="mb-2"></div>
  <textarea id="lb-web" class="form-control form-control-sm" rows="5" readonly onclick="this.select()"></textarea>

  <h5 class="mt-3">Codice per la firma email (HTML)</h5>
  <div id="lb-mailpreview" class="mb-2"></div>
  <textarea id="lb-mail" class="form-control form-control-sm" rows="5" readonly onclick="this.select()"></textarea>
</div>
<script>
(function () {
  var form = document.getElementById('lb-form'), loaded = false;
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }
  function update() {
    var v = {};
    form.querySelectorAll('[data-k]').forEach(function (i) { v[i.dataset.k] = i.value.trim(); });
    v.base = v.base.replace(/\/?$/, '/');
    var div = '<div class="lhc-livebutton"' + Object.keys(v).map(function (k) { return ' data-' + k + '="' + esc(v[k]) + '"'; }).join('') + '></div>';
    var src = v.base + 'extension/livebutton/design/livebuttontheme/js/livebutton.js';
    document.getElementById('lb-web').value = div + '\n<script src="' + esc(src) + '" async><\/script>';

    var link = v.base + 'index.php/' + (v.lang ? v.lang + '/' : '') + 'chat/start'
      + (+v.dep ? '/(department)/' + v.dep : '') + (+v.chattheme ? '/(theme)/' + v.chattheme : '');
    var img = v.base + 'index.php/livebutton/image/' + v.dep + '?online=' + encodeURIComponent(v.online) + '&offline=' + encodeURIComponent(v.offline);
    var mail = '<a href="' + esc(link) + '" target="_blank">\n  <img src="' + esc(img) + '" alt="Live chat" width="240" height="48" border="0" style="display:block;border:0;">\n</a>';
    document.getElementById('lb-mail').value = mail;
    document.getElementById('lb-mailpreview').innerHTML = mail;

    document.getElementById('lb-preview').innerHTML = div;
    if (window.lhcLiveButtonInit) window.lhcLiveButtonInit();
    else if (!loaded) { loaded = true; var s = document.createElement('script'); s.src = src; document.body.appendChild(s); }
  }
  form.addEventListener('change', update);
  update();
})();
</script>
<?php endif; ?>
