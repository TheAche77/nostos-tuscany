
(function(){
var D=JSON.parse(document.getElementById('st-data').textContent);
var LANGS=['it','en','de','fr','nl'];
var U={
it:{play:'▶ Segua il percorso',pausa:'❚❚ Pausa',passo:'Passo',tempo:'tempo',benessere:'benessere',mod:'modello sociologico',dat:'dato statistico',fonti:'Fonti e studi',ok:'fonte verificata',nv:'non verificato',tip:'consiglio pratico',tutti:'Tutti',vero:'Vero',falso:'Falso',giusto:'Esatto.',sbagliato:'Non proprio.',pro:'Chi consultare',approf:'Approfondisca nel Libro di casa',bozza:'Pubblicata · informativo',noconsul:'Nostos non dà consulenza legale, fiscale o medica: verifichi sempre con un professionista abilitato.',tr:'',verif:'Fonti controllate il 15/12/2026. Le voci «non verificato» non hanno ancora una fonte ufficiale confermata.',fatto:'fatto',ascolta:'Ascolti',grande:'Tocchi per chiudere',revisione:'Testi riletti da un secondo modello di intelligenza artificiale; non ancora riletti da un professionista.',hub:'Tutti gli strumenti',stampa:'Stampa',crumb:'Strumenti'},
en:{play:'▶ Follow the path',pausa:'❚❚ Pause',passo:'Step',tempo:'time',benessere:'well-being',mod:'sociological model',dat:'statistical data',fonti:'Sources and studies',ok:'source checked',nv:'not verified',tip:'practical tip',tutti:'All',vero:'True',falso:'False',giusto:'Correct.',sbagliato:'Not quite.',pro:'Who to ask',approf:'Read more in the House Book',bozza:'Published · for information',noconsul:'Nostos does not give legal, tax or medical advice: always check with a qualified professional.',tr:'Machine translation, to be reviewed.',verif:'Sources checked on 15/12/2026. Items marked «not verified» do not yet have a confirmed official source.',fatto:'done',ascolta:'Listen',grande:'Tap to close',revisione:'Texts reviewed by a second AI model; not yet reviewed by a professional.',hub:'All tools',stampa:'Print',crumb:'Tools'},
de:{play:'▶ Dem Weg folgen',pausa:'❚❚ Pause',passo:'Schritt',tempo:'Zeit',benessere:'Wohlbefinden',mod:'soziologisches Modell',dat:'statistische Daten',fonti:'Quellen und Studien',ok:'Quelle geprüft',nv:'nicht geprüft',tip:'praktischer Tipp',tutti:'Alle',vero:'Wahr',falso:'Falsch',giusto:'Richtig.',sbagliato:'Nicht ganz.',pro:'Wen fragen',approf:'Mehr im Hausbuch',bozza:'Veröffentlicht · zur Information',noconsul:'Nostos bietet keine Rechts-, Steuer- oder medizinische Beratung: Prüfen Sie immer mit einer zugelassenen Fachperson.',tr:'Maschinelle Übersetzung, noch zu prüfen.',verif:'Quellen geprüft am 15.12.2026. Punkte mit «nicht geprüft» haben noch keine bestätigte amtliche Quelle.',fatto:'erledigt',ascolta:'Anhören',grande:'Zum Schließen tippen',revisione:'Texte von einem zweiten KI-Modell gegengelesen; noch nicht von einer Fachperson geprüft.',hub:'Alle Werkzeuge',stampa:'Drucken',crumb:'Werkzeuge'},
fr:{play:'▶ Suivre le parcours',pausa:'❚❚ Pause',passo:'Étape',tempo:'temps',benessere:'bien-être',mod:'modèle sociologique',dat:'donnée statistique',fonti:'Sources et études',ok:'source vérifiée',nv:'non vérifié',tip:'conseil pratique',tutti:'Tous',vero:'Vrai',falso:'Faux',giusto:'Exact.',sbagliato:'Pas tout à fait.',pro:'Qui consulter',approf:'En savoir plus dans le Livre de la maison',bozza:'Publié · à titre informatif',noconsul:'Nostos ne donne pas de conseil juridique, fiscal ou médical : vérifiez toujours auprès d\u2019un professionnel habilité.',tr:'Traduction automatique, à relire.',verif:'Sources vérifiées le 15/12/2026. Les points «non vérifié» n\u2019ont pas encore de source officielle confirmée.',fatto:'fait',ascolta:'Écouter',grande:'Touchez pour fermer',revisione:'Textes relus par un second modèle d\u2019IA ; pas encore relus par un professionnel.',hub:'Tous les outils',stampa:'Imprimer',crumb:'Outils'},
nl:{play:'▶ Volg het pad',pausa:'❚❚ Pauze',passo:'Stap',tempo:'tijd',benessere:'welzijn',mod:'sociologisch model',dat:'statistisch gegeven',fonti:'Bronnen en studies',ok:'bron gecontroleerd',nv:'niet geverifieerd',tip:'praktische tip',tutti:'Alle',vero:'Waar',falso:'Onwaar',giusto:'Juist.',sbagliato:'Niet helemaal.',pro:'Wie raadplegen',approf:'Meer in het Huisboek',bozza:'Gepubliceerd · ter informatie',noconsul:'Nostos geeft geen juridisch, fiscaal of medisch advies: controleer altijd bij een bevoegde professional.',tr:'Machinevertaling, nog na te kijken.',verif:'Bronnen gecontroleerd op 15-12-2026. Punten met «niet geverifieerd» hebben nog geen bevestigde officiële bron.',fatto:'klaar',ascolta:'Beluisteren',grande:'Tik om te sluiten',revisione:'Teksten nagelezen door een tweede AI-model; nog niet door een professional.',hub:'Alle hulpmiddelen',stampa:'Afdrukken',crumb:'Hulpmiddelen'}};
var qs=new URLSearchParams(location.search);
var lang=qs.get('lang')||localStorage.getItem('nostos-lang')||'it';
if(LANGS.indexOf(lang)<0)lang='it';
var avail=D.langs||['it'];if(avail.indexOf(lang)<0)lang='it';
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function $(s,r){return (r||document).querySelector(s)}
function h(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
window.ST={U:U,esc:esc,h:h,lang:function(){return lang},D:D};
function meta(it,u,src){
  var m='';
  (it.f||[]).forEach(function(n){m+='<a class="st-src" href="#fonte-'+n+'">['+n+']</a>'});
  if(it.f&&it.f.length){m+= (it.v||it.m)?'<span class="st-ok">✓ '+u.ok+'</span>':'<span class="st-nv">'+u.nv+'</span>'}
  else if(!it.f||!it.f.length){ if(/non verificat/i.test((it.d||'')+(it.t||'')))m+='<span class="st-nv">'+u.nv+'</span>'; else m+='<span class="st-tip">'+u.tip+'</span>'}
  if(it.tag)m+='<span class="st-tag">'+esc(it.tag)+'</span>';
  return '<div class="st-meta">'+m+'</div>';
}
function hero(p,u){
  var hr=$('#st-hero');var s='<div class="st-wrap">'+(D.kind==='hub'?'<div class="st-crumb">'+esc(u.crumb)+'</div>':'<div class="st-crumb"><a href="index.html">← '+esc(u.hub)+'</a></div>')+'<h1>'+esc(p.titolo)+'</h1><p class="st-sum">'+esc(p.sommario)+'</p>';
  if(p.numero&&p.numero.valore){s+='<div class="st-big"><b data-count="'+esc(p.numero.valore)+'">'+esc(p.numero.valore)+'</b><span>'+esc(p.numero.etichetta)+(p.numero.f?' <a class="st-src" href="#fonte-'+p.numero.f[0]+'">['+p.numero.f[0]+']</a>':'')+'</span></div>'}
  s+='<div class="st-flags"><span class="st-flag">'+esc(u.bozza)+'</span>'+(lang!=='it'&&u.tr?'<span class="st-flag">'+esc(u.tr)+'</span>':'')+'</div>';
  s+='<div class="st-lang st-noprint">'+avail.map(function(l){return '<button data-l="'+l+'" aria-pressed="'+(l===lang)+'">'+l.toUpperCase()+'</button>'}).join('')+'</div></div>';
  hr.innerHTML=s;
  hr.querySelectorAll('.st-lang button').forEach(function(b){b.onclick=function(){lang=b.dataset.l;try{localStorage.setItem('nostos-lang',lang)}catch(_){}var u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState(null,'',u.pathname+u.search+u.hash);render()}});
  var b=hr.querySelector('[data-count]');if(b){var m=String(b.dataset.count).match(/^(\d+)(.*)$/);if(m&&+m[1]>1&&+m[1]<5000){var n=+m[1],t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/900);b.textContent=Math.round(n*k*(2-k))+m[2];if(k<1)requestAnimationFrame(f)})(t0)}}
}
function blockSteps(b,u){var ol=h('ol','st-steps');b.items.forEach(function(it,i){var li=h('li','st-step','<h3>'+esc(it.t)+'</h3><p>'+esc(it.d)+'</p>'+meta(it,u));li.dataset.n=i+1;ol.appendChild(li)});return ol}
function blockCheck(b,u,key){var box=h('div','st-chks');var st=JSON.parse(localStorage.getItem(key)||'{}');var ring=h('div','st-ring','<i>0%</i>');
  function upd(){var n=b.items.length,d=0;for(var k in st)if(st[k])d++;var p=Math.round(100*d/n);ring.style.setProperty('--p',p);ring.firstChild.textContent=d+'/'+n}
  b.items.forEach(function(it,i){var l=h('label','st-chk'+(st[i]?' done':''),'<input type="checkbox"'+(st[i]?' checked':'')+'><div><h3>'+esc(it.t)+'</h3>'+(it.d?'<p>'+esc(it.d)+'</p>':'')+meta(it,u)+'</div>');
   l.querySelector('input').onchange=function(e){st[i]=e.target.checked;l.classList.toggle('done',st[i]);localStorage.setItem(key,JSON.stringify(st));upd()};box.appendChild(l)});
  upd();return {el:box,ring:ring}}
function blockCards(b,u){var wrap=h('div');var tags=[];b.items.forEach(function(it){(it.tag||'').split(/\s*·\s*/).forEach(function(t){if(t&&tags.indexOf(t)<0)tags.push(t)})});
  var grid=h('div','st-cards');
  function draw(sel){grid.innerHTML='';b.items.forEach(function(it){if(sel&&(it.tag||'').indexOf(sel)<0&&(it.tag||'')!=='tutti')return;var c=h('div','st-card'+(it.tag&&/^(verde|giallo|arancione|rosso)$/.test(it.tag)?' c-'+it.tag:''),'<h3>'+esc(it.t)+'</h3><p>'+esc(it.d)+'</p>'+meta(it,u));grid.appendChild(c)})}
  if(tags.length>1&&!tags.every(function(t){return /^(verde|giallo|arancione|rosso)$/.test(t)})){var f=h('div','st-filters');var all=h('button','st-chip',u.tutti);all.setAttribute('aria-pressed','true');f.appendChild(all);
   var btns=[all];tags.filter(function(t){return t!=='tutti'}).forEach(function(t){var x=h('button','st-chip',esc(t));x.setAttribute('aria-pressed','false');x.onclick=function(){btns.forEach(function(y){y.setAttribute('aria-pressed','false')});x.setAttribute('aria-pressed','true');draw(t)};btns.push(x);f.appendChild(x)});
   all.onclick=function(){btns.forEach(function(y){y.setAttribute('aria-pressed','false')});all.setAttribute('aria-pressed','true');draw(null)};f.style.marginBottom='12px';wrap.appendChild(f)}
  draw(null);wrap.appendChild(grid);return wrap}
function blockQuiz(b,u){var g=h('div','st-quiz');b.items.forEach(function(it){var q=h('div','st-q','<p class="q">'+esc(it.q)+'</p><div class="btns"><button data-a="1">'+u.vero+'</button><button data-a="0">'+u.falso+'</button></div><div class="ans"></div>');
  q.querySelectorAll('button').forEach(function(bt){bt.onclick=function(){var ok=(bt.dataset.a==='1')===!!it.a;q.className='st-q r '+(ok?'good':'bad');q.querySelector('.ans').innerHTML='<b>'+(ok?u.giusto:u.sbagliato)+'</b> '+esc(it.spiega)+meta(it,u)}});g.appendChild(q)});return g}
function blockPhr(b,u){var g=h('div','st-phr');b.items.forEach(function(it){var c=h('div','st-ph','<div><b>'+esc(it.it)+'</b><small>'+esc(lang==='it'?(it.en_orig||it.en):it.en)+'</small></div><button title="'+u.ascolta+'" aria-label="'+u.ascolta+'">🔊</button>');
  c.querySelector('button').onclick=function(e){e.stopPropagation();try{var s=new SpeechSynthesisUtterance(it.it);s.lang='it-IT';s.rate=.9;speechSynthesis.cancel();speechSynthesis.speak(s)}catch(_){}};
  c.querySelector('div').onclick=function(){var z=$('#st-zoom');z.innerHTML='<p>'+esc(it.it)+'</p><small style="margin-top:18px;opacity:.7">'+u.grande+'</small>';z.className='st-zoom on'};g.appendChild(c)});return g}
function blockCosti(b,u){return blockCards({items:b.items.map(function(x){return{t:x.voce,d:x.d,f:x.f,v:x.v}})},u)}
function blockFlow(b,u){var w=h('div','st-flow');var n=b.items.length,cur=0,tm=null;
  var track=h('div','st-ftrack');track.style.setProperty('--n',n);var bar=h('div','st-fbar');track.appendChild(bar);
  var det=h('div','st-fdet');det.setAttribute('aria-live','polite');
  var btns=b.items.map(function(it,i){var x=h('button','st-fnode','<i>'+(i+1)+'</i><span>'+esc(it.t)+'</span>');x.type='button';x.onclick=function(){stop();go(i)};track.appendChild(x);return x});
  function go(i){cur=i;btns.forEach(function(x,j){x.classList.toggle('on',j===i);x.classList.toggle('done',j<i);x.setAttribute('aria-pressed',j===i)});bar.style.setProperty('--p',n>1?i/(n-1):1);
    var it=b.items[i];det.innerHTML='<small>'+u.passo+' '+(i+1)+' / '+n+'</small><h3>'+esc(it.t)+'</h3><p>'+esc(it.d)+'</p>'+meta(it,u);det.classList.remove('fx');void det.offsetWidth;det.classList.add('fx')}
  var pl=h('button','st-chip st-noprint',u.play);pl.type='button';
  function stop(){if(tm){clearInterval(tm);tm=null;pl.textContent=u.play}}
  pl.onclick=function(){if(tm){stop();return}pl.textContent=u.pausa;if(cur>=n-1)go(0);tm=setInterval(function(){if(cur>=n-1){stop();return}go(cur+1)},2600)};
  w.appendChild(track);w.appendChild(det);w.appendChild(pl);go(0);
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!tm&&cur===0&&!w.dataset.auto){w.dataset.auto=1;pl.onclick()}})},{threshold:.5});io.observe(w);
  return w}
function blockCurve(b,u){var w=h('div','st-curve');var n=b.items.length,W=640,Hh=250,px=92,py=40;
  var pts=b.items.map(function(it,i){return [px+i*(W-2*px)/(n-1),py+(100-(it.y||50))*(Hh-2*py)/100]});
  var d='M'+pts[0][0]+','+pts[0][1];for(var i=1;i<n;i++){var a=pts[i-1],c=pts[i],mx=(a[0]+c[0])/2;d+=' C'+mx+','+a[1]+' '+mx+','+c[1]+' '+c[0]+','+c[1]}
  var svg='<svg viewBox="0 0 '+W+' '+(Hh+30)+'" role="img" aria-label="'+esc(b.titolo)+'"><defs><linearGradient id="stcg" x1="0" x2="1"><stop offset="0" stop-color="#C9A66B"/><stop offset=".45" stop-color="#B5573A"/><stop offset="1" stop-color="#2F3B2F"/></linearGradient></defs>'+
   '<line x1="'+px/2+'" y1="'+(Hh-8)+'" x2="'+(W-8)+'" y2="'+(Hh-8)+'" class="ax"/><line x1="'+px/2+'" y1="8" x2="'+px/2+'" y2="'+(Hh-8)+'" class="ax"/>'+
   '<text x="'+(W-10)+'" y="'+(Hh+14)+'" text-anchor="end" class="axl">'+esc(u.tempo)+' →</text><text x="'+(px/2+6)+'" y="18" class="axl">↑ '+esc(u.benessere)+'</text>'+
   '<path d="'+d+'" class="cv" pathLength="1"/>'+pts.map(function(p,i){return '<g class="pt" data-i="'+i+'" tabindex="0" role="button" aria-label="'+esc(b.items[i].t)+'"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="15" class="halo"/><circle cx="'+p[0]+'" cy="'+p[1]+'" r="8"/><text x="'+p[0]+'" y="'+(p[1]+(p[1]<Hh/2?-20:30))+'" text-anchor="middle">'+esc(b.items[i].t)+'</text></g>'}).join('')+'</svg>';
  w.innerHTML=(b.nota?'<p class="st-bnote"><span class="st-tag">'+esc(u.mod)+'</span> '+esc(b.nota)+'</p>':'')+svg;var det=h('div','st-fdet');det.setAttribute('aria-live','polite');w.appendChild(det);
  function go(i){w.querySelectorAll('.pt').forEach(function(g){g.classList.toggle('on',+g.dataset.i===i)});var it=b.items[i];det.innerHTML='<h3>'+esc(it.t)+'</h3><p>'+esc(it.d)+'</p>'+meta(it,u)}
  w.querySelectorAll('.pt').forEach(function(g){var i=+g.dataset.i;g.onclick=function(){go(i)};g.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go(i)}}});go(0);
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){w.classList.add('in');io.unobserve(w)}})},{threshold:.3});io.observe(w);
  return w}
function blockNum(b,u){var w=h('div','st-nums');var mx=b.max||Math.max.apply(null,b.items.map(function(x){return x.n||0}));
  if(b.nota)w.appendChild(h('p','st-bnote','<span class="st-tag">'+esc(u.dat)+'</span> '+esc(b.nota)));
  b.items.forEach(function(it){var r=h('div','st-num','<div class="lb"><b>'+esc(it.t)+'</b><span>'+esc(it.tag||it.n)+'</span></div><div class="tr"><i style="--w:'+Math.max(2,100*(it.n||0)/mx)+'%"></i></div>'+(it.d?'<p>'+esc(it.d)+'</p>':'')+meta({f:it.f,v:it.v},u));w.appendChild(r)});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){w.classList.add('in');io.unobserve(w)}})},{threshold:.2});io.observe(w);
  return w}
var NAV0=null,FT0=null;
function setNav(){var n=document.getElementById('nav'),f=document.querySelector('footer .links');if(!n)return;if(NAV0===null){NAV0=n.innerHTML;FT0=f?f.innerHTML:''}
  var x=(D.nav||{})[lang];n.innerHTML=x?x.nav:NAV0;if(f)f.innerHTML=(x&&x.foot)?x.foot:FT0;}
function render(){
  var P=D.P[lang]||D.P.it;var u=U[lang];document.documentElement.lang=lang;setNav();document.title=P.titolo+' · Nostos';
  hero(P,u);var m=$('#st-body');m.innerHTML='';
  if(D.kind!=='content'&&window['ST_'+D.kind]){window['ST_'+D.kind](m,P,u,lang)}
  (P.blocchi||[]).forEach(function(b,bi){var sec=h('section','st-block');var head=h('div','st-bh','<h2>'+esc(b.titolo)+'</h2>');sec.appendChild(head);var el;
    if(b.tipo==='passi')el=blockSteps(b,u);else if(b.tipo==='checklist'){var r=blockCheck(b,u,'nostos-chk-'+D.slug+'-'+bi);el=r.el;head.appendChild(r.ring)}else if(b.tipo==='schede')el=blockCards(b,u);else if(b.tipo==='domande')el=blockQuiz(b,u);else if(b.tipo==='frasi')el=blockPhr(b,u);else if(b.tipo==='costi')el=blockCosti(b,u);else if(b.tipo==='flusso')el=blockFlow(b,u);else if(b.tipo==='curva')el=blockCurve(b,u);else if(b.tipo==='numeri')el=blockNum(b,u);
    if(el)sec.appendChild(el);m.appendChild(sec)});
  if(P.professionista){m.appendChild(h('div','st-pro','<div style="font-size:28px">⚖︎</div><div><b>'+u.pro+':</b> '+esc(P.professionista)+'<br><small>'+u.noconsul+'</small></div>'))}
  if(D.links&&D.links.length){var s=h('section','st-block','<h2 style="font-size:24px">'+u.approf+'</h2>');var l=h('div','st-links');D.links.forEach(function(x){l.innerHTML+='<a href="'+esc(x[0])+'">'+esc(x[1])+' →</a>'});s.appendChild(l);m.appendChild(s)}
  var f=h('details','st-fonti');f.id='fonti';f.open=true;var fl=(D.fonti||[]).map(function(x,i){return '<li id="fonte-'+(i+1)+'"><a href="'+esc(x[1])+'" target="_blank" rel="noopener">'+esc(x[0])+'</a></li>'}).join('');
  f.innerHTML='<summary>'+u.fonti+' ('+(D.fonti||[]).length+')</summary>'+(fl?'<ol>'+fl+'</ol>':'')+'<p class="st-note">'+(P.verificato?u.verif.replace(/15([./-])12([./-])2026/,function(m,a,c){var x=P.verificato.split('/');return x[0]+a+x[1]+c+x[2]}):u.verif)+'<br>'+u.revisione+'<br>'+u.noconsul+'</p>';m.appendChild(f);
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
  document.querySelectorAll('.st-step').forEach(function(x,i){x.style.transitionDelay=(i%6)*70+'ms';io.observe(x)});
  syncToolLanguages();
}
function syncToolLanguages(){
 var page=location.pathname.split('/').pop()||'index.html';
 document.querySelectorAll('.lang a[hreflang]').forEach(function(a){
   var l=a.getAttribute('hreflang');
   if(avail.indexOf(l)<0)return;
   var u=new URL(location.href);
   u.pathname=location.pathname.substring(0,location.pathname.lastIndexOf('/')+1)+page;
   u.searchParams.set('lang',l);
   a.setAttribute('href',page+u.search+u.hash);
   if(l===lang)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');
 });
}
window.ST.render=render;

document.addEventListener('click',function(e){var a=e.target.closest('.lang a[hreflang]');if(a){var l=a.getAttribute('hreflang');if(avail.indexOf(l)>=0){syncToolLanguages();try{localStorage.setItem('nostos-lang',l)}catch(_){}}}},true);
document.addEventListener('DOMContentLoaded',function(){var z=$('#st-zoom');if(z)z.onclick=function(){z.className='st-zoom'};render()});
})();
