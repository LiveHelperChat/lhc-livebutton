(function () {
  'use strict';
  var SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#45c3e6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
  function init(el) {
    if (el.dataset.ready) return;
    el.dataset.ready = '1';
    var d = el.dataset, c = {base:(d.base || '').replace(/\/?$/, '/'),dep:d.dep || '0',lang:d.lang || '',theme:d.theme || '0',mode:d.mode || 'popup',width:+d.width || 490,height:+d.height || 715,color:d.color || 'neutral',every:Math.max(+d.refresh || 30,15),online:d.online || 'Live chat online',offline:d.offline || 'Live chat offline'};
    var url = c.base + 'index.php/' + (c.lang ? c.lang + '/' : '') + 'chat/start' + (+c.dep ? '/(department)/' + c.dep : '') + (+c.theme ? '/(theme)/' + c.theme : '');
    var a = document.createElement('a'); a.href = url; a.rel = 'noopener';
    a.style.cssText = 'display:inline-flex;align-items:center;gap:10px;padding:12px 20px;border:1px solid #596168;border-radius:50px;text-decoration:none;font:600 14px -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;transition:background-color .2s,border-color .2s,color .2s';
    a.innerHTML = SVG + '<span></span><span aria-hidden="true" style="display:block;flex:0 0 8px;width:8px;height:8px;margin-left:4px;border-radius:50%;background:#28a745;box-shadow:0 0 0 2px rgba(40,167,69,.18)"></span>';
    el.appendChild(a); var label=a.children[1], dot=a.children[2], online=null;
    var media=window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
    function paint() { var dark=c.color==='dark'||(c.color==='auto'&&media&&media.matches); var neutral=c.color==='neutral'; var live=online===true; a.style.backgroundColor=neutral?'#415466':(dark?'#23262b':'#ffffff'); a.style.color=neutral?'#f5f8fb':(dark?'#a8a8a8':'#55585b'); a.style.borderColor=live?(neutral?'#369955':'#238342'):(neutral?'#778999':(dark?'#596168':'#b8bdc2')); dot.style.backgroundColor=online===null?'#6c757d':(live?'#28a745':'#6c757d'); dot.style.boxShadow=live?'0 0 0 2px rgba(40,167,69,.18)':'0 0 0 2px rgba(108,117,125,.16)'; label.textContent=online===null?'Live chat':(live?c.online:c.offline); }
    function check() { fetch(c.base+'index.php/livebutton/status/'+c.dep,{cache:'no-store',credentials:'omit'}).then(function(r){if(!r.ok)throw new Error('Status request failed');return r.json();}).then(function(j){online=!!j.isonline;paint();}).catch(function(){online=null;paint();}); }
    if(media&&media.addEventListener) media.addEventListener('change',paint);
    check(); setInterval(function(){if(!document.hidden)check();},c.every*1000); document.addEventListener('visibilitychange',function(){if(!document.hidden)check();}); paint();
    a.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey||e.button!==0)return;e.preventDefault();if(c.mode!=='popup'){window.location.href=url;return;}var left=Math.max(0,(screen.width-c.width)/2),top=Math.max(0,(screen.height-c.height)/4);var w=window.open(url,'lhclivebutton','resizable=yes,scrollbars=yes,width='+c.width+',height='+c.height+',left='+left+',top='+top);if(!w)window.location.href=url;});
  }
  window.lhcLiveButtonInit=function(){document.querySelectorAll('.lhc-livebutton').forEach(init);};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',window.lhcLiveButtonInit);else window.lhcLiveButtonInit();
})();
