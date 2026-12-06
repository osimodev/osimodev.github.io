(function(){
'use strict';
var root=document.documentElement;
document.getElementById('theme').addEventListener('click',function(){
  var t=root.dataset.theme==='light'?'dark':'light';root.dataset.theme=t;
  try{localStorage.setItem('bb-theme',t);}catch(e){}
});
var navEl=document.querySelector('.nav'),menuBtn=document.getElementById('menu');
if(menuBtn){
  menuBtn.addEventListener('click',function(){var o=navEl.classList.toggle('open');menuBtn.setAttribute('aria-expanded',o?'true':'false');});
  document.querySelectorAll('.links a').forEach(function(a){a.addEventListener('click',function(){navEl.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');});});
}
// Project cards come from projects.json. Add an entry there to add a card.
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
function card(p){
  var a=el('article','f project'+(p.status==='soon'?' soon':''));
  var top=el('div','p-top');
  top.appendChild(el('span','badge '+(p.status==='live'||p.status==='preview'?'ok':''),p.status==='live'?'Live':p.status==='preview'?'Live · early preview':'Coming soon · early preview'));
  if(p.version)top.appendChild(el('span','ver',p.version));
  a.appendChild(top);
  a.appendChild(el('h3','',p.name));
  a.appendChild(el('p','tagline',p.tagline||''));
  if(p.description)a.appendChild(el('p','',p.description));
  if(p.tags&&p.tags.length){var t=el('div','ptags');p.tags.forEach(function(x){t.appendChild(el('span','',x));});a.appendChild(t);}
  var l=el('div','plinks');
  (p.links||[]).forEach(function(k){
    var b=el('a','btn small'+(k.primary?' primary':''),k.label);b.href=k.url;
    if(/^https?:/.test(k.url)&&k.url.indexOf(location.origin)!==0){b.target='_blank';b.rel='noopener';}
    l.appendChild(b);
  });
  if(!(p.links||[]).length)l.appendChild(el('span','fine','Not published yet.'));
  a.appendChild(l);
  return a;
}
var grid=document.getElementById('project-grid');
fetch('projects.json',{cache:'no-cache'}).then(function(r){return r.json();}).then(function(d){
  grid.textContent='';
  d.projects.forEach(function(p){grid.appendChild(card(p));});
}).catch(function(){});
})();
