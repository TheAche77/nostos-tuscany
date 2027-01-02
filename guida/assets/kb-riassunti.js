/* kb-mossa8: riassunto breve con fonte in cima alle schede dinamiche (scheda.html?id=...). Bozza. */
(function(){
 var D=document, box=D.getElementById('g-scheda'); if(!box) return;
 var EN=(D.documentElement.getAttribute('lang')||'it').slice(0,2)==='en', lang=EN?'en':'it';
 var id=new URLSearchParams(location.search).get('id')||''; if(!id) return;
 var src=(D.currentScript&&D.currentScript.src)||location.href;
 var dataUrl=new URL('../data/riassunti-ai.json', src).href;
 var L={it:{label:'In breve',fonte:'Fonte ufficiale',cons:'consultata il',rev:'scheda rivista il',pro:'Informazione orientativa: per il Suo caso si rivolga a un professionista abilitato.'},
        en:{label:'In short',fonte:'Official source',cons:'checked on',rev:'page reviewed on',pro:'General information only: for your own case, please consult a licensed professional.'}}[lang];
 var MESI={it:['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'],en:['January','February','March','April','May','June','July','August','September','October','November','December']}[lang];
 function fd(iso){if(!iso)return '';var p=iso.split('-');return (+p[2])+' '+MESI[+p[1]-1]+' '+p[0]}
 function tm(iso){var t=D.createElement('time');t.setAttribute('datetime',iso);t.textContent=fd(iso);return t}
 function apply(data){
  var rec=data.schede&&data.schede[id]; if(!rec||rec.tipo_pagina!=='dinamica') return;
  var sum=box.querySelector('p.g-sum'); if(!sum||box.querySelector('[data-kb-mossa8]')) return;
  var lead=(sum.textContent||'').trim(), r=(rec.riassunto[lang]||'').trim();
  var full=rec.testo_origine_completo&&rec.testo_origine_completo[lang];
  if(!r||(full?lead!==full:lead.indexOf(r)!==0)) return; /* scheda cambiata: non inserire un riassunto vecchio */
  var a=D.createElement('aside'); a.className='kb-ai'; a.setAttribute('data-kb-mossa8','riassunto'); a.setAttribute('aria-label',L.label);
  a.setAttribute('style','margin:12px 0 0;max-width:760px;padding:10px 14px;border-left:3px solid var(--oro,#B08D57);background:#FBF7F0;border-radius:0 10px 10px 0;font-size:15px;line-height:1.5');
  if(lead!==r){var p=D.createElement('p');p.className='kb-ai-riassunto';p.style.margin='0 0 6px';var b=D.createElement('b');b.textContent=L.label+': ';p.appendChild(b);p.appendChild(D.createTextNode(r));a.appendChild(p)}
  var f=D.createElement('p'); f.className='kb-ai-fonte'; f.style.margin='0';
  f.appendChild(D.createTextNode(L.fonte+': '));
  var link=D.createElement('a'); link.href=rec.fonte.url; link.target='_blank'; link.rel='noopener'; link.textContent=rec.fonte.titolo||rec.fonte.url; f.appendChild(link);
  if(rec.fonte.data_consultazione){f.appendChild(D.createTextNode(' · '+L.cons+' '));f.appendChild(tm(rec.fonte.data_consultazione))}
  if(rec.data_revisione){f.appendChild(D.createTextNode(' · '+L.rev+' '));f.appendChild(tm(rec.data_revisione))}
  a.appendChild(f);
  if(rec.professionista){var q=D.createElement('p');q.className='kb-ai-pro';q.style.margin='6px 0 0';q.style.opacity='.85';q.textContent=L.pro;a.appendChild(q)}
  if(lead!==r) sum.parentNode.insertBefore(a, sum); else sum.parentNode.insertBefore(a, sum.nextSibling);
  if(!D.querySelector('script[data-kb-mossa8="ld"]')){
   var h1=box.querySelector('h1');
   var ld={'@context':'https://schema.org','@type':'Article','headline':h1?h1.textContent.trim():undefined,'abstract':r,'description':lead,'inLanguage':lang,'dateModified':rec.data_revisione||undefined,'publisher':{'@type':'Organization','name':'Nostos Tuscany'},'citation':[rec.fonte.url].concat(rec.altre_fonti_ufficiali||[])};
   var s=D.createElement('script'); s.type='application/ld+json'; s.setAttribute('data-kb-mossa8','ld'); s.textContent=JSON.stringify(ld).replace(/<\//g,'<\\/'); D.head.appendChild(s);
  }
 }
 var pending=false;
 function go(data){ if(pending) return; pending=true; setTimeout(function(){pending=false; apply(data)},0) }
 var full=function(){return fetch(dataUrl).then(function(r){return r.ok?r.json():null})};
 (window.nostosCard&&window.nostosCardId===id?window.nostosCard.then(function(b){return b?b.riassunti:full()}):full()).then(function(data){ if(!data) return; go(data); new MutationObserver(function(){go(data)}).observe(box,{childList:true,subtree:true}); }).catch(function(){});
})();
