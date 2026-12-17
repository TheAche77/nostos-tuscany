
(function(){
var esc=function(s){return ST.esc(s)},h=function(a,b,c){return ST.h(a,b,c)};
var T={
 it:{prof:'Il Suo profilo',naz:'Cittadinanza',ue:'UE (Germania, Paesi Bassi…)',extra:'Non UE (Regno Unito…)',lav:'Di cosa vivrà?',remoto:'Lavoro da remoto',pens:'Pensione estera',auton:'Lavoro autonomo in Italia',altro:'Altro',fam:'Con chi arriva?',figli:'Con figli',partnerit:'Con un partner italiano',animali:'Con animali',auto:'Porto la mia auto',casa:'Casa',affitto:'Affitto',acquisto:'Acquisto',ita:'Il Suo italiano',base:'Poco o niente',buono:'Me la cavo',res:'schede utili per Lei',fase1:'Prima di partire',fase2:'Primi 90 giorni',fase3:'Primo anno e oltre',
  bud_extra:'Non cittadino UE',bud_ue:'Cittadino UE',bud_ssn:'Non ho diritto all\u2019iscrizione obbligatoria al SSN né al modulo S1',bud_nconti:'Conti correnti all\u2019estero con giacenza media sopra 5.000 €',bud_inv:'Valore degli investimenti all\u2019estero (€)',bud_imm:'Valore degli immobili all\u2019estero (€)',bud_tot:'Spese pubbliche stimate del primo anno',bud_una:'una tantum',bud_ann:'annuale',bud_note:'Calcolo indicativo per un anno intero di possesso; non include affitto, trasloco, traduzioni e onorari. Le imposte su beni esteri si calcolano in proporzione a quota e mesi: il conto vero lo fa un commercialista.',bud_min:'minimo',
  q_sel:'Scelga il comune',q_print:'Stampa il quaderno',q_n:'schede',q_ver:'verificate',q_load:'Carico le schede dei comuni…',c_sel:'Scelga fino a 3 comuni da confrontare',c_common:'Temi presenti in tutti i comuni scelti',c_only:'solo qui'},
 en:{prof:'Your profile',naz:'Citizenship',ue:'EU (Germany, Netherlands…)',extra:'Non-EU (United Kingdom…)',lav:'How will you earn a living?',remoto:'Remote work',pens:'Foreign pension',auton:'Self-employed in Italy',altro:'Other',fam:'Who is coming with you?',figli:'With children',partnerit:'With an Italian partner',animali:'With pets',auto:'Bringing my car',casa:'Home',affitto:'Renting',acquisto:'Buying',ita:'Your Italian',base:'Little or none',buono:'I get by',res:'cards useful for you',fase1:'Before you leave',fase2:'First 90 days',fase3:'First year and beyond',
  bud_extra:'Non-EU citizen',bud_ue:'EU citizen',bud_ssn:'I am not entitled to compulsory SSN registration or an S1 form',bud_nconti:'Foreign current accounts with average balance above €5,000',bud_inv:'Value of investments abroad (€)',bud_imm:'Value of property abroad (€)',bud_tot:'Estimated public costs in the first year',bud_una:'one-off',bud_ann:'yearly',bud_note:'Indicative calculation for a full year of ownership; excludes rent, removal, translations and fees. Taxes on foreign assets are proportional to share and months: an accountant does the real calculation.',bud_min:'minimum',
  q_sel:'Choose the municipality',q_print:'Print the notebook',q_n:'cards',q_ver:'verified',q_load:'Loading municipality cards…',c_sel:'Choose up to 3 municipalities to compare',c_common:'Topics present in all selected municipalities',c_only:'only here'}};
['de','fr','nl'].forEach(function(l){T[l]=T.en});
function t(l){return T[l]||T.it}
function eur(n){return n.toLocaleString('it-IT',{style:'currency',currency:'EUR',maximumFractionDigits:2})}
function opt(name,vals,lab,multi,def){return '<div><b>'+lab+'</b><div class="st-opt">'+vals.map(function(v){return '<label><input type="'+(multi?'checkbox':'radio')+'" name="'+name+'" value="'+v[0]+'"'+(def===v[0]?' checked':'')+'><span>'+esc(v[1])+'</span></label>'}).join('')+'</div></div>'}
window.ST_quiz=function(m,P,u,lang){var L=t(lang);var S=ST.D.schede;
 var f=h('form','st-form st-res');f.innerHTML=opt('naz',[['extra',L.extra],['ue',L.ue]],L.naz,0,'extra')+opt('lav',[['remoto',L.remoto],['pens',L.pens],['auton',L.auton],['altro',L.altro]],L.lav,0,'remoto')+opt('fam',[['figli',L.figli],['partnerit',L.partnerit],['animali',L.animali],['auto',L.auto]],L.fam,1)+opt('casa',[['affitto',L.affitto],['acquisto',L.acquisto]],L.casa,0,'affitto')+opt('ita',[['base',L.base],['buono',L.buono]],L.ita,0,'base');
 var out=h('div','st-res');out.style.marginTop='16px';m.appendChild(f);m.appendChild(out);
 function go(){var fd=new FormData(f);var tags=['tutti',fd.get('naz'),fd.get('lav'),fd.get('casa'),fd.get('ita')].concat(fd.getAll('fam'));
  var R=ST.D.rules.filter(function(r){return r[1].every(function(x){return tags.indexOf(x)>=0})});var seen={};R=R.filter(function(r){if(seen[r[0]])return false;seen[r[0]]=1;return S[r[0]]});
  var html='<div style="display:flex;align-items:baseline;gap:12px"><span class="st-count">'+R.length+'</span><b>'+L.res+'</b></div>';
  [1,2,3].forEach(function(ph){var rs=R.filter(function(r){return r[2]===ph});if(!rs.length)return;html+='<h3 style="margin:18px 0 8px;color:var(--terra)">'+L['fase'+ph]+'</h3><div class="st-links">'+rs.map(function(r){var s=S[r[0]];var tt=(s.t[lang]||s.t.it);var href=s.href.replace('{l}',(lang!=='it'&&s.l.indexOf(lang)>=0)?lang+'/':'');return '<a href="'+href+'">'+esc(tt)+' →</a>'}).join('')+'</div>'});
  out.innerHTML=html;}
 f.onchange=go;go();};
window.ST_budget=function(m,P,u,lang){var L=t(lang);var V=P.voci;
 var f=h('form','st-form st-res');f.innerHTML=opt('naz',[['extra',L.bud_extra],['ue',L.bud_ue]],'',0,'extra')+'<label class="st-opt"><label><input type="checkbox" name="ssn"><span>'+L.bud_ssn+'</span></label></label>'+
 '<div class="st-grid3"><label>'+L.bud_nconti+'<br><input class="st-in" type="number" min="0" step="1" name="nconti" value="1"></label><label>'+L.bud_inv+'<br><input class="st-in" type="number" min="0" step="1000" name="investimenti" value="50000"></label><label>'+L.bud_imm+'<br><input class="st-in" type="number" min="0" step="10000" name="immobili" value="0"></label></div>';
 var out=h('div','st-res');out.style.marginTop='16px';m.appendChild(f);m.appendChild(out);
 function go(){var fd=new FormData(f);var naz=fd.get('naz');var rows=[];var tot=0,totMax=0;
  V.forEach(function(v,i){if(v.chi.indexOf(naz)<0)return;if(v.opt==='ssn'&&!fd.get('ssn'))return;var a=0,b=0;
   if(v.rate){var base=+fd.get(v.input)||0;a=b=base*v.rate;if(v.soglia&&a<=v.soglia)a=b=0}else if(v.per){a=b=v.eur*(+fd.get(v.input)||0)}else{a=v.eur;b=v.eurMax||v.eur}
   if(!a&&!b)return;tot+=a;totMax+=b;rows.push([v,a,b,i])});
  var mx=Math.max.apply(null,rows.map(function(r){return r[2]}).concat([1]));
  var html='<div style="display:flex;align-items:baseline;gap:14px;flex-wrap:wrap"><span class="st-count">'+eur(tot)+(totMax>tot?' – '+eur(totMax):'')+'</span><b>'+L.bud_tot+'</b></div>';
  rows.forEach(function(r){var v=r[0];html+='<div class="st-row"><div><div>'+esc(v.voce)+'</div><div class="st-bar"><i data-w="'+(100*r[2]/mx)+'"></i></div><div class="st-meta"><a class="st-src" href="#fonte-'+v.f+'">['+v.f+']</a>'+(v.v?'<span class="st-ok">✓ '+u.ok+'</span>':'<span class="st-nv">'+u.nv+'</span>')+'<span class="st-tag">'+(v.quando==='annuale'?L.bud_ann:L.bud_una)+'</span>'+(v.opt==='ssn'?'<span class="st-tag">'+L.bud_min+'</span>':'')+'</div></div><b>'+eur(r[1])+(r[2]>r[1]?' – '+eur(r[2]):'')+'</b></div>'});
  html+='<p class="st-note">'+L.bud_note+'</p>';out.innerHTML=html;requestAnimationFrame(function(){out.querySelectorAll('.st-bar i').forEach(function(x){x.style.width=x.dataset.w+'%'})})}
 f.oninput=go;go();};
function nice(s){return s.split('-').map(function(w,i){return (i&&/^(in|di|del|della|a|al|e|sul|val)$/.test(w))?w:w.charAt(0).toUpperCase()+w.slice(1)}).join(' ')}
var CJ=null;function loadC(cb){if(CJ)return cb(CJ);fetch('../guida/data/comuni.json').then(function(r){return r.json()}).then(function(j){CJ=j;cb(j)})}
function txt(o,lang){return o?(o[lang]||o.it||''):''}
window.ST_quaderno=function(m,P,u,lang){var L=t(lang);var box=h('div','st-res',L.q_load);m.appendChild(box);
 loadC(function(C){var keys=Object.keys(C);var sel=qsel(keys,L.q_sel);var pr=h('button','st-chip st-noprint',L.q_print);pr.onclick=function(){window.print()};
  var top=h('div','st-noprint');top.style.cssText='display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:16px';top.appendChild(sel);top.appendChild(pr);
  var out=h('div');box.innerHTML='';box.appendChild(top);box.appendChild(out);
  function draw(){var k=sel.value;var L2=C[k]||[];var nv=L2.filter(function(s){return s.verificato}).length;localStorage.setItem('nostos-comune',k);
   var st=JSON.parse(localStorage.getItem('nostos-q-'+k)||'{}');
   out.innerHTML='<h2 style="font-family:Cormorant Garamond,serif;font-size:36px;margin:0;color:var(--cipresso)">'+esc(nice(k))+'</h2><p>'+L2.length+' '+L.q_n+' · '+nv+' '+L.q_ver+'</p><div class="st-bar"><i style="width:'+(100*nv/Math.max(1,L2.length))+'%"></i></div>';
   var g=h('div','st-chks');g.style.marginTop='14px';L2.forEach(function(s,i){var id=s.micro_bisogno_id||i;var fl=(s.fonti||[]).map(function(f){return '<a class="st-src" target="_blank" rel="noopener" href="'+esc(f.url)+'">'+esc(f.titolo||'fonte')+'</a>'}).join(' ');
    var l=h('label','st-chk'+(st[id]?' done':''),'<input type="checkbox"'+(st[id]?' checked':'')+'><div><h3>'+esc(txt(s.titolo,lang))+'</h3><p>'+esc(txt(s.testo,lang))+'</p><div class="st-meta">'+(s.verificato?'<span class="st-ok">✓ '+u.ok+(s.data_verifica?' '+esc(s.data_verifica):'')+'</span>':'<span class="st-nv">'+u.nv+'</span>')+fl+'</div></div>');
    l.querySelector('input').onchange=function(e){st[id]=e.target.checked;l.classList.toggle('done',st[id]);localStorage.setItem('nostos-q-'+k,JSON.stringify(st))};g.appendChild(l)});out.appendChild(g)}
  var saved=localStorage.getItem('nostos-comune');if(saved&&C[saved])sel.value=saved;else if(C.firenze)sel.value='firenze';sel.onchange=draw;draw()})};
function qsel(keys,lab,v){var s=document.createElement('select');s.className='st-sel';s.setAttribute('aria-label',lab);s.innerHTML=(v===''?'<option value="">—</option>':'')+keys.slice().sort().map(function(k){return '<option value="'+k+'">'+esc(nice(k))+'</option>'}).join('');return s}
window.ST_confronta=function(m,P,u,lang){var L=t(lang);var box=h('div','st-res',L.q_load);m.appendChild(box);
 loadC(function(C){var keys=Object.keys(C);box.innerHTML='<b>'+L.c_sel+'</b>';var row=h('div','st-noprint');row.style.cssText='display:flex;gap:10px;flex-wrap:wrap;margin:10px 0 16px';
  var sels=[qsel(keys,'1'),qsel(keys,'2'),qsel(keys,'3','')];sels[0].value=keys[0];sels[1].value=keys[1]||keys[0];sels.forEach(function(s){row.appendChild(s);s.onchange=draw});box.appendChild(row);var out=h('div');box.appendChild(out);
  function draw(){var ks=sels.map(function(s){return s.value}).filter(Boolean);var sets=ks.map(function(k){return (C[k]||[]).map(function(s){return s.micro_bisogno_id})});
   var common=sets.length?sets[0].filter(function(id){return sets.every(function(S){return S.indexOf(id)>=0})}):[];
   var html='<p><b>'+L.c_common+':</b> '+common.length+'</p><div class="st-grid3">';
   ks.forEach(function(k){var L2=C[k]||[];var nv=L2.filter(function(s){return s.verificato}).length;
    html+='<div class="st-col"><h3>'+esc(nice(k))+'</h3><div>'+L2.length+' '+L.q_n+' · '+nv+' '+L.q_ver+'</div><div class="st-bar"><i style="width:'+(100*nv/Math.max(1,L2.length))+'%"></i></div>'+
    L2.map(function(s){var only=common.indexOf(s.micro_bisogno_id)<0&&ks.length>1;return '<details><summary>'+esc(txt(s.titolo,lang))+(only?' <span class="st-tag">'+L.c_only+'</span>':'')+'</summary><p>'+esc(txt(s.testo,lang))+'</p><div class="st-meta">'+(s.verificato?'<span class="st-ok">✓ '+u.ok+'</span>':'<span class="st-nv">'+u.nv+'</span>')+(s.fonti||[]).map(function(f){return '<a class="st-src" target="_blank" rel="noopener" href="'+esc(f.url)+'">'+esc(f.titolo||'fonte')+'</a>'}).join(' ')+'</div></details>'}).join('')+'</div>'});
   out.innerHTML=html+'</div>'}
  draw()})};
})();

window.ST_hub=function(m,P,u,lang){var D=ST.D,esc=ST.esc,h=ST.h;var C={pre:'#B5573A',arr:'#8F4029',casa:'#6b7d4f',buro:'#4F5A4F',sal:'#3c7a8a',fam:'#C9A66B',lav:'#5a6b8a',ling:'#8a5a7a',com:'#a0763c',ben:'#5f8a6b',sic:'#c0392b',soldi:'#2F3B2F',usc:'#6d6d6d',dig:'#3d4d7a',dati:'#7a6a3d'};
 var bar=h('div','st-noprint');bar.style.cssText='display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-bottom:14px';
 var q=h('input','st-search');q.type='search';var PH={it:'Cerchi uno strumento: casa, medico, scuola…',en:'Search a tool: house, doctor, school…',de:'Werkzeug suchen: Haus, Arzt, Schule…',fr:'Chercher un outil : maison, médecin, école…',nl:'Zoek een hulpmiddel: huis, arts, school…'};q.placeholder=PH[lang]||PH.it;q.setAttribute('aria-label',q.placeholder);bar.appendChild(q);var cnt=h('b');bar.appendChild(cnt);m.appendChild(bar);
 var fams=[];D.tiles.forEach(function(t){if(fams.indexOf(t.fam)<0)fams.push(t.fam)});
 var chips=h('div','st-filters');chips.style.marginBottom='18px';var cur=null;var all=h('button','st-chip',u.tutti);all.setAttribute('aria-pressed','true');chips.appendChild(all);var bs=[all];
 fams.forEach(function(f){var b=h('button','st-chip',esc(D.fam[f]||f));b.setAttribute('aria-pressed','false');b.onclick=function(){cur=f;bs.forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');draw()};bs.push(b);chips.appendChild(b)});
 all.onclick=function(){cur=null;bs.forEach(function(x){x.setAttribute('aria-pressed','false')});all.setAttribute('aria-pressed','true');draw()};m.appendChild(chips);
 var g=h('div','st-hub');m.appendChild(g);
 function draw(){var s=q.value.toLowerCase();g.innerHTML='';var n=0;D.tiles.forEach(function(t,i){var tt=t.t[lang]||t.t.it,ss=t.s[lang]||t.s.it;if(cur&&t.fam!==cur)return;if(s&&(tt+' '+ss).toLowerCase().indexOf(s)<0)return;n++;
  var a=h('a','st-tile','<span class="kind">'+esc(t.k)+'</span><span class="ic" style="background:'+(C[t.fam]||'#2F3B2F')+'">'+esc((D.fam[t.fam]||'?').slice(0,2))+'</span><h3>'+esc(tt)+'</h3><p>'+esc(ss)+'</p>');a.href=t.slug+'.html';a.style.animation='stin .45s '+(n*35)+'ms both';g.appendChild(a)});cnt.textContent=n+' / '+D.tiles.length}
 q.oninput=draw;draw();
 var more=h('div','st-links');more.style.marginTop='26px';more.innerHTML='<a href="../guida/index.html">Il Libro di casa →</a><a href="../guida/comuni.html">Mappa dei comuni →</a>';m.appendChild(more);};

