/* Nostos · Mappa interattiva dei comuni toscani — guida/assets/comuni-mappa.js
   Legge le schede già presenti nella pagina (nessun testo nuovo sulle schede) e i confini ISTAT
   da comuni-mappa-geo.json. Senza JavaScript la pagina mostra l'elenco originale. Nessuna risorsa esterna. */
(function(){"use strict";
var D=document,W=window;
var SCRIPT=D.currentScript;
function boot(){
var tabs=[].slice.call(D.querySelectorAll('#g-ctabs [role=tab]'));
var hero=D.querySelector('.g-hero');
if(!tabs.length||!hero||!("fetch" in W))return;
var LANG=(D.documentElement.getAttribute('lang')||'it').slice(0,2)==='en'?'en':'it';
var RM=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches;
var T={it:{search:"Cerchi un comune…",map:"Mappa",list:"Elenco",all:"Tutti i temi",reset:"Vista d'insieme",close:"Chiudi",
 cards:"schede",card:"scheda",ver:"verificate",notcov:"non ancora coperto",prov:"Provincia di",provs:"Province",legend:"Legenda",
 b:["meno del 50% verificate","50–74% verificate","75–89% verificate","90–100% verificate","comune non ancora coperto"],
 tl:["fonte verificata per questo tema","tema presente, non verificato","tema non presente"],
 hint:"Passi sopra un comune per i numeri, lo apra con un clic o con Invio. Le frecce del browser riportano alla vista precedente.",
 nores:"Nessun comune coperto con questo nome.",pctlab:"% di schede con fonte verificata",
 sum:"{v} schede su {n} hanno una fonte ufficiale verificata.",kv:"verificata",kn:"non verificata",
 status:"<b>{c}</b> comuni su {t} hanno una fonte verificata per «{h}».",statusAll:"<b>{c}</b> comuni coperti su {t} comuni toscani.",
 provst:"Provincia di {p}: <b>{c}</b> comuni coperti su {t}.",themes:"Temi",
 note:"Le schede sono le stesse dell'elenco: stesso testo, stesse fonti, stessa data di controllo.",
 credit:"Confini: ISTAT 2026",of:"di",open:"Apri",byprov:"Comuni coperti per provincia",region:"Mappa dei comuni della Toscana",
 altro:"Altro"},
 en:{search:"Find a town…",map:"Map",list:"List",all:"All topics",reset:"Whole region",close:"Close",
 cards:"cards",card:"card",ver:"verified",notcov:"not covered yet",prov:"Province of",provs:"Provinces",legend:"Key",
 b:["under 50% verified","50–74% verified","75–89% verified","90–100% verified","town not covered yet"],
 tl:["verified source for this topic","topic present, not verified","topic not present"],
 hint:"Hover a town for the figures, open it with a click or Enter. The browser back button returns to the previous view.",
 nores:"No covered town with this name.",pctlab:"% of cards with a verified source",
 sum:"{v} of {n} cards have a verified official source.",kv:"verified",kn:"not verified",
 status:"<b>{c}</b> of {t} towns have a verified source for “{h}”.",statusAll:"<b>{c}</b> towns covered out of {t} Tuscan municipalities.",
 provst:"Province of {p}: <b>{c}</b> of {t} towns covered.",themes:"Topics",
 note:"These are the same cards as in the list: same text, same sources, same check date.",
 credit:"Boundaries: ISTAT 2026",of:"of",open:"Open",byprov:"Covered towns by province",region:"Map of Tuscan municipalities",
 altro:"Other"}}[LANG];
var THEMES=[["ztl",["ztl-permesso-residenti","ospiti-permesso-ztl-temporaneo"],"ZTL","ZTL"],
 ["sosta",["sosta-permesso-residenti"],"Sosta residenti","Resident parking"],
 ["tari",["casa-tari-iscrizione"],"TARI","Waste tax (TARI)"],
 ["rifiuti",["rifiuti-raccolta-ingombranti"],"Rifiuti ingombranti","Bulky waste"],
 ["residenza",["residenza-anagrafica-cittadino-ue"],"Residenza","Registered residence"],
 ["questura",["questura-appuntamento-impronte"],"Questura e impronte","Questura & fingerprints"],
 ["ssn",["iscrizione-ssn-extra-ue-obbligatoria-o-volontaria"],"Sanità (SSN)","Health service (SSN)"],
 ["nidi",["iscrizione-nido-infanzia-comunale"],"Nidi d'infanzia","Nurseries"],
 ["allerte",["emergenze-allerte-protezione-civile"],"Allerte e protezione civile","Alerts & civil protection"],
 ["stufe",["casa-stufe-legna-pellet-regole"],"Stufe a legna e pellet","Wood & pellet stoves"],
 ["abbruciamenti",["casa-abbruciamenti-divieto"],"Abbruciamenti","Garden burning"],
 ["imu",["casa-imu-pagamento"],"IMU","Property tax (IMU)"],
 ["affitti",["affitti-brevi-casa-propria"],"Affitti brevi","Short lets"]];
var TOF={},TLAB={altro:T.altro};THEMES.forEach(function(t){t[1].forEach(function(i){TOF[i]=t[0]});TLAB[t[0]]=LANG==='en'?t[3]:t[2]});
function fmt(s,o){return s.replace(/\{(\w+)\}/g,function(_,k){return o[k]})}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function norm(s){return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()}
function el(tag,attrs,html){var e=D.createElementNS(tag==='svg'||attrs&&attrs._svg?'http://www.w3.org/2000/svg':'http://www.w3.org/1999/xhtml',tag);if(attrs)for(var k in attrs)if(k!=='_svg')e.setAttribute(k,attrs[k]);if(html!=null)e.innerHTML=html;return e}
function sv(tag,attrs){attrs=attrs||{};attrs._svg=1;return el(tag,attrs)}
/* --- dati dalla pagina o da JSON lazy --- */
var ph=D.getElementById('g-comuni-panels');
var jsonSrc=ph&&ph.getAttribute('data-src');
if(jsonSrc){
 fetch(jsonSrc).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(jd){startMap(jd)}).catch(function(){startMap(null)});
}else{startMap(null)}
function startMap(JD){
var COM={},ORDER=[];
tabs.forEach(function(tb){var k=tb.getAttribute('data-k');
 var nm=(tb.firstChild&&tb.firstChild.nodeType===3?tb.firstChild.nodeValue:tb.textContent).trim();
 var cards=[];
 if(JD&&JD[k]&&Array.isArray(JD[k].cards)){
  cards=JD[k].cards.map(function(c){return {html:c.html,id:c.id||'',th:TOF[c.id]||'altro',v:!!c.v,t:c.t||''}});
 }else{
  var p=D.getElementById('p-'+k);if(!p)return;
  cards=[].slice.call(p.querySelectorAll('article.g-term')).map(function(a){
   var ls=[].slice.call(a.querySelectorAll('a')).filter(function(x){return !x.closest('.src')});var h=ls.length?ls[ls.length-1].getAttribute('href')||'':'';
   var mm=h.match(/[?&]id=([a-z0-9-]+)/)||h.match(/([a-z0-9-]+)\.html(?:$|[?#])/);var id=mm?mm[1]:'';
   return {a:a,id:id,th:TOF[id]||'altro',v:!!a.querySelector('.g-badge.ok'),t:(a.querySelector('h3')||{}).textContent||''}});
 }
 var v=cards.filter(function(c){return c.v}).length;
 var th={};cards.forEach(function(c){var o=th[c.th]||(th[c.th]={n:0,v:0});o.n++;if(c.v)o.v++});
 COM[k]={k:k,name:nm,cards:cards,n:cards.length,v:v,pct:cards.length?Math.round(100*v/cards.length):0,th:th,tab:tb};ORDER.push(k)});
var NC=ORDER.length,NS=0,NV=0;ORDER.forEach(function(k){NS+=COM[k].n;NV+=COM[k].v});
var PCT=NS?Math.round(100*NV/NS):0;
function bin(p){return p>=90?3:p>=75?2:p>=50?1:0}
/* --- contatori nell'intestazione --- */
var big=hero.querySelector('.g-big');var pctB=null;
if(big){big.classList.add('cm-big3');var d3=el('div');d3.innerHTML='<b class="cm-pct" aria-label="'+PCT+'%"><span>0</span><small>%</small></b><span>'+esc(T.pctlab)+'</span>';big.appendChild(d3);pctB=d3.querySelector('.cm-pct span')}
function countUp(node,to,dur){if(!node)return;if(RM){node.textContent=to.toLocaleString(LANG);return}var t0=null;dur=dur||1300;function f(ts){if(t0===null)t0=ts;var p=Math.min(1,(ts-t0)/dur),e=1-Math.pow(1-p,3);node.textContent=Math.round(to*e).toLocaleString(LANG);if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
/* --- struttura --- */
D.documentElement.classList.add('cm-on');
var sec=el('section',{'class':'cm',id:'cm','aria-label':T.region});
sec.innerHTML='<div class="wrap">'+
 '<div class="cm-bar"><label class="g-search" id="cm-sw"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'+
 '<input id="cm-q" type="search" autocomplete="off" spellcheck="false" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="cm-ac" placeholder="'+esc(T.search)+'" aria-label="'+esc(T.search)+'"><ul class="cm-ac" id="cm-ac" role="listbox" hidden></ul></label>'+
 '<div class="cm-seg" role="group" aria-label="'+esc(T.map+' / '+T.list)+'"><button type="button" id="cm-vm" aria-pressed="true"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z M9 4v14 M15 6v14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>'+esc(T.map)+'</button><button type="button" id="cm-vl" aria-pressed="false"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'+esc(T.list)+'</button></div></div>'+
 '<div class="cm-themes" role="group" aria-label="'+esc(T.themes)+'" id="cm-th"></div>'+
 '<p class="cm-status" id="cm-st" aria-live="polite"></p>'+
 '<div class="cm-stage" id="cm-stage"><div class="cm-mapbox" id="cm-box"><button type="button" class="cm-reset" id="cm-reset"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'+esc(T.reset)+'</button><div class="cm-tip" id="cm-tip" role="presentation"></div><p class="cm-credit"><a href="https://www.istat.it/notizia/confini-delle-unita-amministrative-a-fini-statistici-al-1-gennaio-2018-2/" target="_blank" rel="noopener">'+esc(T.credit)+' ↗</a></p></div>'+
 '<aside class="cm-rail"><div><h3>'+esc(T.legend)+'</h3><ul class="cm-leg" id="cm-leg"></ul></div><div><h3>'+esc(T.byprov)+'</h3><ul class="cm-pv" id="cm-pv"></ul></div><p class="cm-hint">'+esc(T.hint)+'</p></aside></div>'+
 '<div class="cm-list" id="cm-list" hidden></div></div>';
hero.parentNode.insertBefore(sec,hero.nextSibling);
var panel=el('aside',{'class':'cm-panel',id:'cm-panel',role:'dialog','aria-modal':'false','aria-labelledby':'cm-pt',hidden:''});
panel.innerHTML='<button type="button" class="cm-grip" id="cm-grip" aria-expanded="false" aria-label="'+esc(LANG==='en'?'Expand':'Espandi')+'"></button><div class="cm-phead"><p class="eyebrow" id="cm-pe"></p><h2 id="cm-pt" tabindex="-1"></h2><button type="button" class="cm-x" id="cm-x" aria-label="'+esc(T.close)+'">×</button></div><div class="cm-pbody" id="cm-pb"></div>';
D.body.appendChild(panel);
var $=function(id){return D.getElementById(id)};
function botOff(){var pl=D.querySelector('.prelaunch');var h=0;if(pl){var cs=getComputedStyle(pl);if(cs.position==='fixed'&&cs.display!=='none')h=pl.getBoundingClientRect().height}D.documentElement.style.setProperty('--cm-bot',Math.round(h)+'px')}
botOff();W.addEventListener('resize',botOff);
var q=$('cm-q'),ac=$('cm-ac'),box=$('cm-box'),tip=$('cm-tip'),st=$('cm-st'),stage=$('cm-stage'),list=$('cm-list');
var S={theme:'',prov:'',sel:'',view:'map'};
/* --- temi --- */
var thHost=$('cm-th');var thCount={};ORDER.forEach(function(k){for(var t in COM[k].th){thCount[t]=(thCount[t]||0)+1}});
var thKeys=THEMES.map(function(t){return t[0]}).concat(['altro']).filter(function(t){return thCount[t]});
thHost.innerHTML='<button type="button" class="cm-chip" data-t="" aria-pressed="true">'+esc(T.all)+'</button>'+thKeys.map(function(t){return '<button type="button" class="cm-chip" data-t="'+t+'" aria-pressed="false">'+esc(TLAB[t])+' <small>'+thCount[t]+'</small></button>'}).join('');
thHost.addEventListener('click',function(e){var b=e.target.closest('.cm-chip');if(!b)return;var t=b.getAttribute('data-t');setTheme(S.theme===t?'':t)});
/* --- geo --- */
var base=SCRIPT&&SCRIPT.src?SCRIPT.src:(D.baseURI);
fetch(new URL('comuni-mappa-geo.json',base).href).then(function(r){if(!r.ok)throw 0;return r.json()}).then(build).catch(function(){
 /* senza geometrie: resta la vista elenco */ $('cm-vm').disabled=true;setView('list');applyHash(true)});
var G,svg,gCom,selP,provHL,VB,FULL,PATH={},PROV={},CEN={};
function build(geo){G=geo;
 svg=sv('svg',{'class':'cm-svg',role:'group','aria-label':T.region,preserveAspectRatio:'xMidYMid meet'});
 var title=sv('title');title.textContent=T.region;svg.appendChild(title);
 var sea=sv('rect',{'class':'cm-sea',x:-5000,y:-5000,width:20000,height:20000});svg.appendChild(sea);
 provHL=sv('path',{'class':'cm-provhl'});
 gCom=sv('g');svg.appendChild(gCom);
 var covered=[];
 geo.com.forEach(function(c){var p=sv('path',{d:c.d,'class':'cm-c'});p.__c=c;PATH[c.s]=p;CEN[c.s]=[c.b[0]+c.b[2]/2,c.b[1]+c.b[3]/2];
  var C=COM[c.s];
  if(C){C.geo=c;p.classList.add('cov');p.setAttribute('tabindex','0');p.setAttribute('role','button');p.setAttribute('aria-label',C.name+', '+C.n+' '+(C.n===1?T.card:T.cards)+', '+C.pct+'% '+T.ver);covered.push(p)}
  else{var t=sv('title');t.textContent=c.n+' · '+T.notcov;p.appendChild(t)}
  gCom.appendChild(p)});
 /* comuni coperti in fondo nell'ordine del DOM = ordine di tabulazione alfabetico */
 covered.sort(function(a,b){return COM[a.__c.s].name.localeCompare(COM[b.__c.s].name,LANG)}).forEach(function(p){gCom.appendChild(p)});
 svg.appendChild(sv('path',{'class':'cm-lines',d:geo.lines}));
 geo.prov.forEach(function(p){PROV[p.c]=p;svg.appendChild(sv('path',{'class':'cm-outline',d:p.d}))});
 svg.appendChild(provHL);
 selP=sv('path',{'class':'cm-sel'});svg.appendChild(selP);
 /* etichette province sul capoluogo */
 geo.prov.forEach(function(p){var cap=geo.com.filter(function(c){return c.p===p.c&&(norm(c.n)===norm(p.n)||norm(p.n).indexOf(norm(c.n))===0)})[0];var pt=cap?CEN[cap.s]:[p.b[0]+p.b[2]/2,p.b[1]+p.b[3]/2];
  var t=sv('text',{'class':'cm-plabel',x:pt[0],y:pt[1]-34});t.textContent=p.sg;p.lab=t;p.ly=pt[1];svg.appendChild(t)});
 box.insertBefore(svg,box.firstChild);
 FULL=[0,0,geo.w,geo.h];VB=fitBox(FULL,null);setVB(VB);
 W.addEventListener('resize',function(){var t=target();setVB(t)});
 paint();legend();provRail();
 /* ingresso a cascata, da nord-ovest a sud-est */
 var seq=covered.slice().sort(function(a,b){var A=CEN[a.__c.s],B=CEN[b.__c.s];return (A[0]+A[1])-(B[0]+B[1])});
 if(RM)seq.forEach(function(p){p.classList.add('in')});
 else seq.forEach(function(p,i){p.style.transitionDelay=(i*28)+'ms';setTimeout(function(){p.classList.add('in')},60);setTimeout(function(){p.style.transitionDelay=''},60+i*28+800)});
 /* interazione */
 svg.addEventListener('pointermove',function(e){var p=e.target.closest&&e.target.closest('.cm-c');if(!p){hideTip();return}showTip(p,e.clientX,e.clientY)});
 svg.addEventListener('pointerleave',hideTip);
 svg.addEventListener('click',function(e){var p=e.target.closest&&e.target.closest('.cm-c');if(!p)return;if(p.classList.contains('cov'))go(p.__c.s);else{var r=p.getBoundingClientRect();showTip(p,r.left+r.width/2,r.top+r.height/2);clearTimeout(tipT);tipT=setTimeout(hideTip,1800)}});
 svg.addEventListener('focusin',function(e){var p=e.target;if(p.classList&&p.classList.contains('cov')){var r=p.getBoundingClientRect();showTip(p,r.left+r.width/2,r.top+r.height/2)}});
 svg.addEventListener('focusout',hideTip);
 svg.addEventListener('keydown',function(e){var p=e.target;if(!p.classList||!p.classList.contains('cov'))return;if(e.key==='Enter'||e.key===' '){e.preventDefault();go(p.__c.s)}});
 status();applyHash(true);
}
var tipT;
function showTip(p,x,y){var c=p.__c,C=COM[c.s],r=box.getBoundingClientRect();
 tip.innerHTML='<b>'+esc(C?C.name:c.n)+'</b>'+(C?'<span>'+C.n+' '+(C.n===1?T.card:T.cards)+' · '+C.pct+'% '+T.ver+(S.theme&&C.th[S.theme]?' · '+esc(TLAB[S.theme])+': '+(C.th[S.theme].v===C.th[S.theme].n?T.kv:T.kn):'')+'</span>':'<span>'+esc(T.notcov)+'</span>');
 var tx=Math.max(90,Math.min(r.width-90,x-r.left)),ty=Math.max(64,y-r.top);tip.style.left=tx+'px';tip.style.top=ty+'px';tip.classList.add('on')}
function hideTip(){tip.classList.remove('on')}
/* --- colori --- */
function thState(C,t){var o=C.th[t];return !o?'tx':o.v>0&&o.v===o.n?'tv':o.v>0?'tv':'tn'}
function paint(){if(!G)return;ORDER.forEach(function(k){var p=PATH[k];if(!p)return;var C=COM[k];p.classList.remove('b0','b1','b2','b3','tv','tn','tx','dim');
  if(S.theme){p.classList.add(thState(C,S.theme))}else p.classList.add('b'+bin(C.pct));
  if(S.prov&&C.geo.p!==S.prov)p.classList.add('dim')});
 legend();listPaint()}
function legend(){var L=$('cm-leg');if(!L)return;var cols=S.theme?['#3F5240','#E2B98F','#E7E0D3']:['#EBCDB4','#D6A971','#8E9A68','#3F5240','#E7E0D3'];var labs=S.theme?T.tl:T.b;
 L.innerHTML=labs.map(function(l,i){return '<li><i style="background:'+cols[i]+'"></i>'+esc(l)+'</li>'}).join('')}
function status(){var tot=G?G.com.length:0,html;
 if(S.prov&&PROV[S.prov]){var inP=G.com.filter(function(c){return c.p===S.prov});html=fmt(T.provst,{p:esc(PROV[S.prov].n),c:inP.filter(function(c){return COM[c.s]}).length,t:inP.length})}
 else if(S.theme){var c=ORDER.filter(function(k){return thState(COM[k],S.theme)==='tv'}).length;html=fmt(T.status,{c:c,t:NC,h:esc(TLAB[S.theme])})}
 else html=fmt(T.statusAll,{c:NC,t:tot||'—'});
 if(S.theme&&S.prov){var c2=ORDER.filter(function(k){return COM[k].geo&&COM[k].geo.p===S.prov&&thState(COM[k],S.theme)==='tv'}).length;html+=' · '+fmt(T.status,{c:c2,t:ORDER.filter(function(k){return COM[k].geo&&COM[k].geo.p===S.prov}).length,h:esc(TLAB[S.theme])})}
 st.innerHTML=html}
function setTheme(t){S.theme=t;[].forEach.call(thHost.querySelectorAll('.cm-chip'),function(b){b.setAttribute('aria-pressed',b.getAttribute('data-t')===t?'true':'false')});paint();status()}
/* --- binario province --- */
function provRail(){var U=$('cm-pv');var arr=G.prov.map(function(p){var all=G.com.filter(function(c){return c.p===p.c});var cov=all.filter(function(c){return COM[c.s]});return {p:p,n:all.length,c:cov.length}}).sort(function(a,b){return b.c-a.c||a.p.n.localeCompare(b.p.n)});
 U.innerHTML=arr.map(function(o){return '<li><button type="button" data-p="'+o.p.c+'" aria-pressed="false"><span>'+esc(o.p.n)+'</span><small>'+o.c+' / '+o.n+'</small><span class="bar" aria-hidden="true"><i data-w="'+Math.round(100*o.c/o.n)+'"></i></span></button></li>'}).join('');
 U.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var c=+b.getAttribute('data-p');if(S.prov===c){location.hash=''}else location.hash='provincia-'+slug(PROV[c].n)});
 var go2=function(){[].forEach.call(U.querySelectorAll('.bar i'),function(i,n){setTimeout(function(){i.style.width=i.getAttribute('data-w')+'%'},RM?0:n*70)})};
 if('IntersectionObserver' in W){var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){go2();io.disconnect()}});io.observe(U)}else go2()}
function slug(s){return norm(s).replace(/ /g,'-')}
function provBySlug(s){for(var c in PROV)if(slug(PROV[c].n)===s)return +c;return 0}
/* --- viewBox: zoom fluido --- */
function svgRect(){return svg.getBoundingClientRect()}
function fitBox(b,avail){var r=svgRect();var Wp=r.width||800,Hp=r.height||600;var a=avail||{x:0,y:0,w:Wp,h:Hp};
 var s=Math.max(b[2]/a.w,b[3]/a.h);var cx=b[0]+b[2]/2,cy=b[1]+b[3]/2;return [cx-s*(a.x+a.w/2),cy-s*(a.y+a.h/2),s*Wp,s*Hp]}
function setVB(v){VB=v;svg.setAttribute('viewBox',v.map(function(n){return n.toFixed(1)}).join(' '));var pw=svg.getBoundingClientRect().width||800,u=v[2]/pw;if(G)G.prov.forEach(function(p){if(p.lab){p.lab.setAttribute('font-size',(12*u).toFixed(1));p.lab.setAttribute('stroke-width',(3*u).toFixed(1));p.lab.setAttribute('y',(p.ly-14*u).toFixed(1))}});box.classList.toggle('cm-zoomed',v[2]<FULL[2]*0.8&&v[3]<FULL[3]*1.6&&!!(S.sel||S.prov))}
var anim=0;
function zoomTo(b,avail){var to=fitBox(b,avail);if(RM){setVB(to);return}var from=VB.slice(),t0=null,dur=850,id=++anim;
 function f(ts){if(id!==anim)return;if(t0===null)t0=ts;var p=Math.min(1,(ts-t0)/dur),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
  /* interpolazione in scala logaritmica: lo zoom appare uniforme */
  var s0=from[2],s1=to[2],s=s0*Math.pow(s1/s0,e);var k=(s-s0)/((s1-s0)||1);if(!isFinite(k))k=e;
  setVB([from[0]+(to[0]-from[0])*k,from[1]+(to[1]-from[1])*k,s,from[3]*(s/s0)]);if(p<1)requestAnimationFrame(f);else setVB(to)}
 requestAnimationFrame(f)}
function pad(b,f,min){var w=Math.max(b[2]*f,min),h=Math.max(b[3]*f,min);return [b[0]+b[2]/2-w/2,b[1]+b[3]/2-h/2,w,h]}
function availArea(){var r=svgRect();var a={x:0,y:0,w:r.width,h:r.height};if(panel.hidden)return a;
 var pr=panel.getBoundingClientRect();var mob=W.innerWidth<=760;
 if(mob){var top=Math.max(r.top,76),bot=Math.min(r.bottom,W.innerHeight-(W.innerHeight-pr.top));a.y=top-r.top;a.h=Math.max(140,bot-top-8)}
 else{var right=Math.min(r.right,W.innerWidth-pr.width);a.w=Math.max(200,right-r.left-12)}return a}
function target(){if(!G)return VB;if(S.sel&&COM[S.sel]&&COM[S.sel].geo)return fitBox(pad(COM[S.sel].geo.b,3.6,300),availArea());if(S.prov&&PROV[S.prov])return fitBox(pad(PROV[S.prov].b,1.08,0),availArea());return fitBox(FULL,null)}
function frame(){if(!G)return;var b=S.sel&&COM[S.sel]&&COM[S.sel].geo?pad(COM[S.sel].geo.b,3.6,300):S.prov&&PROV[S.prov]?pad(PROV[S.prov].b,1.08,0):FULL;
 zoomTo(b,(S.sel||S.prov)?availArea():null);
 if(S.sel&&COM[S.sel].geo){selP.setAttribute('d',COM[S.sel].geo.d);selP.classList.add('on')}else selP.classList.remove('on');
 if(S.prov&&PROV[S.prov]){provHL.setAttribute('d',PROV[S.prov].d);provHL.classList.add('on')}else provHL.classList.remove('on');
 box.classList.toggle('cm-zoomed',!!(S.sel||S.prov));
 [].forEach.call(D.querySelectorAll('#cm-pv button'),function(b){b.setAttribute('aria-pressed',+b.getAttribute('data-p')===S.prov?'true':'false')})}
$('cm-reset').addEventListener('click',function(){location.hash=''});
$('cm-grip').addEventListener('click',function(){var f=panel.classList.toggle('cm-full');this.setAttribute('aria-expanded',f?'true':'false')});
function mapIntoView(){if(W.innerWidth>760||S.view!=='map'||!box)return;var br=box.getBoundingClientRect();if(br.top<70||br.top>W.innerHeight*.35)W.scrollTo({top:W.scrollY+br.top-76,behavior:RM?'auto':'smooth'})}
/* --- hash e cronologia --- */
function go(k){if(location.hash.slice(1)===k)applyHash();else location.hash=k}
var lastFocus=null;
function applyHash(first){var h=decodeURIComponent(location.hash.slice(1));
 if(h.indexOf('provincia-')===0){var c=provBySlug(h.slice(10));S.prov=c;closePanel(true);S.sel='';mapIntoView()}
 else if(COM[h]){S.sel=h;if(COM[h].geo&&S.prov&&COM[h].geo.p!==S.prov)S.prov=0;openPanel(h,first)}
 else{S.sel='';S.prov=0;closePanel(true)}
 paint();status();
 if(first&&(S.sel||S.prov)&&S.view==='map'&&svg){var br=box.getBoundingClientRect();if(W.innerWidth>760)W.scrollTo({top:W.scrollY+br.top-84,behavior:'auto'})}
 if(S.view==='map')setTimeout(frame,first?250:30)}
W.addEventListener('hashchange',function(){applyHash()});
/* --- pannello del comune --- */
function ring(C){var R=52,CIR=2*Math.PI*R,gap=C.n>1?3:0,acc=0;var keys=thKeys.filter(function(t){return C.th[t]});
 var segs=keys.map(function(t,i){var o=C.th[t],len=CIR*o.n/C.n;var col=o.v===o.n?'#3F5240':o.v?'#8E9A68':'#D98E68';var s='<circle class="seg" data-g="'+t+'" r="'+R+'" cx="66" cy="66" stroke="'+col+'" stroke-dasharray="'+Math.max(0.5,len-gap).toFixed(2)+' '+CIR.toFixed(2)+'" stroke-dashoffset="'+(RM?(-acc).toFixed(2):(CIR-acc).toFixed(2))+'" data-o="'+(-acc).toFixed(2)+'" style="transition-delay:'+(i*60)+'ms"><title>'+esc(TLAB[t])+': '+o.v+'/'+o.n+' '+T.ver+'</title></circle>';acc+=len;return s}).join('');
 return '<svg class="cm-ring" viewBox="0 0 132 132" role="img" aria-label="'+C.pct+'% '+esc(T.ver)+'"><g transform="rotate(-90 66 66)"><circle r="'+R+'" cx="66" cy="66" fill="none" stroke="#E7E0D3" stroke-width="15"/>'+segs+'</g><text class="ctr" x="66" y="60"><tspan class="cm-rn">0</tspan>%</text><text class="sub" x="66" y="88">'+esc(T.ver)+'</text></svg>'}
function openPanel(k,first){var C=COM[k];if(!C)return;var pr=C.geo&&PROV[C.geo.p];
 $('cm-pe').textContent=pr?T.prov+' '+pr.n:'';$('cm-pt').textContent=C.name;
 var keys=thKeys.filter(function(t){return C.th[t]});
 var h='<div class="cm-sum">'+ring(C)+'<div><p>'+fmt(esc(T.sum),{v:'<b>'+C.v+'</b>',n:C.n})+'</p><p class="cm-key"><span><i style="background:#3F5240"></i>'+esc(T.kv)+'</span><span><i style="background:#D98E68"></i>'+esc(T.kn)+'</span></p></div></div>';
 h+='<ul class="cm-tb" aria-label="'+esc(T.themes)+'">'+keys.map(function(t){var o=C.th[t],d='';for(var i=0;i<o.n;i++)d+='<i'+(i<o.v?'':' class="n"')+'></i>';return '<li><button type="button" data-j="'+t+'"><span class="dots" aria-hidden="true">'+d+'</span>'+esc(TLAB[t])+'<span style="position:absolute;left:-9999px">: '+o.v+'/'+o.n+' '+esc(T.ver)+'</span></button></li>'}).join('')+'</ul>';
 var n=0;keys.forEach(function(t){var o=C.th[t];h+='<section class="cm-grp" data-g="'+t+'"><h3 id="cm-g-'+t+'" tabindex="-1">'+esc(TLAB[t])+' <small>'+o.v+'/'+o.n+' '+esc(T.ver)+'</small></h3>';
  C.cards.forEach(function(c,ci){if(c.th!==t)return;h+='<details class="cm-card" style="--i:'+(n++)+'" data-ci="'+ci+'"'+(S.theme===t?' open':'')+'><summary></summary><div class="cm-cb"></div></details>'});h+='</section>'});
 h+='<p class="cm-pnote">'+esc(T.note)+'</p>';
 var pb=$('cm-pb');pb.innerHTML=h;pb.scrollTop=0;
 [].forEach.call(pb.querySelectorAll('.cm-card'),function(dt){var c=C.cards[+dt.getAttribute('data-ci')];var a;if(c.a){a=c.a.cloneNode(true)}else{var tmp=D.createElement('div');tmp.innerHTML=c.html||'';a=tmp.firstElementChild||D.createElement('article')}a.removeAttribute('id');
  var h3=a.querySelector('h3'),sm=dt.querySelector('summary'),cb=dt.querySelector('.cm-cb');sm.appendChild(D.createTextNode(c.t));
  var vb=a.querySelector('.g-badge.ok,.g-badge.nv');if(vb)sm.appendChild(vb.cloneNode(true));
  if(h3)h3.remove();while(a.firstChild)cb.appendChild(a.firstChild)});
 pb.querySelector('.cm-tb').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var g=$('cm-g-'+b.getAttribute('data-j'));if(g){g.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});g.focus({preventScroll:true})}});
 [].forEach.call(pb.querySelectorAll('.cm-ring .seg'),function(s){s.addEventListener('click',function(){var g=$('cm-g-'+s.getAttribute('data-g'));if(g)g.scrollIntoView({behavior:RM?'auto':'smooth'})})});
 var was=!panel.hidden;if(!was)lastFocus=D.activeElement;panel.hidden=false;
 if(!was&&W.innerWidth<=760&&S.view==='map'){var r=svg?svg.getBoundingClientRect():null;if(r&&(r.top<60||r.top>W.innerHeight*.3))W.scrollTo({top:W.scrollY+r.top-76,behavior:'auto'})}
 void panel.offsetWidth;panel.classList.add('open');
 requestAnimationFrame(function(){[].forEach.call(pb.querySelectorAll('.cm-ring .seg'),function(s){s.setAttribute('stroke-dashoffset',s.getAttribute('data-o'))});countUp(pb.querySelector('.cm-rn'),C.pct,900)});
 if(!first||!RM)$('cm-pt').focus({preventScroll:true});
 tabs.forEach(function(tb){tb.setAttribute('aria-selected',tb===C.tab?'true':'false')})}
function closePanel(silent){if(panel.hidden)return;panel.classList.remove('open');panel.classList.remove('cm-full');var gp=$('cm-grip');if(gp)gp.setAttribute('aria-expanded','false');var done=function(){if(!panel.classList.contains('open'))panel.hidden=true};if(RM)done();else setTimeout(done,520);
 var f=lastFocus;lastFocus=null;var k=S.sel;if(k&&PATH[k]&&S.view==='map')PATH[k].focus({preventScroll:true});else if(f&&f.focus&&D.body.contains(f))f.focus({preventScroll:true})}
$('cm-x').addEventListener('click',function(){location.hash=S.prov&&PROV[S.prov]?'provincia-'+slug(PROV[S.prov].n):''});
D.addEventListener('keydown',function(e){if(e.key==='Escape'&&!panel.hidden&&!(ac&&!ac.hidden)){$('cm-x').click()}});
/* --- ricerca --- */
var acI=-1,acItems=[];
function acRender(){var v=norm(q.value);if(!v){ac.hidden=true;q.setAttribute('aria-expanded','false');return}
 acItems=ORDER.filter(function(k){return norm(COM[k].name).indexOf(v)>-1||k.indexOf(v.replace(/ /g,'-'))>-1}).sort(function(a,b){var A=norm(COM[a].name).indexOf(v),B=norm(COM[b].name).indexOf(v);return A-B||COM[a].name.localeCompare(COM[b].name,LANG)}).slice(0,8);
 acI=acItems.length?0:-1;
 ac.innerHTML=acItems.length?acItems.map(function(k,i){var C=COM[k],nm=C.name,ix=norm(nm).indexOf(v);var lab=ix>-1?esc(nm.slice(0,ix))+'<mark>'+esc(nm.slice(ix,ix+v.length))+'</mark>'+esc(nm.slice(ix+v.length)):esc(nm);var pr=C.geo&&PROV[C.geo.p];
  return '<li role="option" id="cm-o'+i+'" data-k="'+k+'" aria-selected="'+(i===0)+'"><span>'+lab+'</span><small>'+(pr?esc(pr.sg)+' · ':'')+C.n+' '+esc(T.cards)+' · '+C.pct+'%</small></li>'}).join(''):'<li class="cm-acnone" role="option" aria-disabled="true">'+esc(T.nores)+'</li>';
 ac.hidden=false;q.setAttribute('aria-expanded','true');q.setAttribute('aria-activedescendant',acI>-1?'cm-o'+acI:'')}
function acMove(d){if(!acItems.length)return;acI=(acI+d+acItems.length)%acItems.length;[].forEach.call(ac.children,function(li,i){li.setAttribute('aria-selected',i===acI?'true':'false')});q.setAttribute('aria-activedescendant','cm-o'+acI);var li=ac.children[acI];if(li&&li.scrollIntoView)li.scrollIntoView({block:'nearest'})}
function acPick(k){ac.hidden=true;q.setAttribute('aria-expanded','false');q.value=COM[k].name;if(S.view==='list'){}go(k)}
q.addEventListener('input',acRender);
q.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){e.preventDefault();if(ac.hidden)acRender();else acMove(1)}else if(e.key==='ArrowUp'){e.preventDefault();acMove(-1)}else if(e.key==='Enter'){if(acI>-1&&acItems[acI]){e.preventDefault();acPick(acItems[acI])}}else if(e.key==='Escape'){if(!ac.hidden){e.stopPropagation();ac.hidden=true;q.setAttribute('aria-expanded','false')}}});
ac.addEventListener('mousedown',function(e){var li=e.target.closest('li[data-k]');if(li){e.preventDefault();acPick(li.getAttribute('data-k'))}});
D.addEventListener('click',function(e){if(!e.target.closest('#cm-sw')){ac.hidden=true;q.setAttribute('aria-expanded','false')}});
/* --- vista elenco per provincia --- */
function buildList(){var groups={};ORDER.forEach(function(k){var p=COM[k].geo?COM[k].geo.p:0;(groups[p]=groups[p]||[]).push(k)});
 var pk=Object.keys(groups).sort(function(a,b){var A=PROV[a]?PROV[a].n:'~',B=PROV[b]?PROV[b].n:'~';return A.localeCompare(B,LANG)});
 list.innerHTML=pk.map(function(p){var ks=groups[p].sort(function(a,b){return COM[a].name.localeCompare(COM[b].name,LANG)});
  return '<section class="cm-lp"><h3>'+esc(PROV[p]?PROV[p].n:T.altro)+' <small>'+ks.length+'</small></h3><div class="cm-lg">'+ks.map(function(k){var C=COM[k];return '<button type="button" class="cm-li" data-k="'+k+'"><b>'+esc(C.name)+'</b><small>'+C.n+' '+esc(T.cards)+' · '+C.pct+'% '+esc(T.ver)+'</small><span class="bar" aria-hidden="true"><i style="width:'+C.pct+'%"></i></span></button>'}).join('')+'</div></section>'}).join('');
 list.addEventListener('click',function(e){var b=e.target.closest('.cm-li');if(b)go(b.getAttribute('data-k'))});listPaint()}
function listPaint(){if(!list.firstChild)return;[].forEach.call(list.querySelectorAll('.cm-li'),function(b){var C=COM[b.getAttribute('data-k')];var off=(S.theme&&thState(C,S.theme)!=='tv')||(S.prov&&C.geo&&C.geo.p!==S.prov);b.classList.toggle('dim',!!off)})}
function setView(v){S.view=v;$('cm-vm').setAttribute('aria-pressed',v==='map'?'true':'false');$('cm-vl').setAttribute('aria-pressed',v==='list'?'true':'false');stage.hidden=v!=='map';list.hidden=v!=='list';if(v==='list'&&!list.firstChild)buildList();if(v==='map'&&G)frame()}
$('cm-vm').addEventListener('click',function(){setView('map')});$('cm-vl').addEventListener('click',function(){setView('list')});
/* contatori */
countUp(pctB,PCT,1400);
}
}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',boot);else boot();
})();
