<h5 class="mt-3">Codice per il sito web</h5>
<div id="lb-preview" class="mb-2"></div>
<textarea id="lb-web" class="form-control form-control-sm" rows="5" readonly onclick="this.select()"></textarea>

<h5 class="mt-3">Codice per la firma email (HTML)</h5>
<div id="lb-mailpreview" class="mb-2"></div>
<textarea id="lb-mail" class="form-control form-control-sm" rows="5" readonly onclick="this.select()"></textarea>

<script>
(function () {
  var form = document.getElementById('lb-form'), loaded = false;
  
  // Funzione di escaping completa per attributi HTML
  function esc(s) { 
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;'); 
  }
  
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
    
    if (window.lhcLiveButtonInit) {
      window.lhcLiveButtonInit();
    } else if (!loaded) { 
      loaded = true; 
      var s = document.createElement('script'); 
      s.src = src; 
      document.body.appendChild(s); 
    }
  }
  
  form.addEventListener('change', update);
  update();
})();
</script>
