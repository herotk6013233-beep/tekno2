(function(){
var MSG='لازم توافق على الشروط والخصوصية الأول';
function add(){
  if(document.getElementById('t2agree'))return;
  var go=document.getElementById('go');
  if(!go||!document.getElementById('u')||!document.getElementById('p'))return;
  var lab=document.createElement('label');
  lab.className='row small';
  lab.style.cssText='margin-top:10px;gap:6px;justify-content:flex-start;cursor:pointer';
  lab.innerHTML='<input type="checkbox" id="t2agree" style="width:18px;margin:0"><span>أوافق على <a href="terms.html" target="_blank" rel="noopener">الشروط</a> و<a href="privacy.html" target="_blank" rel="noopener">الخصوصية</a></span>';
  go.parentNode.insertBefore(lab,go);
}
new MutationObserver(function(){add()}).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('click',function(e){
  var t=e.target;if(!t||!t.closest)return;
  var cb=document.getElementById('t2agree');
  if(!cb)return;
  var go=t.closest('#go');
  if(go&&!cb.checked){e.preventDefault();e.stopPropagation();
    if(typeof window.toast==='function')window.toast(MSG);else alert(MSG);}
},true);
add();
})();
