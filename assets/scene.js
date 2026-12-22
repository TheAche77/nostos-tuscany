/* Nostos · scene animate — assets/scene.js
   Home (index.html, en/index.html): barra di lettura, indice laterale dei capitoli, percorso in tre fasi con segnaposto animato, linea del metodo.
   Percorso di una famiglia (percorso-famiglia.html, en/family-journey.html): racconto a capitoli che si attivano allo scroll,
   linea del tempo fissa e cliccabile, scena della fase nel riquadro laterale, passi che entrano uno per uno.
   Nessun testo nuovo: le etichette sono copiate dalla pagina. Senza JavaScript le pagine restano come prima. */
(function(){"use strict";
var D=document,W=window,H=D.documentElement;
var RM=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,r){return (r||D).querySelector(s)}function $$(s,r){return [].slice.call((r||D).querySelectorAll(s))}
function hdrH(){var h=$('.hdr');return h?Math.round(h.getBoundingClientRect().height):68}
function smooth(el){var y=el.getBoundingClientRect().top+W.scrollY-hdrH()-(D.querySelector('.fr-bar')?96:18);W.scrollTo({top:y,behavior:RM?'auto':'smooth'})}
var raf=0,subs=[];function onScroll(f){subs.push(f)}
function tick(){raf=0;subs.forEach(function(f){f()})}
W.addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(tick)},{passive:true});W.addEventListener('resize',function(){if(!raf)raf=requestAnimationFrame(tick)});
function progressBar(){var b=D.createElement('div');b.className='sc-prog';b.setAttribute('aria-hidden','true');b.innerHTML='<i></i>';D.body.appendChild(b);var i=b.firstChild;
 onScroll(function(){var max=D.documentElement.scrollHeight-W.innerHeight;i.style.transform='scaleX('+(max>0?Math.min(1,W.scrollY/max):0).toFixed(4)+')'})}
function reveal(els,cls,opt){if(!('IntersectionObserver' in W)){els.forEach(function(e){e.classList.add(cls)});return}
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add(cls);io.unobserve(e.target)}})},opt||{threshold:.2});els.forEach(function(e){io.observe(e)})}
/* ---------------- HOME ---------------- */
function home(){var secs=$$('main section[id], body > section[id]').filter(function(s){return s.id&&$('.eyebrow',s)});
 if(!secs.length)secs=$$('section[id]').filter(function(s){return $('.eyebrow',s)});
 if(secs.length<3)return false;
 H.classList.add('sc-on');progressBar();
 reveal(secs,'sc-in',{threshold:.12});
 /* indice laterale */
 var rail=D.createElement('nav');rail.className='sc-rail';rail.setAttribute('aria-label',(H.getAttribute('lang')||'it').slice(0,2)==='en'?'Page sections':'Sezioni della pagina');
 rail.innerHTML=secs.map(function(s){return '<a href="#'+s.id+'"><span>'+$('.eyebrow',s).innerHTML+'</span><i aria-hidden="true"></i></a>'}).join('');
 D.body.appendChild(rail);var links=$$('a',rail);
 rail.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;var t=D.getElementById(a.getAttribute('href').slice(1));if(t){e.preventDefault();smooth(t);history.pushState(null,'','#'+t.id)}});
 var hero=$('.hero');
 onScroll(function(){var y=W.innerHeight*.35,cur=null;secs.forEach(function(s){var r=s.getBoundingClientRect();if(r.top<=y&&r.bottom>y)cur=s});
  links.forEach(function(a,i){a.setAttribute('aria-current',secs[i]===cur?'true':'false')});
  rail.classList.toggle('on',!!cur&&(!hero||hero.getBoundingClientRect().bottom<W.innerHeight*.5))});
 /* percorso: segnaposto che scorre sulla fase scelta */
 var ph=D.getElementById('phases');
 if(ph){var tr=D.createElement('div');tr.className='sc-track';tr.setAttribute('aria-hidden','true');tr.innerHTML='<b></b><u></u>';ph.appendChild(tr);var seen=false;
  function place(){var bs=$$('[role=tab]',ph);if(!bs.length)return;var k=0;bs.forEach(function(b,i){if(b.getAttribute('aria-selected')==='true')k=i});
   var pr=ph.getBoundingClientRect(),br=bs[k].getBoundingClientRect();var x=seen?(br.left-pr.left+br.width*.5):0;
   tr.querySelector('b').style.width=x+'px';tr.querySelector('u').style.left=x+'px';if(tr.parentNode!==ph)ph.appendChild(tr)}
  new MutationObserver(function(){if(tr.parentNode!==ph)ph.appendChild(tr);place()}).observe(ph,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-selected']});
  reveal([ph],'sc-seen',{threshold:.4});new MutationObserver(function(){if(ph.classList.contains('sc-seen')&&!seen){seen=true;setTimeout(place,RM?0:150)}}).observe(ph,{attributes:true,attributeFilter:['class']});
  W.addEventListener('resize',place);place()}
 /* metodo: linea che si riempie con lo scroll */
 var fl=$('#metodo .flow');if(fl){var ln=D.createElement('div');ln.className='sc-flowline';ln.setAttribute('aria-hidden','true');ln.innerHTML='<i></i>';fl.insertBefore(ln,fl.firstChild);
  onScroll(function(){var r=fl.getBoundingClientRect();var p=(W.innerHeight*.85-r.top)/(r.height+W.innerHeight*.35);p=Math.max(0,Math.min(1,p));ln.style.setProperty('--p',RM?(p>0?1:0):p.toFixed(3))})}
 tick();return true}
/* ---------------- PERCORSO DI UNA FAMIGLIA ---------------- */
function famiglia(){var panels=$$('.pf-panel'),tabsWrap=D.getElementById('percorso-fasi');if(panels.length<2||!tabsWrap)return false;
 H.classList.add('fr-on');progressBar();
 /* schede della testata: diventano salti ai capitoli (cloni senza i vecchi ascoltatori) */
 var tabs=$$('.pf-tab',tabsWrap).map(function(t){var c=t.cloneNode(true);t.parentNode.replaceChild(c,t);c.removeAttribute('role');c.removeAttribute('aria-selected');c.tabIndex=0;return c});
 tabsWrap.removeAttribute('role');tabsWrap.setAttribute('role','navigation');
 panels.forEach(function(p){p.hidden=false;p.removeAttribute('role');p.removeAttribute('aria-labelledby')});
 /* il vecchio script nasconde le fasi dopo 250 ms: le teniamo visibili */
 new MutationObserver(function(ms){ms.forEach(function(m){if(m.target.hidden)m.target.hidden=false})}).observe(panels[0].parentNode,{subtree:true,attributes:true,attributeFilter:['hidden']});
 tabs.forEach(function(t,i){t.addEventListener('click',function(){go(i,true)})});
 $$('[data-go]').forEach(function(b){var c=b.cloneNode(true);b.parentNode.replaceChild(c,b);c.addEventListener('click',function(){go(+c.getAttribute('data-go'),true)})});
 /* linea del tempo fissa */
 var bar=D.createElement('nav');bar.className='fr-bar';bar.setAttribute('aria-label',tabsWrap.getAttribute('aria-label')||'');
 bar.innerHTML='<div class="wrap"><div class="fr-road" aria-hidden="true"><svg viewBox="0 0 1000 30" preserveAspectRatio="none"><path class="bg" d="M6 18 C 180 4, 320 28, 500 14 S 820 4, 994 16"/><path class="fg" d="M6 18 C 180 4, 320 28, 500 14 S 820 4, 994 16"/></svg></div><div class="fr-nodes"></div></div>';
 D.body.appendChild(bar);var nodes=$('.fr-nodes',bar);
 nodes.innerHTML=tabs.map(function(t,i){var n=$('b',t),l=$('.pf-tl',t);return '<button type="button" data-i="'+i+'"><b>'+(n?n.innerHTML:i+1)+'</b><span class="t">'+(l?l.innerHTML:'')+'</span></button>'}).join('');
 var nbtn=$$('button',nodes);nbtn.forEach(function(b,i){b.addEventListener('click',function(){go(i,true)})});
 var path=$('.fr-road .fg',bar),L0=0;try{L0=path.getTotalLength()}catch(e){}path.style.strokeDasharray=L0+' '+L0;
 var dot=D.createElementNS('http://www.w3.org/2000/svg','g');dot.innerHTML='<circle r="8" fill="var(--oro)"/><circle r="3.5" fill="var(--cipresso)"/>';$('.fr-road svg',bar).appendChild(dot);
 /* strada della testata */
 var hfg=$('.pf-road path.fg'),hcar=$('.pf-car'),HL=0;try{HL=hfg.getTotalLength()}catch(e){}
 /* scena nel riquadro laterale */
 var side=$('.pf-side'),scene=null;if(side){scene=D.createElement('div');scene.className='fr-scene';scene.setAttribute('aria-hidden','true');side.insertBefore(scene,side.firstChild)}
 var cur=-1;
 function setCur(i){if(i===cur)return;cur=i;tabs.forEach(function(t,j){t.setAttribute('aria-current',j===i?'step':'false')});nbtn.forEach(function(b,j){b.setAttribute('aria-current',j===i?'true':'false')});
  panels.forEach(function(p,j){p.classList.toggle('fr-act',j===i);if(j<=i)p.classList.add('fr-seen')});
  if(scene&&tabs[i]){var t=tabs[i],ic=$('.pf-dot',t),n=$('b',t),l=$('.pf-tl',t),s=$('small',t);
   scene.innerHTML='<div class="ic">'+(ic?ic.innerHTML:'')+'</div><div class="txt"><b>'+(n?n.innerHTML:'')+'</b><div class="l">'+(l?l.innerHTML:'')+'</div><small>'+(s?s.innerHTML:'')+'</small></div>'}}
 function go(i,focus){var p=panels[i];if(!p)return;smooth(p);history.replaceState(null,'','#'+p.id);setCur(i);if(focus){var h=$('h2',p);if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}}}
 /* passi che entrano uno per uno */
 var steps=$$('.pf-step');if(RM)steps.forEach(function(s){s.classList.add('fr-in')});else{
  if('IntersectionObserver' in W){var io=new IntersectionObserver(function(es){var k=0;es.forEach(function(e){if(e.isIntersecting){var el=e.target;setTimeout(function(){el.classList.add('fr-in')},(k++)*110);io.unobserve(el)}})},{threshold:.15,rootMargin:'0px 0px -8% 0px'});steps.forEach(function(s){io.observe(s)})}else steps.forEach(function(s){s.classList.add('fr-in')})}
 /* numeri della famiglia */
 $$('.pf-chip b').forEach(function(b){var to=parseInt(b.textContent,10);if(!isFinite(to)||RM)return;b.textContent='0';var t0=null;setTimeout(function(){requestAnimationFrame(function f(ts){if(t0===null)t0=ts;var p=Math.min(1,(ts-t0)/900);b.textContent=String(Math.round(to*(1-Math.pow(1-p,3))));if(p<1)requestAnimationFrame(f)})},350)});
 /* avanzamento con lo scroll */
 var heroTabs=tabsWrap;
 onScroll(function(){var top=panels[0].getBoundingClientRect().top+W.scrollY,last=panels[panels.length-1],bot=last.getBoundingClientRect().bottom+W.scrollY;
  var probe=W.scrollY+W.innerHeight*.42;var f=Math.max(0,Math.min(1,(probe-top)/Math.max(1,bot-top)));
  var i=0;panels.forEach(function(p,j){if(p.getBoundingClientRect().top+W.scrollY<=probe)i=j});setCur(i);
  /* posizione sul tragitto: ogni capitolo occupa un quarto della strada */
  var pr=panels[i].getBoundingClientRect(),inP=Math.max(0,Math.min(1,(probe-(pr.top+W.scrollY))/Math.max(1,pr.height)));var g=(i+inP)/panels.length;
  if(L0){path.style.strokeDashoffset=(L0*(1-g)).toFixed(1);var pt=path.getPointAtLength(L0*g);dot.setAttribute('transform','translate('+pt.x.toFixed(1)+','+pt.y.toFixed(1)+') scale('+(1000/Math.max(1,path.ownerSVGElement.getBoundingClientRect().width)).toFixed(3)+',1)')}
  if(HL&&hcar){var hg=Math.max(g,.02);hfg.style.strokeDasharray=HL;hfg.style.strokeDashoffset=(HL*(1-hg)).toFixed(1);var hp=hfg.getPointAtLength(HL*hg);hcar.setAttribute('transform','translate('+hp.x.toFixed(1)+','+hp.y.toFixed(1)+')')}
  var hb=heroTabs.getBoundingClientRect().bottom;bar.classList.toggle('on',hb<hdrH()&&W.scrollY<bot-W.innerHeight*.3)});
 /* link diretto a una fase: #p-arrivo */
 var h=location.hash.slice(1);var k=panels.map(function(p){return p.id}).indexOf(h);
 setCur(k>-1?k:0);if(k>-1)setTimeout(function(){smooth(panels[k])},300);
 setTimeout(tick,300);tick();return true}
function boot(){if(!famiglia())home()}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',boot);else boot();
})();

/* v2.0: menu mobile nelle pagine che caricano solo scene.js (Journal) */
(function(){if(document.querySelector('script[src*="app.js"],script[src*="guida.js"],script[src*="strumenti.js"],script[src*="tools-v2.js"]'))return;var b=document.querySelector(".menu-t"),n=document.querySelector(".nav"),h=document.querySelector(".hdr");if(b&&n)b.addEventListener("click",function(){var o=n.classList.toggle("open");b.setAttribute("aria-expanded",o);if(o&&h)h.classList.add("solid")});})();
