/* Nostos · «Cosa sblocca cosa» — guida/assets/sblocca.js
   Mappa delle dipendenze tra pratiche per UK, DE, NL nell'hub del Libro di casa. Tutto lato client, nessun dato salvato o inviato.
   Senza JavaScript restano le colonne con i link alle schede. */
(function(){"use strict";
var D=document,W=window;
function boot(){
var root=D.getElementById('sblocca'),dn=D.getElementById('sb-data');if(!root||!dn)return;
var data;try{data=JSON.parse(dn.textContent)}catch(e){return}
var U=data.ui,RM=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches;
var tabs=[].slice.call(root.querySelectorAll('.sb-tab')),det=root.querySelector('.sb-detail'),cur=null,sel=null;
root.classList.add('sb-js');
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function G(n){return root.querySelector('.sb-graph[data-n="'+n+'"]')}
function E(n){return data.edges[n]||[]}
function walk(n,k,dir){var s={},st=[k];while(st.length){var x=st.pop();E(n).forEach(function(e){var f=dir?e[0]:e[1],t=dir?e[1]:e[0];if(f===x&&!s[t]){s[t]=1;st.push(t)}})}return s}
function narrow(){return W.innerWidth<=760}
function draw(n){var g=G(n);if(!g||g.hidden)return;var svg=g.querySelector('svg.sb-lines');if(narrow()){svg.innerHTML='';return}
 var r=g.getBoundingClientRect(),h='';svg.setAttribute('viewBox','0 0 '+Math.round(r.width)+' '+Math.round(r.height));
 E(n).forEach(function(e,i){var a=g.querySelector('[data-k="'+e[0]+'"]'),b=g.querySelector('[data-k="'+e[1]+'"]');if(!a||!b)return;
  var A=a.getBoundingClientRect(),B=b.getBoundingClientRect(),d,x1,y1,x2,y2;
  if(Math.abs(A.left-B.left)<12){x1=A.right-r.left;y1=A.top+A.height/2-r.top;x2=B.right-r.left;y2=B.top+B.height/2-r.top;var ox=Math.max(x1,x2)+Math.min(34,12+Math.abs(y2-y1)/6);d='M'+x1+','+y1+' C'+ox+','+y1+' '+ox+','+y2+' '+(x2+3)+','+y2}
  else{x1=A.right-r.left;y1=A.top+A.height/2-r.top;x2=B.left-r.left;y2=B.top+B.height/2-r.top;var cx=(x1+x2)/2;d='M'+x1+','+y1+' C'+cx+','+y1+' '+cx+','+y2+' '+(x2-3)+','+y2}
  h+='<path class="sb-e" style="--i:'+i+'" data-a="'+esc(e[0])+'" data-b="'+esc(e[1])+'" d="'+d+'" pathLength="1"/>'});
 svg.innerHTML=h;mark(n)}
function mark(n){var g=G(n);if(!g)return;var up=sel?walk(n,sel,0):{},dw=sel?walk(n,sel,1):{};
 g.classList.toggle('has-sel',!!sel);
 [].forEach.call(g.querySelectorAll('.sb-node'),function(a){var k=a.getAttribute('data-k');a.classList.toggle('is-sel',k===sel);a.classList.toggle('is-up',!!up[k]);a.classList.toggle('is-down',!!dw[k]);a.classList.toggle('is-dim',!!sel&&k!==sel&&!up[k]&&!dw[k]);if(k===sel)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
 [].forEach.call(g.querySelectorAll('.sb-e'),function(p){var a=p.getAttribute('data-a'),b=p.getAttribute('data-b');var onU=sel&&(b===sel||up[b])&&up[a],onD=sel&&(a===sel||dw[a])&&dw[b];p.classList.toggle('on-up',!!onU);p.classList.toggle('on-down',!!onD);p.classList.toggle('dim',!!sel&&!onU&&!onD)})}
function chip(n,k){return '<button type="button" class="sb-chip" data-go="'+esc(k)+'">'+esc(data.lab[k]||k)+'</button>'}
function detail(n){if(!sel){det.innerHTML='<p class="g-note" style="margin:0">'+esc(U.hint)+'</p>';return}
 var k=sel,pre=E(n).filter(function(e){return e[1]===k}).map(function(e){return e[0]}),post=E(n).filter(function(e){return e[0]===k}).map(function(e){return e[1]});
 var note=(data.notes[n]||{})[k];
 det.innerHTML='<p class="eyebrow" style="margin:0 0 6px">'+esc(data.lab[k]||k)+'</p><h3>'+esc(data.titles[k]||'')+'</h3>'+(note?'<p class="sb-note">'+esc(note)+'</p>':'')+
  '<div class="sb-rel"><div><b class="sb-k up">'+esc(U.need)+'</b>'+(pre.length?pre.map(function(x){return chip(n,x)}).join(''):'<span class="g-note">'+esc(U.none)+'</span>')+'</div>'+
  '<div><b class="sb-k dn">'+esc(U.unl)+'</b>'+(post.length?post.map(function(x){return chip(n,x)}).join(''):'<span class="g-note">'+esc(U.last)+'</span>')+'</div></div>'+
  '<p style="margin:14px 0 0"><a class="btn" href="'+esc(data.hrefs[k.split('@')[0]]||'#')+'">'+esc(U.open)+' →</a></p>'}
function pick(n,k){sel=(sel===k)?null:k;mark(n);detail(n)}
function show(n){cur=n;sel=null;tabs.forEach(function(t){t.setAttribute('aria-selected',t.getAttribute('data-n')===n?'true':'false')});
 [].forEach.call(root.querySelectorAll('.sb-graph'),function(g){g.hidden=g.getAttribute('data-n')!==n;g.classList.remove('in')});
 detail(n);draw(n);var g=G(n);if(RM)g.classList.add('in');else requestAnimationFrame(function(){requestAnimationFrame(function(){g.classList.add('in')})})}
tabs.forEach(function(t){t.addEventListener('click',function(){show(t.getAttribute('data-n'))})});
root.addEventListener('click',function(e){var a=e.target.closest('.sb-node');if(a&&root.contains(a)){e.preventDefault();pick(cur,a.getAttribute('data-k'));return}
 var c=e.target.closest('.sb-chip');if(c){pick(cur,null);sel=null;pick(cur,c.getAttribute('data-go'));var nd=G(cur).querySelector('[data-k="'+c.getAttribute('data-go')+'"]');if(nd&&nd.scrollIntoView&&narrow())nd.scrollIntoView({behavior:RM?'auto':'smooth',block:'center'})}});
var t0=null;W.addEventListener('resize',function(){clearTimeout(t0);t0=setTimeout(function(){draw(cur)},120)});
var start=function(){show(tabs[0]?tabs[0].getAttribute('data-n'):'uk')};
if('IntersectionObserver' in W&&!RM){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){io.disconnect();start()}})},{threshold:.15});io.observe(root)}else start();
if(D.fonts&&D.fonts.ready)D.fonts.ready.then(function(){if(cur)draw(cur)});
}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',boot);else boot();
})();
