/* Nostos · Il Libro di casa, parti dinamiche — guida/assets/guida-dinamica.js
   Caricato da guida.js solo su hub (index), schede statiche e scheda.html, in tutte le lingue.
   HUB: percorso in 12 fasi zoomabile con lente sulla fase, risultati che entrano animati, conteggio dal vivo.
   SCHEDA: linea del tempo animata della scadenza (dai campi trigger di micro-bisogni.json) e checklist «cosa fare adesso»
   costruita solo con le azioni della scheda (breve.cosa); senza azioni non compare. Le spunte non vengono salvate. Nessuna risorsa esterna. */
(function(){"use strict";
var D=document,W=window,H=D.documentElement;
var RM=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches;
var CFG={};try{CFG=JSON.parse(D.getElementById('g-cfg').textContent)}catch(e){}
var UI=CFG.ui||{},LANG=CFG.lang||(H.getAttribute('lang')||'it').slice(0,2),ROOT=CFG.root||'';
function u(k){return UI[k]||''}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function tx(o){if(o==null)return'';if(typeof o==='string')return o;return o[LANG]||o.en||o.it||''}
var L5={it:{now:"Cosa fare adesso",saved:"Le spunte restano solo su questa pagina e non vengono salvate.",arr:"Arrivo",today:"Oggi",tl:"La scadenza nel tempo",back:"Vista d'insieme",done:"fatti"},
 en:{now:"What to do now",saved:"Ticks stay on this page only and are not saved.",arr:"Arrival",today:"Today",tl:"The deadline over time",back:"Whole journey",done:"done"},
 de:{now:"Was jetzt zu tun ist",saved:"Häkchen bleiben nur auf dieser Seite und werden nicht gespeichert.",arr:"Ankunft",today:"Heute",tl:"Die Frist im Zeitverlauf",back:"Gesamtübersicht",done:"erledigt"},
 fr:{now:"Que faire maintenant",saved:"Les coches restent sur cette page et ne sont pas enregistrées.",arr:"Arrivée",today:"Aujourd'hui",tl:"L'échéance dans le temps",back:"Vue d'ensemble",done:"faits"},
 nl:{now:"Wat nu te doen",saved:"Vinkjes blijven alleen op deze pagina en worden niet opgeslagen.",arr:"Aankomst",today:"Vandaag",tl:"De termijn in de tijd",back:"Overzicht",done:"gedaan"}};
var T=L5[LANG]||L5.en;
function reveal(el){if(RM||!('IntersectionObserver' in W)){el.classList.add('in');return}var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.25});io.observe(el)}
/* ================= HUB ================= */
function hub(){var map=D.querySelector('.g-map'),res=D.getElementById('g-results');if(!res)return false;H.classList.add('gd-on');
 /* risultati che entrano animati */
 new MutationObserver(function(ms){var n=0;ms.forEach(function(m){[].forEach.call(m.addedNodes,function(c){if(c.nodeType===1&&c.classList.contains('g-card')&&!RM){c.classList.add('gd-new');c.style.setProperty('--i',Math.min(n++,18))}})})}).observe(res,{childList:true});
 /* conteggio dal vivo */
 var cnt=D.getElementById('g-count'),last=null;
 if(cnt)new MutationObserver(function(){var b=cnt.querySelector('b');if(!b)return;var to=parseInt(b.textContent,10);if(!isFinite(to))return;var from=last==null?to:last;last=to;if(from===to||RM)return;
  cnt.classList.remove('gd-flash');void cnt.offsetWidth;cnt.classList.add('gd-flash');var t0=null;requestAnimationFrame(function f(ts){if(t0===null)t0=ts;var p=Math.min(1,(ts-t0)/500);b.textContent=String(Math.round(from+(to-from)*(1-Math.pow(1-p,3))));if(p<1)requestAnimationFrame(f)})}).observe(cnt,{childList:true});
 if(!map)return true;
 var wrap=map.closest('.g-mapwrap')||map.parentNode;var stops=[].slice.call(map.querySelectorAll('.stop'));
 var vb=map.viewBox.baseVal,V0=[vb.x,vb.y,vb.width,vb.height],V=V0.slice();
 var out=D.createElement('button');out.type='button';out.className='gd-out';out.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'+esc(T.back);
 wrap.parentNode.insertBefore(out,wrap);var holder=D.createElement('div');holder.style.position='relative';wrap.parentNode.insertBefore(holder,wrap);holder.appendChild(out);holder.appendChild(wrap);
 var lens=D.createElement('div');lens.className='gd-lens';lens.setAttribute('aria-live','polite');holder.parentNode.insertBefore(lens,holder.nextSibling);
 function setF(f){var h=new URLSearchParams(location.hash.slice(1));if(f)h.set('fase',f);else h.delete('fase');var s=h.toString();location.hash=s?s:''}
 function curHashF(){return +(new URLSearchParams(location.hash.slice(1)).get('fase')||0)}
 map.addEventListener('click',function(e){var s=e.target.closest&&e.target.closest('.stop');if(!s)return;e.stopPropagation();var f=+s.getAttribute('data-fase');setF(curHashF()===f?0:f)},true);
 map.addEventListener('keydown',function(e){var s=e.target.closest&&e.target.closest('.stop');if(!s||(e.key!=='Enter'&&e.key!==' '))return;e.preventDefault();e.stopPropagation();var f=+s.getAttribute('data-fase');setF(curHashF()===f?0:f)},true);
 out.addEventListener('click',function(){setF(0)});
 function setVB(v){V=v;map.setAttribute('viewBox',v.map(function(n){return n.toFixed(1)}).join(' '))}
 var an=0;function zoomTo(t){if(RM){setVB(t);return}var from=V.slice(),t0=null,id=++an;requestAnimationFrame(function f(ts){if(id!==an)return;if(t0===null)t0=ts;var p=Math.min(1,(ts-t0)/850),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;setVB(from.map(function(a,i){return a+(t[i]-a)*e}));if(p<1)requestAnimationFrame(f)})}
 function target(f){var s=stops.filter(function(x){return +x.getAttribute('data-fase')===f})[0];if(!s)return V0;var c=s.querySelector('circle.dot');var cx=+c.getAttribute('cx'),cy=+c.getAttribute('cy');
  var w=Math.min(V0[2],560),h=w*V0[3]/V0[2];var x=Math.max(V0[0],Math.min(V0[0]+V0[2]-w,cx-w/2)),y=Math.max(V0[1],Math.min(V0[1]+V0[3]-h,cy+30-h/2));return [x,y,w,h]}
 var curF=-1;
 function fill(f){var s=stops.filter(function(x){return +x.getAttribute('data-fase')===f})[0];if(!s){lens.classList.remove('on');return}
  var l=s.querySelector('text.l'),c=s.querySelector('text.c');var cards=[].slice.call(res.querySelectorAll('.g-card')).slice(0,4);
  var ct=cnt?cnt.cloneNode(true):null;if(ct){[].forEach.call(ct.querySelectorAll('button'),function(b){b.remove()})}
  lens.innerHTML='<div class="gd-lens-h"><h3><b>'+f+'</b>'+esc(l?l.textContent:'')+'</h3><span class="gd-c">'+esc(c?c.textContent:'')+'</span></div><div class="gd-lens-g"></div><div class="gd-lens-a"><button type="button" class="pri gd-all">'+(ct?ct.innerHTML:'')+' →</button><button type="button" class="gd-back">'+esc(T.back)+'</button></div>';
  var g=lens.querySelector('.gd-lens-g');cards.forEach(function(cd,i){var k=cd.cloneNode(true);k.classList.remove('gd-new');k.style.setProperty('--i',i);g.appendChild(k)});
  lens.querySelector('.gd-all').addEventListener('click',function(){var t=D.getElementById('cerca')||res;t.scrollIntoView({behavior:RM?'auto':'smooth'})});
  lens.querySelector('.gd-back').addEventListener('click',function(){setF(0)});
  lens.classList.remove('on');void lens.offsetWidth;lens.classList.add('on')}
 function sync(){var on=stops.filter(function(s){return s.classList.contains('on')})[0];var f=on?+on.getAttribute('data-fase'):0;
  if(f!==curF){curF=f;zoomTo(f?target(f):V0);holder.classList.toggle('gd-zoomed',!!f);wrap.classList.toggle('gd-zoomed',!!f);if(wrap.scrollWidth>wrap.clientWidth)wrap.scrollTo({left:f?(wrap.scrollWidth-wrap.clientWidth)/2:0,behavior:RM?'auto':'smooth'})}
  if(f)fill(f);else lens.classList.remove('on')}
 var pend=0;function later(){if(!pend)pend=requestAnimationFrame(function(){pend=0;sync()})}
 new MutationObserver(later).observe(map,{subtree:true,attributes:true,attributeFilter:['class']});
 new MutationObserver(later).observe(res,{childList:true});
 later();return true}
/* ================= SCHEDA ================= */
function nextDays(mm,dd){var now=new Date(),y=now.getFullYear();var t0=new Date(y,now.getMonth(),now.getDate());var d=new Date(y,mm-1,dd);if(d<t0)d=new Date(y+1,mm-1,dd);return Math.round((d-t0)/864e5)}
function mlab(g){if(g<0)return u('prima_arrivo').replace('{n}',-g);if(g<30)return u('giorno').replace('{n}',g);return u('mese')+' '+Math.round(g/30)}
function timelineSVG(x,W0){var t=x.trigger||{},a=+t.anticipo_giorni||0,y=62,s='';W0=Math.max(320,Math.round(W0||1000));var M=W0<600?24:40;
 function X(v,lo,hi){return M+(v-lo)/(hi-lo)*(W0-2*M)}
 if(t.tipo==='dopo_arrivo'&&t.giorni_dopo_arrivo!=null){var g=+t.giorni_dopo_arrivo,lo=Math.min(0,g-a),hi=Math.max(0,g);var pad=Math.max(10,(hi-lo)*.08);lo-=pad;hi+=pad;
  var x0=X(0,lo,hi),xg=X(g,lo,hi),xa=X(g-a,lo,hi);
  s+='<line class="gd-ax" x1="'+M+'" y1="'+y+'" x2="'+(W0-M)+'" y2="'+y+'"/>';
  if(a)s+='<rect class="gd-win gd-pop" style="--d:.5s" x="'+Math.min(xa,xg)+'" y="'+(y-14)+'" width="'+Math.abs(xg-xa)+'" height="28" rx="6"/>';
  s+='<line class="gd-run gd-draw" style="--L:'+Math.abs(xg-x0).toFixed(0)+'" x1="'+x0+'" y1="'+y+'" x2="'+xg+'" y2="'+y+'"/>';
  s+='<circle class="gd-pt0" cx="'+x0+'" cy="'+y+'" r="8"/><text class="gd-lbl s" x="'+x0+'" y="'+(y-22)+'">'+esc(T.arr)+'</text>';
  if(a)s+='<text class="gd-lbl gd-pop" style="--d:.7s" x="'+((xa+xg)/2)+'" y="'+(y+40)+'">'+esc(u('t_anticipo').replace('{n}',a))+'</text>';
  s+='<g class="gd-pop" style="--d:1.1s"><circle class="gd-ring" cx="'+xg+'" cy="'+y+'" r="10"/><circle class="gd-pt" cx="'+xg+'" cy="'+y+'" r="9"/><text class="gd-lbl hot" x="'+xg+'" y="'+(y-22)+'">'+esc(mlab(g))+'</text></g>';
  return {svg:s,h:110,w:W0}}
 if(t.tipo==='data_annuale'&&t.data){var p=String(t.data).split('-'),mm=+p[0],dd=+p[1];if(!mm||!dd)return null;var mesi=CFG.mesi||[];
  function doy(m,d){return (Date.UTC(2027,m-1,d)-Date.UTC(2027,0,1))/864e5}var lo=0,hi=365,xd=X(doy(mm,dd),lo,hi),now=new Date(),xt=X(doy(now.getMonth()+1,now.getDate()),lo,hi);
  s+='<line class="gd-ax" x1="'+M+'" y1="'+y+'" x2="'+(W0-M)+'" y2="'+y+'"/>';
  for(var m=1;m<=12;m++){var xm=X(doy(m,1),lo,hi);s+='<line class="gd-tick" x1="'+xm+'" y1="'+(y-6)+'" x2="'+xm+'" y2="'+(y+6)+'"/><text class="gd-lbl" x="'+(xm+(X(doy(m,15),lo,hi)-xm))+'" y="'+(y+26)+'">'+((W0<520&&m%2===0)?'':esc(mesi[m-1]||m))+'</text>'}
  if(a){var xa=X(Math.max(0,doy(mm,dd)-a),lo,hi);s+='<rect class="gd-win gd-pop" style="--d:.5s" x="'+xa+'" y="'+(y-14)+'" width="'+Math.max(2,xd-xa)+'" height="28" rx="6"/>'}
  s+='<line class="gd-run gd-draw" style="--L:'+Math.abs(xd-M).toFixed(0)+'" x1="'+M+'" y1="'+y+'" x2="'+xd+'" y2="'+y+'"/>';
  s+='<g class="gd-pop" style="--d:.3s"><circle class="gd-today" cx="'+xt+'" cy="'+y+'" r="7"/><text class="gd-lbl s" x="'+xt+'" y="'+(y-40)+'">'+esc(T.today)+'</text></g>';
  var dl=new Date(2027,mm-1,dd).toLocaleDateString(LANG,{day:'numeric',month:'short'});
  s+='<g class="gd-pop" style="--d:1.1s"><circle class="gd-ring" cx="'+xd+'" cy="'+y+'" r="10"/><circle class="gd-pt" cx="'+xd+'" cy="'+y+'" r="9"/><text class="gd-lbl hot" x="'+xd+'" y="'+(y-22)+'">'+esc(dl)+'</text></g>';
  return {svg:s,h:100,w:W0,cd:nextDays(mm,dd)}}
 if(t.tipo==='evento'&&a){var xe=W0-Math.min(140,W0*.22),xr=Math.min(180,W0*.25);var ev=u('t_evento').replace('{e}',String(t.evento||'').replace(/-/g,' '));
  s+='<line class="gd-ax" x1="'+M+'" y1="'+y+'" x2="'+(W0-M)+'" y2="'+y+'"/><rect class="gd-win gd-pop" style="--d:.4s" x="'+xr+'" y="'+(y-14)+'" width="'+(xe-xr)+'" height="28" rx="6"/>';
  s+='<line class="gd-run gd-draw" style="--L:'+(xe-xr)+'" x1="'+xr+'" y1="'+y+'" x2="'+xe+'" y2="'+y+'"/>';
  s+='<circle class="gd-pt0" cx="'+xr+'" cy="'+y+'" r="8"/><text class="gd-lbl s" x="'+xr+'" y="'+(y-22)+'">'+esc(u('t_anticipo').replace('{n}',a))+'</text>';
  s+='<g class="gd-pop" style="--d:1.1s"><circle class="gd-ring" cx="'+xe+'" cy="'+y+'" r="10"/><circle class="gd-pt" cx="'+xe+'" cy="'+y+'" r="9"/><text class="gd-lbl hot" x="'+xe+'" y="'+(y-22)+'">'+esc(ev)+'</text></g>';
  return {svg:s,h:100,w:W0}}
 return null}
function buildScheda(x,root){var facts=root.querySelector('.g-facts');if(!facts||root.querySelector('.gd-tl,.gd-chk'))return;
 var quando='';[].forEach.call(facts.querySelectorAll('.g-fact'),function(f){var b=f.querySelector('b');if(b&&b.textContent.trim()===u('quando')){var p=f.querySelector('p');if(p)quando=p.textContent.trim()}});
 var anchor=facts;var tl=timelineSVG(x,facts.getBoundingClientRect().width-42);
 if(tl){var box=D.createElement('section');box.className='gd-tl';box.setAttribute('aria-label',T.tl);
  var cd='';if(tl.cd!=null&&u('prossima')){var parts=u('prossima').split('{n}');cd='<p class="gd-cd gd-pop" style="--d:1.3s">'+esc(parts[0])+'<b>'+tl.cd+'</b>'+esc(parts[1]||'')+'</p>'}
  box.innerHTML='<h2>'+esc(T.tl)+'</h2>'+(quando?'<p class="gd-sub">'+esc(quando)+'</p>':'')+'<svg viewBox="0 0 '+tl.w+' '+tl.h+'" role="img" aria-label="'+esc(quando||T.tl)+'">'+tl.svg+'</svg>'+cd;
  anchor.parentNode.insertBefore(box,anchor.nextSibling);anchor=box;reveal(box)}
 /* i passi da spuntare sono solo le azioni della scheda (breve.cosa); senza azioni il riquadro non c'è */
 var acts=((x.breve||{}).cosa||[]).map(tx).filter(Boolean);if(!acts.length)return;
 var en=LANG!=='it'&&LANG!=='en';var items=acts.map(function(t){return '<span'+(en?' lang="en"':'')+'>'+esc(t)+'</span>'});
 var C=2*Math.PI*15;var ck=D.createElement('section');ck.className='gd-chk';ck.setAttribute('aria-label',T.now);
 ck.innerHTML='<div class="gd-chk-h"><h2>'+esc(T.now+(en?({de:' (auf Englisch)',fr:' (en anglais)',nl:' (in het Engels)'}[LANG]||''):''))+'</h2><span class="gd-chk-n"><svg viewBox="0 0 38 38" aria-hidden="true"><circle cx="19" cy="19" r="15" fill="none" stroke="#E7E0D3" stroke-width="4"/><circle class="fg" cx="19" cy="19" r="15" fill="none" stroke="var(--cipresso)" stroke-width="4" stroke-linecap="round" stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+C.toFixed(1)+'" transform="rotate(-90 19 19)"/></svg><span aria-live="polite"><b class="gd-d">0</b>/'+items.length+' '+esc(T.done)+'</span></span></div><ul>'+items.map(function(h,i){return '<li style="--i:'+i+'"><label><input type="checkbox"><span class="bx" aria-hidden="true"></span><span class="tx">'+h+'</span></label></li>'}).join('')+'</ul><p class="gd-n">'+esc(T.saved)+'</p>';
 /* il riquadro prende il posto dell'elenco «Cosa fare»: ogni azione compare una volta sola */
 var ol=root.querySelector('.g-breve .g-do');
 if(ol){var h=ol.previousElementSibling;if(h&&h.classList.contains('g-h3'))h.parentNode.removeChild(h);ol.parentNode.replaceChild(ck,ol)}else anchor.parentNode.insertBefore(ck,anchor.nextSibling);
 reveal(ck);
 var bs=[].slice.call(ck.querySelectorAll('input')),fg=ck.querySelector('circle.fg'),dn=ck.querySelector('.gd-d');
 bs.forEach(function(b){b.addEventListener('change',function(){var d=bs.filter(function(z){return z.checked}).length;dn.textContent=d;fg.setAttribute('stroke-dashoffset',(C*(1-d/bs.length)).toFixed(1))})})}
function loadItem(id){return window.nostosCard&&window.nostosCardId===id?window.nostosCard.then(function(b){return b?b.items.filter(function(i){return i.id===id})[0]:loadFullItem(id)}):loadFullItem(id)}
function loadFullItem(id){return fetch(ROOT+'data/micro-bisogni.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){var a=Array.isArray(d)?d:(d.items||d.micro_bisogni||[]);return a.filter(function(i){return i.id===id})[0]})}
function scheda(){var st=D.getElementById('g-static');
 if(st){var id=st.getAttribute('data-id');loadItem(id).then(function(x){if(x)buildScheda(x,st)}).catch(function(){});return true}
 var dyn=D.getElementById('g-scheda');if(!dyn)return false;var id2=new URLSearchParams(location.search).get('id')||'';
 var p=loadItem(id2);function tryB(){if(dyn.querySelector('.g-facts'))p.then(function(x){if(x)buildScheda(x,dyn)}).catch(function(){})}
 new MutationObserver(tryB).observe(dyn,{childList:true});tryB();return true}
function boot(){H.classList.add('gd-on');if(!hub())scheda()}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',boot);else boot();
})();
