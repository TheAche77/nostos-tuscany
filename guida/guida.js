/* Nostos · Guida gratuita — script unico (hub, scheda, glossario). Nessuna richiesta esterna. */
/* parti dinamiche (guida/assets/guida-dinamica.*): caricate solo su hub e schede; sorgente in nostos-hq/docs/03_SITO/sito-dinamico */
(function(){var d=document;if(!d.getElementById("g-results")&&!d.getElementById("g-static")&&!d.getElementById("g-scheda"))return;var s=d.currentScript,b=s&&s.src?s.src:location.href;var c=d.createElement("link");c.rel="stylesheet";c.href=new URL("assets/guida-dinamica.css",b).href;d.head.appendChild(c);var j=d.createElement("script");j.src=new URL("assets/guida-dinamica.js",b).href;j.async=true;d.head.appendChild(j)})();
(function(){"use strict";
var D=document,H=D.documentElement;
var CFG={};try{CFG=JSON.parse(D.getElementById("g-cfg").textContent)}catch(e){}
var UI=CFG.ui||{},LANG=CFG.lang||"it",CL=(LANG==="it"||LANG==="en")?LANG:"en",ROOT=CFG.root||"";
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function tx(o){if(o==null)return"";if(typeof o==="string")return o;return o[LANG]||o[CL]||o.it||o.en||""}
function norm(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’']/g," ")}
function u(k){return UI[k]||k}
/* menu */
var mt=D.querySelector(".menu-t"),nav=D.querySelector(".nav");
if(mt&&nav){mt.addEventListener("click",function(){var o=nav.classList.toggle("open");mt.setAttribute("aria-expanded",o?"true":"false")});nav.addEventListener("click",function(e){if(e.target.closest("a")){nav.classList.remove("open");mt.setAttribute("aria-expanded","false")}})}
/* count-up */
function countUp(el){var to=+el.getAttribute("data-count")||0;if(matchMedia("(prefers-reduced-motion: reduce)").matches||!to){el.textContent=to.toLocaleString(LANG);return}var t0=null,d=1100;function f(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/d),e=1-Math.pow(1-p,3);el.textContent=Math.round(to*e).toLocaleString(LANG);if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
function initCounts(root){var els=(root||D).querySelectorAll("[data-count]");if(!("IntersectionObserver" in window)){els.forEach(countUp);return}var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){countUp(e.target);io.unobserve(e.target)}})},{threshold:.3});els.forEach(function(el){io.observe(el)})}
initCounts();
/* data */
function isPublic(x){if(!x||!x.id||!x.titolo)return false;if(x.livello&&x.livello!=="pubblico")return false;if(x.stato==="ritirata")return false;if((x.stato==="da_riverificare"||x.stato==="scaduta")&&x.riverifica_entro){var d=new Date(x.riverifica_entro+"T00:00:00");if(!isNaN(d)&&(Date.now()-d)/864e5>30)return false}return true}
function getJSON(p){return fetch(p,{cache:"no-cache"}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
var TRAD=new Set(CFG.trad||[]);
function withTrad(a){if(!TRAD.size)return a;return getJSON(ROOT+"data/traduzioni.json").then(function(t){var m=(t&&t.items)||{};a.forEach(function(x){var e=m[x.id],l=e&&e[LANG];if(!l||!TRAD.has(x.id))return;function ov(k,v){if(!v)return;var o=x[k];o=(o&&typeof o==="object")?o:(o?{it:o}:{});o[LANG]=v;x[k]=o}ov("titolo",l.titolo);ov("sintesi",l.sintesi);ov("perche_non_lo_sai",l.perche)});return a}).catch(function(){return a})}
function loadItems(){return getJSON(ROOT+"data/micro-bisogni.json").then(function(d){var a=Array.isArray(d)?d:(d.items||d.micro_bisogni||[]);return withTrad(a.filter(isPublic))})}
var STATIC=new Set(CFG.statici||[]);
function href(id){var sub=CL==="it"?"":"en/";if(STATIC.has(id)&&TRAD.has(id))return ROOT+LANG+"/"+encodeURIComponent(id)+".html";if(STATIC.has(id))return ROOT+sub+encodeURIComponent(id)+".html";return ROOT+sub+"scheda.html?id="+encodeURIComponent(id)}
function score(x){return (x.priorita||0)*100+(x.dolore||0)*10+(x.frequenza||0)}
function phaseName(f){return (CFG.fasi||{})[f]||("#"+f)}
function profName(p){return (CFG.profili||{})[p]||p}
function dots(n){var s='<span class="g-dots" aria-label="'+esc(u("priorita"))+' '+(n||0)+'/5">';for(var i=1;i<=5;i++)s+='<i class="'+(i<=(n||0)?"on":"")+'"></i>';return s+"</span>"}
function verBadge(x){return x.verificato?'<span class="g-badge ok">✓ '+esc(u("verificato"))+'</span>':'<span class="g-badge nv">'+esc(u("nonverificato"))+'</span>'}
var JL={it:["Dal Journal di Nostos","Leggi l’articolo"],en:["From the Nostos Journal","Read the article"],de:["Aus dem Nostos Journal (auf Englisch)","Artikel auf Englisch lesen"],fr:["Dans le Journal Nostos (en anglais)","Lire l’article en anglais"],nl:["Uit het Nostos Journal (in het Engels)","Lees het artikel in het Engels"]};
function jrefs(x){var k=LANG==="it"?"it":"en";return(x.journal_ref||[]).filter(function(r){return r["url_"+k]}).map(function(r){return[ROOT+"../"+r["url_"+k],r["titolo_"+k]]})}
function jlab(i){return(JL[LANG]||JL.en)[i]}
function t2027(x){var t=(x.transizione_2027||{})[LANG];var l={it:"Dal 2027: il riferimento normativo cambia",en:"From 2027: the legal reference changes",de:"Ab 2027: neue Rechtsgrundlage",fr:"À partir de 2027 : la référence légale change",nl:"Vanaf 2027: nieuwe wettelijke verwijzing"}[LANG];return t?'<aside class="g-2027"><b>'+esc(l)+"</b><p>"+esc(t)+"</p></aside>":""}
function journalBlock(x){var r=jrefs(x);return r.length?'<section class="g-journal"><h2 class="g-h2">'+esc(jlab(0))+'</h2><ul>'+r.map(function(a){return'<li><a href="'+esc(a[0])+'"><span>'+esc(a[1])+'</span><b>'+esc(jlab(1))+' →</b></a></li>'}).join("")+"</ul></section>":""}
function card(x){var h=cardBase(x),r=jrefs(x);return r.length?'<div class="g-card g-cw">'+h.replace('class="g-card"','class="g-cl"')+'<a class="g-jl" href="'+esc(r[0][0])+'">Journal · '+esc(jlab(1))+' →</a></div>':h}
function cardBase(x){return '<a class="g-card" href="'+href(x.id)+'"><span class="ph">'+esc(u("fase"))+" "+x.fase+" · "+esc(phaseName(x.fase))+'</span><h3>'+esc(tx(x.titolo))+'</h3><p>'+esc(tx(x.sintesi))+'</p><span class="ft">'+dots(x.priorita)+" "+verBadge(x)+(x.professionista_obbligatorio?' <span class="g-badge pro">'+esc(u("pro_breve"))+'</span>':"")+'</span></a>'}
function isEmerg(x){return /(^|-)(112|116117|118)(-|$)|emergenz|pronto-soccorso|guardia-medica/.test(x.id)}
function isLegal(x){var t=x.termine_legale;return t===true||(t&&typeof t==="object"&&t.valore!==false)}
function timing(x){var t=x.trigger||{};if(t.tipo!=="dopo_arrivo"&&t.tipo!=="data_annuale")return"";var nt=tx(x.nota_trigger);return (isLegal(x)?'<span class="g-badge pro">§ '+esc(u("legge"))+'</span>':'<span class="g-note" style="display:block;margin-top:6px">'+esc(u("stima"))+"</span>")+(nt?'<span class="g-note" style="display:block;margin-top:4px">'+esc(nt)+"</span>":"")}
function trig(x){var t=x.trigger||{};var s="";if(t.tipo==="dopo_arrivo"&&t.giorni_dopo_arrivo!=null){var m=Math.round(t.giorni_dopo_arrivo/30);s=u("t_dopo").replace("{g}",t.giorni_dopo_arrivo).replace("{m}",m)}else if(t.tipo==="data_annuale"&&t.data){var p=t.data.split("-"),dt=new Date(2027,+p[0]-1,+p[1]);s=u("t_annuale").replace("{d}",dt.toLocaleDateString(LANG,{day:"numeric",month:"long"}))}else if(t.tipo==="evento"){s=u("t_evento").replace("{e}",String(t.evento||"").replace(/-/g," "))}else s=u("t_sempre");if(t.anticipo_giorni)s+=" · "+u("t_anticipo").replace("{n}",t.anticipo_giorni);return s}
/* ---------- HUB ---------- */
function hub(){var box=D.getElementById("g-results");if(!box)return;
 var st={q:"",f:0,p:"",r:""},ALL=[],shown=24,PR=CFG.percorsi||{};
 var inp=D.getElementById("g-q"),clr=D.getElementById("g-clear"),meta=D.getElementById("g-count"),more=D.getElementById("g-more");
 function readHash(){var h=new URLSearchParams(location.hash.slice(1));st.q=h.get("q")||"";st.f=+(h.get("fase")||0);st.p=h.get("profilo")||"";st.r=h.get("percorso")||"";if(!PR[st.r])st.r="";if(inp)inp.value=st.q}
 function writeHash(){var h=new URLSearchParams();if(st.q)h.set("q",st.q);if(st.f)h.set("fase",st.f);if(st.p)h.set("profilo",st.p);if(st.r)h.set("percorso",st.r);var s=h.toString();history.replaceState(null,"",s?"#"+s:location.pathname+location.search)}
 function hay(x){if(!x._h)x._h=norm([tx(x.titolo),tx(x.sintesi),tx(x.perche_non_lo_sai),x.categoria,x.titolo&&x.titolo.it,x.titolo&&x.titolo.en,x.partner_categoria,JSON.stringify(x.alias||""),(x.profili||[]).map(profName).join(" "),phaseName(x.fase)].join(" "));return x._h}
 function match(x,ignoreF){if(st.r&&PR[st.r].indexOf(x.id)<0)return false;if(!ignoreF&&st.f&&x.fase!==st.f)return false;if(st.p&&!((x.profili||[]).indexOf(st.p)>=0||(x.profili||[]).indexOf("tutti")>=0))return false;if(st.q){var w=norm(st.q).split(/\s+/).filter(Boolean),h=hay(x);for(var i=0;i<w.length;i++)if(h.indexOf(w[i])<0)return false}return true}
 function render(){var base=ALL.filter(function(x){return match(x,true)});var qw=norm(st.q).split(/\s+/).filter(Boolean);function rel(x){if(!qw.length)return 0;var t=norm(tx(x.titolo)+" "+(x.titolo&&x.titolo.it||"")),r=0;qw.forEach(function(w){if(t.indexOf(w)>=0)r+=1000});return r}var res=base.filter(function(x){return match(x,false)}).sort(function(a,b){return (rel(b)+score(b))-(rel(a)+score(a))});
  var cnt={};base.forEach(function(x){cnt[x.fase]=(cnt[x.fase]||0)+1});var mx=Math.max.apply(null,[1].concat(Object.keys(cnt).map(function(k){return cnt[k]})));
  D.querySelectorAll("[data-fase]").forEach(function(el){var f=+el.getAttribute("data-fase"),c=cnt[f]||0;var ce=el.querySelector(".ct,.c");if(ce)ce.textContent=c+" "+u(c===1?"bisogno":"bisogni");var b=el.querySelector(".bar");if(b)b.style.width=(c/mx*100)+"%";var on=st.f===f;if(el.classList.contains("g-tile"))el.setAttribute("aria-pressed",on?"true":"false");else el.classList.toggle("on",on);var halo=el.querySelector("circle.halo");if(halo){var r=+halo.getAttribute("data-r0");halo.setAttribute("r",r+(c/mx)*18)}});
  D.querySelectorAll("#g-prof .chip").forEach(function(c){c.setAttribute("aria-selected",(c.getAttribute("data-p")||"")===st.p?"true":"false")});
  if(clr)clr.hidden=!st.q;D.querySelectorAll(".g-path").forEach(function(c){c.setAttribute("aria-pressed",c.getAttribute("data-r")===st.r?"true":"false")});
  meta.innerHTML="<b>"+res.length+"</b> "+esc(u(res.length===1?"risultato":"risultati"))+(st.f?" · "+esc(u("fase"))+" "+st.f+" "+esc(phaseName(st.f)):"")+(st.p?" · "+esc(profName(st.p)):"")+(st.r?" · "+esc((CFG.percorsi_nomi||{})[st.r]||""):"")+((st.q||st.f||st.p||st.r)?' <button type="button" id="g-reset">'+esc(u("azzera"))+"</button>":"");
  var rs=D.getElementById("g-reset");if(rs)rs.onclick=function(){st={q:"",f:0,p:"",r:""};if(inp)inp.value="";shown=24;writeHash();render()};
  box.innerHTML=res.length?res.slice(0,shown).map(card).join(""):'<div class="g-empty">'+esc(u("nessuno"))+"</div>";
  if(more){more.hidden=res.length<=shown;more.textContent=u("mostra_altri").replace("{n}",Math.min(24,res.length-shown))}}
 D.querySelectorAll("[data-fase]").forEach(function(el){function go(){var f=+el.getAttribute("data-fase");st.f=st.f===f?0:f;shown=24;writeHash();render();if(el.closest("svg")){var t=D.getElementById("cerca");if(t)t.scrollIntoView({behavior:"smooth"})}}el.addEventListener("click",go);el.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}})});
 D.querySelectorAll("#g-prof .chip").forEach(function(c){c.addEventListener("click",function(){st.p=c.getAttribute("data-p")||"";st.r="";shown=24;writeHash();render()})});
 D.querySelectorAll(".g-path").forEach(function(c){c.addEventListener("click",function(){var k=c.getAttribute("data-r");st=st.r===k?{q:"",f:0,p:"",r:""}:{q:"",f:0,p:"",r:k};if(inp)inp.value="";shown=24;writeHash();render();if(st.r&&meta.scrollIntoView)meta.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"center"})})});
 var tmr;if(inp)inp.addEventListener("input",function(){clearTimeout(tmr);tmr=setTimeout(function(){st.q=inp.value.trim();shown=24;writeHash();render()},90)});
 if(clr)clr.addEventListener("click",function(){inp.value="";st.q="";writeHash();render();inp.focus()});
 if(more)more.addEventListener("click",function(){shown+=24;render()});
 readHash();
 loadItems().then(function(items){ALL=items;var tot=D.querySelector("[data-live=tot]");if(tot){tot.setAttribute("data-count",items.length);countUp(tot)}render();timeline(items);wheel(items)}).catch(function(){box.innerHTML='<div class="g-empty">'+esc(u("errore_dati"))+"</div>"});
 window.addEventListener("hashchange",function(){readHash();render()})}
/* arrival timeline */
function timeline(items){var tl=D.getElementById("g-tl");if(!tl)return;var MIND=-90,MAXD=730,SPAN=MAXD-MIND,rg=D.getElementById("g-month"),mo=D.getElementById("g-mo"),ls=D.getElementById("g-next");
 var arr=items.filter(function(x){return x.trigger&&x.trigger.tipo==="dopo_arrivo"&&x.trigger.giorni_dopo_arrivo!=null&&x.trigger.giorni_dopo_arrivo<=MAXD&&x.trigger.giorni_dopo_arrivo>=MIND}).sort(function(a,b){return a.trigger.giorni_dopo_arrivo-b.trigger.giorni_dopo_arrivo});
 var mxl=1;var band=D.createElement("div");band.className="win-band";tl.appendChild(band);var lane={};
 arr.forEach(function(x){var g=x.trigger.giorni_dopo_arrivo,k=Math.round((g-MIND)/12),l=lane[k]=(lane[k]||0)+1;mxl=Math.max(mxl,l);var p=D.createElement("a");p.className="pt";p.href=href(x.id);p.style.left=((g-MIND)/SPAN*100)+"%";p.style.bottom=(-7+(l-1)*11)+"px";p.title=tx(x.titolo)+" · "+mlab(g);p.setAttribute("aria-label",p.title);p._g=g;tl.appendChild(p)});
 function upd(){var m=+rg.value,a=m*30,b=a+90;band.style.left=((Math.min(a,MAXD)-MIND)/SPAN*100)+"%";band.style.width=(Math.max(0,Math.min(b,MAXD)-Math.min(a,MAXD))/SPAN*100)+"%";mo.textContent=m<0?u("prima_arrivo_m").replace("{n}",-m):m;tl.querySelectorAll(".pt").forEach(function(p){p.classList.toggle("win",p._g>=a&&p._g<b)});
  var nx=arr.filter(function(x){var g=x.trigger.giorni_dopo_arrivo-(x.trigger.anticipo_giorni||0);return x.trigger.giorni_dopo_arrivo>=a&&g<b}).slice(0,6);
  ls.innerHTML=nx.length?nx.map(function(x){return '<li><b>'+esc(mlab(x.trigger.giorni_dopo_arrivo,1))+'</b><a href="'+href(x.id)+'">'+esc(tx(x.titolo))+"</a></li>"}).join(""):"<li>"+esc(u("nulla_finestra"))+"</li>"}
 tl.style.height=Math.max(70,mxl*11+24)+"px";var ax=D.querySelector(".g-tl-ax");if(ax){[].slice.call(ax.children).forEach(function(s,i){var dd=[-90,0,180,365,545,730][i];if(dd==null)return;s.style.position="absolute";s.style.left=((dd-MIND)/SPAN*100)+"%";s.style.transform=i===0?"none":(i===5?"translateX(-100%)":"translateX(-50%)")});ax.style.position="relative";ax.style.height="20px"}rg.addEventListener("input",upd);upd();var c=D.getElementById("g-tl-n");if(c)c.textContent=arr.length}
function mlab(g,short){if(g<0)return u("prima_arrivo").replace("{n}",-g);if(g<30)return u("giorno").replace("{n}",g);return (short?u("mese_abbr"):u("mese"))+" "+Math.round(g/30)}
/* year wheel */
function wheel(items){var sv=D.getElementById("g-wheel");if(!sv)return;var NS="http://www.w3.org/2000/svg",cx=200,cy=200,R=150;
 var an=items.filter(function(x){return x.trigger&&x.trigger.tipo==="data_annuale"&&/^\d\d-\d\d$/.test(x.trigger.data||"")});
 function ang(mm,dd){var doy=(Date.UTC(2027,mm-1,dd)-Date.UTC(2027,0,1))/864e5;return doy/365*2*Math.PI-Math.PI/2}
 function el(n,a){var e=D.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);sv.appendChild(e);return e}
 el("circle",{cx:cx,cy:cy,r:R,"class":"ring"});el("circle",{cx:cx,cy:cy,r:R-34,"class":"ring"});
 var mn=CFG.mesi||[];for(var i=0;i<12;i++){var a=ang(i+1,15),a0=ang(i+1,1);el("line",{x1:cx+Math.cos(a0)*(R-8),y1:cy+Math.sin(a0)*(R-8),x2:cx+Math.cos(a0)*(R+8),y2:cy+Math.sin(a0)*(R+8),stroke:"#DCD0BC"});var t=el("text",{x:cx+Math.cos(a)*(R+26),y:cy+Math.sin(a)*(R+26),"class":"mo"});t.textContent=mn[i]||(i+1)}
 var now=new Date(),ta=ang(now.getMonth()+1,now.getDate());el("line",{x1:cx,y1:cy,x2:cx+Math.cos(ta)*(R+4),y2:cy+Math.sin(ta)*(R+4),"class":"today"});
 var c1=el("text",{x:cx,y:cy-4,"class":"ctr1"}),c2=el("text",{x:cx,y:cy+20,"class":"ctr2"});
 var cols=["#2F3B2F","#B5573A","#C9A66B","#8F4029","#59684F","#7A8C6E","#A8763E","#3E4D3A","#D08C60","#6B5B45","#9C4A33","#4F5A4F"];var cnt={};
 function wrap(s,n){return s.length>n?s.slice(0,n-1)+"…":s}
 function show(x){var p=x.trigger.data.split("-");c1.textContent=wrap(tx(x.titolo),26);c2.textContent=new Date(2027,+p[0]-1,+p[1]).toLocaleDateString(LANG,{day:"numeric",month:"long"})+" · "+u("clicca")}
 var nextX=null,best=1e9,today=Date.UTC(2027,now.getMonth(),now.getDate());
 an.forEach(function(x){var p=x.trigger.data.split("-"),k=x.trigger.data,l=cnt[k]=(cnt[k]||0)+1,a=ang(+p[0],+p[1]),r=R-17-(l-1)*12;var A=D.createElementNS(NS,"a");A.setAttribute("href",href(x.id));var d=D.createElementNS(NS,"circle");d.setAttribute("cx",cx+Math.cos(a)*r);d.setAttribute("cy",cy+Math.sin(a)*r);d.setAttribute("r",6);d.setAttribute("fill",cols[(x.fase-1)%12]);d.setAttribute("class","dot");var ti=D.createElementNS(NS,"title");ti.textContent=tx(x.titolo);d.appendChild(ti);A.appendChild(d);sv.appendChild(A);A.addEventListener("mouseenter",function(){show(x)});A.addEventListener("focus",function(){show(x)});
  var dd=(Date.UTC(2027,+p[0]-1,+p[1])-today)/864e5;if(dd<0)dd+=365;if(dd<best){best=dd;nextX=x}});
 if(nextX){show(nextX);c2.textContent=u("prossima").replace("{n}",Math.round(best))}else{c1.textContent=u("ruota_vuota")}
 var c=D.getElementById("g-wheel-n");if(c)c.textContent=an.length}
/* ---------- SCHEDA (dinamica) ---------- */
function schedaDyn(){var box=D.getElementById("g-scheda");if(!box)return;var id=new URLSearchParams(location.search).get("id")||"";
 loadItems().then(function(items){var x=items.filter(function(i){return i.id===id})[0];if(!x){box.innerHTML='<div class="g-empty"><h1 style="font-size:36px">'+esc(u("non_trovata"))+'</h1><p><a href="'+ROOT+(CL==="it"?"":"en/")+'index.html">'+esc(u("torna_guida"))+"</a></p></div>";return}
  D.title=tx(x.titolo)+" · "+u("titolo_guida")+" · Nostos";box.innerHTML=renderScheda(x,items);comuni(x)}).catch(function(){box.innerHTML='<div class="g-empty">'+esc(u("errore_dati"))+"</div>"})}
function related(x,items){return items.filter(function(i){return i.id!==x.id}).map(function(i){var s=0;if(i.fase===x.fase)s+=3;if(i.categoria&&i.categoria===x.categoria)s+=2;(i.profili||[]).forEach(function(p){if(p!=="tutti"&&(x.profili||[]).indexOf(p)>=0)s+=1});if(i.partner_categoria&&i.partner_categoria===x.partner_categoria)s+=1;return[s,i]}).filter(function(a){return a[0]>0}).sort(function(a,b){return b[0]-a[0]||score(b[1])-score(a[1])}).slice(0,4).map(function(a){return a[1]})}
function vlab(x){return(x.verifica_tipo==="manuale"&&UI.verificato_fonte)||u("verificato_il")}
function renderScheda(x,items){var sv=(CFG.servizi||{})[x.servizio_nostos];var fonti=(x.fonti||[]).filter(function(f){return f&&f.url});
 var h='<nav class="g-crumb" aria-label="breadcrumb"><a href="'+ROOT+(CL==="it"?"":"en/")+'index.html">'+esc(u("titolo_guida"))+'</a> › <a href="'+ROOT+(CL==="it"?"":"en/")+'index.html#fase='+x.fase+'">'+esc(u("fase"))+" "+x.fase+" · "+esc(phaseName(x.fase))+"</a></nav>";
 h+='<h1>'+esc(tx(x.titolo))+'</h1><p class="g-sum">'+esc(tx(x.sintesi))+'</p>'+t2027(x)+'<p style="margin:14px 0 0;display:flex;flex-wrap:wrap;gap:8px">'+verBadge(x)+(x.data_verifica&&x.verificato?' <span class="g-badge">'+esc(vlab(x))+" "+esc(fmtD(x.data_verifica))+"</span>":"")+(x.professionista_obbligatorio?' <span class="g-badge pro">'+esc(u("pro_breve"))+"</span>":"")+"</p>";
 h+='<p class="g-disc">'+esc(u("disc"))+(x.verifica_metodo?" "+esc(tx(x.verifica_metodo)):(x.verificato&&x.data_verifica?" "+esc(u("disc_ctrl").replace("{d}",fmtD(x.data_verifica))):""))+(x.riverifica_entro?" "+esc(u("disc_next").replace("{d}",fmtD(x.riverifica_entro))):"")+"</p>";if((x.stato==="da_riverificare"||x.stato==="scaduta")&&UI.riverifica_nota)h+='<p class="g-disc">'+esc(UI.riverifica_nota)+"</p>";
 if(tx(x.perche_non_lo_sai))h+='<div class="g-why"><span class="q" aria-hidden="true">“</span><div><b>'+esc(u("perche"))+"</b><p>"+esc(tx(x.perche_non_lo_sai))+"</p></div></div>";
 h+='<div class="g-facts"><div class="g-fact"><b>'+esc(u("per_chi"))+'</b><div class="tags">'+(x.profili||[]).map(function(p){return'<span class="tag">'+esc(profName(p))+"</span>"}).join("")+'</div></div><div class="g-fact"><b>'+esc(u("quando"))+"</b><p>"+esc(trig(x))+'</p>'+timing(x)+'</div><div class="g-fact"><b>'+esc(u("peso"))+'</b><div class="g-meter"><span>'+esc(u("priorita"))+" "+dots(x.priorita)+"</span><span>"+esc(u("dolore"))+" "+dots(x.dolore)+"</span><span>"+esc(u("frequenza"))+" "+dots(x.frequenza)+"</span></div></div></div>";
 if(x.professionista_obbligatorio)h+='<p class="g-pro"><b>'+esc(u("pro_tit"))+"</b> "+esc(u("pro_txt")).replace("{p}",esc(x.partner_categoria?((CFG.partner||{})[x.partner_categoria]||x.partner_categoria):u("pro_generico")))+"</p>";
 h+=journalBlock(x);
 h+='<h2 class="g-h2">'+esc(u("fonti"))+"</h2>";
 h+=fonti.length?'<ol class="g-ol">'+fonti.map(function(f){return'<li><span><a href="'+esc(f.url)+'" target="_blank" rel="noopener">'+esc(f.titolo||f.url)+"</a> "+(x.verificato?'<span class="g-badge ok">'+esc(vlab(x))+" "+esc(fmtD(x.data_verifica))+"</span>":'<span class="g-badge nv">'+esc(u("nonverificato"))+"</span>")+"</span></li>"}).join("")+"</ol>":'<p class="g-badge nv">'+esc(u("nessuna_fonte"))+"</p>";
 h+='<div id="g-comuni"></div>';
 if(isEmerg(x))h+='<div class="g-srv"><p><b>'+esc(u("emerg"))+'</b></p></div>';else if(sv)h+='<div class="g-srv"><p>'+esc(x.professionista_obbligatorio?u("srv_pro").replace("{p}",x.partner_categoria?((CFG.partner||{})[x.partner_categoria]||x.partner_categoria):u("pro_generico")):u("srv_txt"))+'</p><a class="btn ghost" href="'+esc(sv.href)+'">'+esc(sv.label)+" →</a></div>";
 var rel=related(x,items);if(rel.length)h+='<h2 class="g-h2">'+esc(u("correlati"))+'</h2><div class="g-rel">'+rel.map(card).join("")+"</div>";
 h+='<div class="g-foot"><h2>'+esc(u("fonti_studi"))+"</h2><p>"+esc(u("foot_txt"))+' <a href="'+esc(CFG.link_fonti)+'">'+esc(u("fonti_sito"))+'</a> · <a href="'+esc(CFG.link_glossario)+'">'+esc(u("glossario"))+"</a></p></div>";return h}
function fmtD(s){if(!s)return"";var p=String(s).split("-");if(p.length<3)return s;return new Date(+p[0],+p[1]-1,+p[2]).toLocaleDateString(LANG,{day:"numeric",month:"short",year:"numeric"})}
/* comuni.json (opzionale): { "<slug-comune>": [ {micro_bisogno_id, titolo, testo, scadenze, fonti, verificato, data_verifica} ] } */
function cname(s){var m=(CFG.comuni_nomi||{})[s];if(m)return m;return String(s).split("-").map(function(w,i){return(i>0&&/^(in|di|del|della|dei|e|a|al|sul|val)$/.test(w))?w:w.charAt(0).toUpperCase()+w.slice(1)}).join(" ")}
function comuni(x){var box=D.getElementById("g-comuni");if(!box)return;getJSON(ROOT+"data/comuni.json").then(function(d){var notes=[];
  function take(nome,n){if(n&&typeof n==="object"&&(n.micro_bisogno_id===x.id||n.id===x.id))notes.push({c:nome,n:n})}
  if(Array.isArray(d))d.forEach(function(c){var nome=tx(c.comune||c.nome||"");(c.note||c.schede||c.voci||[]).forEach(function(n){take(nome,n)});take(nome,c)});
  else Object.keys(d).forEach(function(k){var v=d[k];if(Array.isArray(v))v.forEach(function(n){take(cname(k),n)});else if(v&&typeof v==="object")(v.note||v.schede||v.voci||[]).forEach(function(n){take(tx(v.nome||"")||cname(k),n)})});
  if(!notes.length)return;
  box.innerHTML='<h2 class="g-h2">'+esc(u("comuni"))+'</h2><p class="g-note" style="margin:-6px 0 14px">'+esc(u("comuni_txt")+(UI.comuni_en?" "+UI.comuni_en:""))+'</p><div class="g-comuni">'+notes.map(function(o,i){var n=o.n,t=tx(n.testo||n.nota||n.sintesi||""),tt=tx(n.titolo||"");var fs=(n.fonti||[]).map(function(f){return typeof f==="string"?{url:f,titolo:f}:f}).filter(function(f){return f&&f.url});var sc=(n.scadenze||[]).map(function(s){return typeof s==="string"?s:tx(s.testo||s.titolo||"")+(s.data?" ("+s.data+")":"")}).filter(Boolean);
   return"<details"+(i===0?" open":"")+"><summary>"+esc(o.c)+(tt?" · "+esc(tt):"")+"</summary>"+(t?"<p>"+esc(t)+"</p>":"")+(sc.length?"<p><b>"+esc(u("scadenze"))+":</b> "+sc.map(esc).join(" · ")+"</p>":"")+(fs.length?'<ol class="g-ol">'+fs.map(function(f){return'<li><span><a href="'+esc(f.url)+'" target="_blank" rel="noopener">'+esc(f.titolo||f.url)+"</a></span></li>"}).join("")+"</ol>":"")+'<p style="margin:0 0 12px">'+(n.verificato?'<span class="g-badge ok">'+esc(u("verificato_il"))+" "+esc(fmtD(n.data_verifica))+"</span>":'<span class="g-badge nv">'+esc(u("nonverificato"))+"</span>")+"</p></details>"}).join("")+"</div>"}).catch(function(){})}
/* scheda statica: solo note comunali */
function schedaStatic(){var s=D.getElementById("g-static");if(s)comuni({id:s.getAttribute("data-id")})}
/* ---------- GLOSSARIO ---------- */
function glossario(){var q=D.getElementById("g-gq");if(!q)return;var terms=[].slice.call(D.querySelectorAll(".g-term")),cnt=D.getElementById("g-gcount"),cat="";
 terms.forEach(function(t){t._h=norm(t.textContent)});
 function run(){var w=norm(q.value).split(/\s+/).filter(Boolean),n=0;terms.forEach(function(t){var ok=(!cat||t.getAttribute("data-cat")===cat)&&w.every(function(x){return t._h.indexOf(x)>=0});t.hidden=!ok;if(ok)n++});if(cnt)cnt.textContent=n}
 q.addEventListener("input",run);D.querySelectorAll(".g-cats .chip").forEach(function(c){c.addEventListener("click",function(){cat=c.getAttribute("data-c")||"";D.querySelectorAll(".g-cats .chip").forEach(function(o){o.setAttribute("aria-selected",o===c?"true":"false")});run()})});run()}
/* ---------- COMUNI (schede a tab + caricamento progressivo JSON) ---------- */
function comuniTabs(){var tl=D.getElementById("g-ctabs");if(!tl)return;var tabs=[].slice.call(tl.querySelectorAll("[role=tab]"));
 var host=D.getElementById("g-comuni-panels"),src=host&&host.getAttribute("data-src");
 var filtWrap=D.getElementById("g-cfilt-wrap"),filt=D.getElementById("g-cfilt");
 var DATA=null,activeK=tabs[0]?tabs[0].getAttribute("data-k"):"";
 function renderComune(k){
  if(!host||!DATA)return;
  var rec=DATA[k];if(!rec){host.innerHTML="";return}
  var q=filt?norm(filt.value):"",words=q?q.split(/\s+/).filter(Boolean):[];
  var cards=rec.cards||[];
  var matched=words.length?cards.filter(function(c){var hay=norm(c.t+" "+String(c.html||"").replace(/<[^>]+>/g," "));return words.every(function(w){return hay.indexOf(w)>=0})}):cards;
  var h='<div class="g-gl" role="tabpanel" id="p-'+esc(k)+'" aria-labelledby="t-'+esc(k)+'">';
  if(!matched.length){h+='<p class="g-note">'+(LANG==="en"?"No matching cards in this town.":"Nessuna scheda trovata per questa ricerca in questo comune.")+'</p>'}
  else{matched.forEach(function(c,idx){
   var open=(words.length>0||idx<2)?" open":"";
   var badge=c.v?'<span class="g-badge ok">'+(LANG==="en"?"verified":"verificata")+'</span>':'<span class="g-badge nv">'+(LANG==="en"?"unverified":"non verificata")+'</span>';
   h+='<details class="g-c-det"'+open+'><summary><span>'+esc(c.t)+'</span>'+badge+'</summary><div class="g-c-body">'+c.html+'</div></details>';
  })}
  h+='</div>';host.innerHTML=h;
 }
 function sel(t,focus){activeK=t.getAttribute("data-k");tabs.forEach(function(o){var on=o===t;o.setAttribute("aria-selected",on?"true":"false");o.tabIndex=on?0:-1;if(!src){var p=D.getElementById(o.getAttribute("aria-controls"));if(p)p.hidden=!on}});if(src)renderComune(activeK);if(focus)t.focus();history.replaceState(null,"","#"+activeK)}
 tabs.forEach(function(t,i){t.addEventListener("click",function(){sel(t)});t.addEventListener("keydown",function(e){var k=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(k){e.preventDefault();sel(tabs[(i+k+tabs.length)%tabs.length],true)}})});
 if(filt)filt.addEventListener("input",function(){renderComune(activeK)});
 var h=location.hash.slice(1);var t0=tabs.filter(function(t){return t.getAttribute("data-k")===h})[0]||tabs[0];
 if(src){
  fetch(src).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(d){DATA=d;if(filtWrap)filtWrap.hidden=false;if(t0)sel(t0)}).catch(function(){if(host)host.innerHTML='<p class="g-note">'+(LANG==="en"?"Could not load municipal data.":"Impossibile caricare le schede comunali.")+'</p>'});
 }else if(t0){sel(t0)}}
hub();schedaDyn();schedaStatic();glossario();comuniTabs();
})();
