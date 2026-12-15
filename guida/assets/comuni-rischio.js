/* Nostos · Scheda di rischio del comune — guida/assets/comuni-rischio.js
   Aggiunge al pannello della mappa dei comuni (e all'elenco) gli indicatori ISPRA IdroGEO su frane e alluvioni
   e i link ufficiali per fibra (Banda Ultra Larga) e quotazioni OMI (Agenzia delle Entrate). Nessun dato dell'utente salvato o inviato. */
(function(){"use strict";
var D=document,W=window,S=D.currentScript;
var EN=(D.documentElement.getAttribute('lang')||'it').slice(0,2)==='en';
var T=EN?{eb:"Risk sheet of the municipality",fr:"Landslides: residents in high or very high hazard areas (P3+P4)",al:"Floods: residents in medium hazard areas (P2)",
 note:"Municipal indicators from ISPRA (IdroGEO), read on 15/12/2026: they do not describe a single address. On IdroGEO you can search the exact address.",
 idro:"IdroGEO (ISPRA): landslide and flood hazard in {c}",bul:"Banda Ultra Larga: official broadband map for {c}",omi:"OMI property values (Agenzia delle Entrate): search «{p}, {c}»",
 bulx:"for a house number, use the address search on the same site",disc:"Public data, general information: for a purchase, have the specific property checked by a licensed professional (surveyor, geologist)."}
:{eb:"Scheda di rischio del comune",fr:"Frane: residenti in aree a pericolosità elevata o molto elevata (P3+P4)",al:"Alluvioni: residenti in aree a pericolosità media (P2)",
 note:"Indicatori comunali ISPRA (IdroGEO), letti il 15/12/2026: non descrivono il singolo indirizzo. Su IdroGEO può cercare l'indirizzo esatto.",
 idro:"IdroGEO (ISPRA): pericolosità da frane e alluvioni a {c}",bul:"Banda Ultra Larga: mappa ufficiale della copertura a {c}",omi:"Quotazioni OMI (Agenzia delle Entrate): cerchi «{p}, {c}»",
 bulx:"per il numero civico, usi la ricerca per indirizzo sullo stesso sito",disc:"Dati pubblici, informazione orientativa: per un acquisto faccia verificare l'immobile da un professionista abilitato (geometra, geologo)."};
var base=S&&S.src?S.src.replace(/[^\/]*$/,''):'assets/';
var R=null;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function f(s,c){return s.replace('{c}',c.n).replace('{p}',c.prov||'')}
function pct(v){return (Math.round(v*10)/10).toLocaleString(EN?'en':'it',{minimumFractionDigits:1,maximumFractionDigits:1})+'%'}
function bar(lab,v,cls){return '<div class="cr-row '+cls+'"><span class="cr-lab">'+esc(lab)+'</span><span class="cr-track" aria-hidden="true"><i style="--w:'+Math.min(100,Math.max(0,v))+'%"></i></span><b>'+pct(v)+'</b></div>'}
function html(k){var c=R&&R[k];if(!c)return '';var code=parseInt(c.istat,10);
 return '<div class="cr-box" data-cr="'+esc(k)+'"><p class="cr-eb">⚠ '+esc(T.eb)+'</p>'+bar(T.fr,c.fr,'fr')+bar(T.al,c.al,'al')+'<p class="cr-note">'+esc(T.note)+'</p><ul class="cr-links">'+
  '<li><a href="https://idrogeo.isprambiente.it/app/pir/c/'+code+'" target="_blank" rel="noopener">'+esc(f(T.idro,c))+' ↗</a></li>'+
  '<li><a href="https://bandaultralarga.italia.it/mappa/?entity='+code+'" target="_blank" rel="noopener">'+esc(f(T.bul,c))+' ↗</a> <small>('+esc(T.bulx)+': <a href="https://bandaultralarga.italia.it/address-search/" target="_blank" rel="noopener">bandaultralarga.italia.it ↗</a>)</small></li>'+
  '<li><a href="https://www.agenziaentrate.gov.it/portale/schede/fabbricatiterreni/omi/banche-dati/quotazioni-immobiliari" target="_blank" rel="noopener">'+esc(f(T.omi,c))+' ↗</a></li></ul><p class="cr-disc">'+esc(T.disc)+'</p></div>'}
function grow(el){requestAnimationFrame(function(){requestAnimationFrame(function(){el.classList.add('in')})})}
function intoPanel(){var pb=D.getElementById('cm-pb');if(!pb||pb.querySelector('.cr-box'))return;var k=decodeURIComponent(location.hash.slice(1));if(!R||!R[k])return;
 var sum=pb.querySelector('.cm-sum');var w=D.createElement('div');w.innerHTML=html(k);var box=w.firstChild;if(sum&&sum.nextSibling)pb.insertBefore(box,sum.nextSibling);else pb.insertBefore(box,pb.firstChild);grow(box)}
function intoList(){Object.keys(R).forEach(function(k){var p=D.getElementById('p-'+k);if(!p||p.querySelector('.cr-box'))return;var w=D.createElement('div');w.innerHTML=html(k);p.insertBefore(w.firstChild,p.firstChild);grow(p.firstChild)})}
function css(){var s=D.createElement('style');s.textContent='.cr-box{background:#FBF7F0;border:1px solid var(--line,#DCD0BC);border-left:4px solid var(--terra,#B5573A);border-radius:12px;padding:14px 16px;margin:12px 0 16px;grid-column:1/-1}'+
 '.cr-eb{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--cotto,#8F4029);margin:0 0 10px;font-weight:600}'+
 '.cr-row{display:grid;grid-template-columns:1fr 90px 52px;gap:10px;align-items:center;margin:6px 0;font-size:14px}'+
 '.cr-track{height:9px;background:#EDE3D2;border-radius:6px;overflow:hidden}.cr-track i{display:block;height:100%;width:0;border-radius:6px;transition:width 1.1s cubic-bezier(.22,.61,.36,1)}'+
 '.cr-box.in .cr-track i{width:var(--w)}.cr-row.fr i{background:#B5573A}.cr-row.al i{background:#3D6E8F}.cr-row b{text-align:right;font-variant-numeric:tabular-nums}'+
 '.cr-note,.cr-disc{font-size:13px;color:var(--mute,#4F5A4F);margin:8px 0 6px}.cr-links{margin:6px 0 0;padding-left:18px;font-size:14px}.cr-links li{margin:4px 0}'+
 '@media (max-width:520px){.cr-row{grid-template-columns:1fr 60px 48px}}@media (prefers-reduced-motion:reduce){.cr-track i{transition:none}}';D.head.appendChild(s)}
function boot(){if(!('fetch' in W))return;fetch(new URL('../data/comuni-rischio.json',base).href,{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){R=j.comuni||{};css();intoList();intoPanel();
 var pb=D.getElementById('cm-pb');if(pb&&'MutationObserver' in W)new MutationObserver(intoPanel).observe(pb,{childList:true});
 else{var tries=0,iv=setInterval(function(){var p=D.getElementById('cm-pb');if(p){clearInterval(iv);intoPanel();new MutationObserver(intoPanel).observe(p,{childList:true})}else if(++tries>40)clearInterval(iv)},250)}
 W.addEventListener('hashchange',function(){setTimeout(intoPanel,60)})}).catch(function(){})}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',boot);else boot();
})();
