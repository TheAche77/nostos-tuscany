(function(){
"use strict";
var H=document.documentElement;
function L(){return H.getAttribute("data-lang")||"it";}
function t(o){return typeof o==="string"?o:(o[L()]||o.it);}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
var NV={it:"non verificato",en:"not verified"};

/* ---------- personas ---------- */
var AREA_NAMES=["reloc","visti","fisco","medicina","prevenzione","concierge","business","patrimonio","arte","comunita"];
var P={
 famiglia:{t:{it:"Una famiglia che si trasferisce",en:"A family on the move"},
  d:{it:"Arriva con i figli e deve organizzare insieme casa, scuola, salute e documenti. Le diamo un solo filo da tenere.",en:"You arrive with children and need to arrange home, school, health and documents at once. We give you one thread to hold."},
  needs:{it:["Residenza e documenti","Casa","Scuole","Salute","Vita quotidiana","Comunità"],en:["Residence and documents","Home","Schools","Health","Daily life","Community"]},
  b:{it:"Nessun dato sui minori viene raccolto oltre a ciò che Lei sceglie di scrivere.",en:"No data about children is collected beyond what you choose to write."},
  areas:["reloc","visti","medicina","concierge","comunita"],
  steps:{prima:{it:["La scuola giusta","Curricolo, tempi di iscrizione e zona: la scelta della scuola orienta quella della casa."],en:["The right school","Curriculum, enrolment timing and area: the school often decides where you live."]},
   durante:{it:["Pediatra e inserimento","Un pediatra con cui parlare nella Sua lingua e i primi giorni dei figli, accompagnati."],en:["Paediatrician and settling in","A paediatrician you can talk to in your language, and the children's first days, accompanied."]},
   dopo:{it:["Il calendario di famiglia","Scadenze di scuola, salute e documenti in un unico calendario, e una comunità di genitori."],en:["The family calendar","School, health and document deadlines in one calendar, and a community of parents."]}}},
 pensionato:{t:{it:"La pensione in Toscana",en:"Retiring to Tuscany"},
  d:{it:"Sceglie la Toscana per la pensione e vuole certezze su residenza e assistenza sanitaria, senza rincorrere uffici.",en:"You choose Tuscany for your retirement and want certainty on residence and health care, without chasing offices."},
  needs:{it:["Residenza e documenti","Salute","Casa","Vita quotidiana","Comunità"],en:["Residence and documents","Health","Home","Daily life","Community"]},
  b:{it:"Le informazioni sanitarie vengono solo da fonti ufficiali; i pareri medici solo da medici.",en:"Health information comes only from official sources; medical opinions only from doctors."},
  areas:["visti","medicina","prevenzione","fisco","comunita"],
  steps:{prima:{it:["Il visto adatto","Se serve un visto, per esempio la residenza elettiva: requisiti e documenti verificati con un avvocato abilitato."],en:["The right visa","If you need a visa, for instance elective residence: requirements and documents checked with a qualified lawyer."]},
   durante:{it:["Iscrizione sanitaria","Servizio sanitario o polizza privata: che cosa vale nel Suo caso, con la fonte ufficiale."],en:["Health registration","National health service or private insurance: what applies to you, with the official source."]},
   dopo:{it:["Prevenzione e medico di fiducia","La salute come cura continua, con specialisti della rete e promemoria."],en:["Prevention and a trusted doctor","Health as ongoing care, with specialists from the network and reminders."]}}},
 professionista:{t:{it:"Un professionista che lavora da qui",en:"A professional working from here"},
  d:{it:"Lavora dalla Toscana, per un'azienda estera o in proprio. Le pratiche non devono rubare tempo al lavoro.",en:"You work from Tuscany, for a company abroad or on your own account. Paperwork should not steal time from work."},
  needs:{it:["Residenza e documenti","Casa","Vita quotidiana","Fisco e banca (solo coordinamento)"],en:["Residence and documents","Home","Daily life","Tax and banking (coordination only)"]},
  b:{it:"Le questioni fiscali e contrattuali spettano a professionisti qualificati, mai presentate come nostro parere.",en:"Tax and contract questions are handled by qualified professionals, never presented as our advice."},
  areas:["visti","fisco","business","reloc","concierge"],
  steps:{prima:{it:["Visto e forma di lavoro","Il titolo di soggiorno adatto al Suo lavoro, verificato con professionisti abilitati."],en:["Visa and way of working","The residence title that fits your work, checked with qualified professionals."]},
   durante:{it:["Residenza fiscale","Che cosa cambia diventando residente: il coordinamento con un commercialista abilitato."],en:["Tax residence","What changes when you become resident: coordination with a qualified accountant."]},
   dopo:{it:["Rete e spazi di lavoro","Comunità professionali, coworking e servizi che liberano tempo."],en:["Network and workspaces","Professional communities, coworking and services that free up time."]}}},
 investitore:{t:{it:"Chi acquista casa o investe",en:"Buying a home or investing"},
  d:{it:"Acquista una casa o una tenuta e vuole capire ogni passaggio prima di firmare, con le persone giuste al tavolo.",en:"You are buying a home or an estate and want to understand every step before you sign, with the right people at the table."},
  needs:{it:["Casa","Fisco e banca (solo coordinamento)","Residenza e documenti","Patrimonio"],en:["Home","Tax and banking (coordination only)","Residence and documents","Wealth"]},
  b:{it:"Nessuna indicazione d'investimento; aspetti notarili, fiscali e legali spettano a professionisti qualificati.",en:"No investment recommendations; notarial, tax and legal matters rest with qualified professionals."},
  areas:["reloc","fisco","patrimonio","business","arte"],
  steps:{prima:{it:["Capire prima di firmare","Ogni passaggio spiegato, con notaio, avvocato e commercialista coordinati."],en:["Understand before you sign","Every step explained, with notary, lawyer and accountant coordinated."]},
   durante:{it:["Un solo regista","Professionisti e fornitori coordinati da un unico riferimento, con un calendario chiaro."],en:["One conductor","Professionals and suppliers coordinated by a single point of contact, on a clear schedule."]},
   dopo:{it:["Patrimonio di famiglia","Se e quando serve, il collegamento con consulenti patrimoniali indipendenti."],en:["Family assets","If and when needed, the link to independent wealth advisers."]}}}
};
var ICON={famiglia:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="7" r="3"/><circle cx="17" cy="9" r="2.3"/><path d="M2.5 20c.6-3.6 2.8-5.5 5.5-5.5s4.9 1.9 5.5 5.5M13.5 20c.4-2.6 1.8-4 3.5-4s3.1 1.4 3.5 4"/></svg>',
 pensionato:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 20V11a8 8 0 0 1 16 0v9M2.5 20h19M9 20v-6a3 3 0 0 1 6 0v6"/></svg>',
 professionista:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="7" width="18" height="12" rx="2"/><path d="M9 7V5h6v2M3 12h18"/></svg>',
 investitore:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 11 12 4l9 7M5 10v10h14V10M10 20v-5h4v5"/></svg>'};
var PL={famiglia:{it:"Famiglia",en:"Family"},pensionato:{it:"Pensionato",en:"Retiree"},professionista:{it:"Professionista",en:"Professional"},investitore:{it:"Investitore",en:"Investor"}};
var persona=null;try{persona=localStorage.getItem("nostos_persona");}catch(e){}
if(!P[persona])persona="famiglia";

function renderPersona(fade){
 var box=document.getElementById("pcard"),tabs=document.getElementById("ptabs");if(!box)return;
 tabs.innerHTML=Object.keys(P).map(function(k){return '<button class="chip" role="tab" aria-selected="'+(k===persona)+'" data-p="'+k+'">'+ICON[k]+'<span>'+esc(t(PL[k]))+'</span></button>';}).join("");
 var p=P[persona];
 var html='<div><h3>'+esc(t(p.t))+'</h3><p>'+esc(t(p.d))+'</p><div class="tags">'+t(p.needs).map(function(n){return '<span class="tag">'+esc(n)+'</span>';}).join("")+'</div><p class="bound">'+esc(t(p.b))+'</p></div>';
 html+='<div><p class="eyebrow">'+(L()==="it"?"Il Suo percorso in tre tappe":"Your journey in three steps")+'</p><ol class="plist">'+["prima","durante","dopo"].map(function(ph,i){var s=t(p.steps[ph]);return '<li><span class="k">'+(i+1)+'</span><div><b>'+esc(s[0])+'</b><br><span style="color:var(--mute);font-size:16px">'+esc(s[1])+'</span></div></li>';}).join("")+'</ol><a class="btn ghost" href="#percorso" style="margin-top:14px">'+(L()==="it"?"Vedi la timeline completa":"See the full timeline")+'</a></div>';
 function put(){box.innerHTML=html;box.classList.remove("fade");}
 if(fade){box.classList.add("fade");setTimeout(put,180);}else put();
 document.querySelectorAll(".area").forEach(function(a){a.classList.toggle("hi",p.areas.indexOf(a.getAttribute("data-a"))>=0);});
 var lab=document.getElementById("areas-note");if(lab)lab.textContent=L()==="it"?"In evidenza le aree più vicine al profilo «"+t(PL[persona])+"».":"Highlighted: the areas closest to the “"+t(PL[persona])+"” profile.";
 var sel=document.getElementById("cf-who");if(sel&&!sel.dataset.touched)sel.value=persona;
 renderSteps();
}
document.addEventListener("click",function(e){var b=e.target.closest("[data-p]");if(!b)return;persona=b.getAttribute("data-p");try{localStorage.setItem("nostos_persona",persona);}catch(x){}renderPersona(true);});

/* ---------- timeline ---------- */
var PH={prima:{n:{it:"Prima",en:"Before"},t:{it:"del trasferimento",en:"the move"},s:[
  {it:["Capire che cosa serve","In che ordine, con quali documenti e con quali fonti ufficiali. Un unico interlocutore già prima del viaggio."],en:["Understand what you need","In what order, with which documents and which official sources. One point of contact even before the journey."]},
  {it:["Scegliere la zona","Vita, scuole e sanità a confronto, zona per zona, senza agenzie né annunci."],en:["Choose the area","Daily life, schools and health care compared, area by area, with no agencies or listings."]},
  {it:["Il primo colloquio","Una conversazione per fissare priorità, tempi e le persone da coinvolgere."],en:["The first conversation","One conversation to set priorities, timing and the people to involve."]}]},
 durante:{n:{it:"Durante",en:"During"},t:{it:"l'arrivo",en:"the arrival"},s:[
  {it:["L'accoglienza","I primi giorni: chiavi, prime pratiche, i contatti utili."],en:["The welcome","The first days: keys, first formalities, the useful contacts."]},
  {it:["I primi 90 giorni","Residenza, codice fiscale, medico, banca, patente: i passaggi pratici nell'ordine giusto, ciascuno con la sua fonte."],en:["The first 90 days","Registration, tax code, doctor, bank, driving licence: the practical steps in the right order, each with its source."]},
  {it:["Gli specialisti giusti","Quando serve una persona abilitata, La mettiamo in contatto con quella giusta e seguiamo il filo."],en:["The right specialists","When a qualified person is needed, we connect you with the right one and keep track."]}]},
 dopo:{n:{it:"Dopo",en:"After"},t:{it:"il primo anno e oltre",en:"the first year and beyond"},s:[
  {it:["Il primo anno","Scuole, abitudini, prime scadenze: la vita prende forma e qualcuno tiene il filo di ciò che viene dopo."],en:["The first year","Schools, habits, first deadlines: life takes shape, and someone keeps track of what comes next."]},
  {it:["Vivere qui","Prevenzione, cultura, comunità, patrimonio di famiglia: una cura che continua nel tempo."],en:["Living here","Prevention, culture, community, family assets: care that continues over time."]},
  {it:["Promemoria e scadenze","Rinnovi e appuntamenti ricordati per tempo, senza doverci pensare."],en:["Reminders and deadlines","Renewals and appointments flagged in good time, so you don't have to."]}]}};
var phase="prima";
function renderPhases(){
 var b=document.getElementById("phases");if(!b)return;
 b.innerHTML=["prima","durante","dopo"].map(function(k,i){return '<button class="phase-btn" role="tab" aria-selected="'+(k===phase)+'" data-ph="'+k+'"><span class="pn">0'+(i+1)+' · '+esc(t(PH[k].n))+'</span><span class="pt">'+esc(t(PH[k].t))+'</span></button>';}).join("");
}
function renderSteps(){
 var s=document.getElementById("steps");if(!s)return;
 var arr=PH[phase].s.map(function(x){return t(x);});var mine=t(P[persona].steps[phase]);
 var out=arr.map(function(x,i){return '<div class="step" style="animation-delay:'+(i*90)+'ms"><h4>'+esc(x[0])+'</h4><p>'+esc(x[1])+'</p></div>';});
 out.splice(1,0,'<div class="step mine" style="animation-delay:60ms"><span class="for">'+(L()==="it"?"Per Lei · ":"For you · ")+esc(t(PL[persona]))+'</span><h4>'+esc(mine[0])+'</h4><p>'+esc(mine[1])+'</p></div>');
 s.innerHTML=out.join("");
}
document.addEventListener("click",function(e){var b=e.target.closest("[data-ph]");if(!b)return;phase=b.getAttribute("data-ph");renderPhases();renderSteps();});
document.addEventListener("keydown",function(e){var b=e.target.closest&&e.target.closest("[role=tab]");if(!b||(e.key!=="ArrowRight"&&e.key!=="ArrowLeft"))return;var sib=Array.prototype.slice.call(b.parentNode.children);var i=sib.indexOf(b)+(e.key==="ArrowRight"?1:-1);i=(i+sib.length)%sib.length;sib[i].click();setTimeout(function(){var n=b.parentNode.children[i];if(n)n.focus();},20);});

/* ---------- zones ---------- */
var Z=window.NOSTOS_ZONES||[],zone=Z.length?Z[0].id:null;
function li(x){return '<li><a href="'+esc(x.u)+'" target="_blank" rel="noopener">'+esc(t(x.n))+'</a>'+(x.nv?'<span class="nv">'+esc(t(NV))+'</span>':'')+'</li>';}
function renderZone(){
 var c=document.getElementById("zcard");if(!c||!zone)return;var z=Z.filter(function(q){return q.id===zone;})[0];
 document.querySelectorAll(".map g.z").forEach(function(g){var on=g.getAttribute("data-z")===zone;g.classList.toggle("on",on);g.setAttribute("aria-pressed",on);});
 document.querySelectorAll("#zsel .chip").forEach(function(b){b.setAttribute("aria-selected",b.getAttribute("data-z")===zone);});
 var ph=z.img?'<div class="ph"><img src="'+BASE+z.img+'" alt="'+esc(t(z.alt))+'" loading="lazy" width="800" height="400"><span class="cr">'+esc(z.cr)+'</span></div>':'';
 var lab=L()==="it"?{v:"Vita e comunità",s:"Scuole internazionali e bilingui",h:"Sanità"}:{v:"Life and community",s:"International and bilingual schools",h:"Health care"};
 c.innerHTML=ph+'<div class="bd"><h3>'+esc(t(z.name))+'</h3><p class="prov">'+esc(t(z.prov))+'</p><p>'+esc(t(z.d))+'</p>'+
 '<details class="acc" open><summary>'+lab.v+'</summary><ul>'+z.vita.map(li).join("")+'</ul></details>'+
 '<details class="acc"><summary>'+lab.s+'</summary><ul>'+z.scuole.map(li).join("")+'</ul></details>'+
 '<details class="acc"><summary>'+lab.h+'</summary><ul>'+z.sanita.map(li).join("")+'</ul></details></div>';
}
function renderZsel(){var s=document.getElementById("zsel");if(!s)return;s.innerHTML=Z.map(function(z){return '<button class="chip" role="tab" data-z="'+z.id+'" aria-selected="'+(z.id===zone)+'">'+esc(t(z.short))+'</button>';}).join("");}
document.addEventListener("click",function(e){var b=e.target.closest("[data-z]");if(!b)return;zone=b.getAttribute("data-z");renderZone();if(b.tagName.toLowerCase()==="g"&&window.innerWidth<760){var c=document.getElementById("zcard");if(c)c.scrollIntoView({behavior:"smooth",block:"start"});}});
document.addEventListener("keydown",function(e){var g=e.target.closest&&e.target.closest("g.z");if(g&&(e.key==="Enter"||e.key===" ")){e.preventDefault();g.dispatchEvent(new MouseEvent("click",{bubbles:true}));}});

/* ---------- language ---------- */
var FIXED=H.hasAttribute("data-fixed"),BASE=H.getAttribute("data-base")||"";
function setLang(l){H.setAttribute("data-lang",l);H.setAttribute("lang",l);if(!FIXED){try{localStorage.setItem("nostos_lang",l);}catch(e){}}
 document.querySelectorAll(".lang button").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-l")===l);});
 document.querySelectorAll("[data-ph-it]").forEach(function(el){el.setAttribute("placeholder",el.getAttribute("data-ph-"+l));});
 document.querySelectorAll("[data-t-it]").forEach(function(el){el.setAttribute("title",el.getAttribute("data-t-"+l));});
 var ttl=document.querySelector("meta[name=x-title-"+l+"]");if(ttl)document.title=ttl.content;
 renderPersona(false);renderPhases();renderSteps();renderZsel();renderZone();}
document.addEventListener("click",function(e){var b=e.target.closest(".lang button");if(b)setLang(b.getAttribute("data-l"));});

document.addEventListener("click",function(e){var a=e.target.closest(".lang a");if(a&&location.hash&&a.getAttribute("href").indexOf("#")<0){a.setAttribute("href",a.getAttribute("href")+location.hash);}});

/* ---------- header, menu, reveal, counters, cta ---------- */
var hdr=document.querySelector(".hdr"),mcta=document.querySelector(".mcta"),hero=document.querySelector(".hero"),contact=document.getElementById("contatti");
function onScroll(){var y=window.scrollY;if(hdr)hdr.classList.toggle("solid",!hero||y>40);
 if(mcta){var hb=hero?hero.offsetHeight*0.6:0;var cr=contact?contact.getBoundingClientRect():null;var inC=cr&&cr.top<window.innerHeight&&cr.bottom>0;mcta.classList.toggle("show",y>hb&&!inC);}}
addEventListener("scroll",onScroll,{passive:true});onScroll();
var mt=document.querySelector(".menu-t"),nav=document.querySelector(".nav");
if(mt)mt.addEventListener("click",function(){var o=nav.classList.toggle("open");mt.setAttribute("aria-expanded",o);if(o)hdr.classList.add("solid");else onScroll();});
if(nav)nav.addEventListener("click",function(e){if(e.target.closest("a")){nav.classList.remove("open");mt&&mt.setAttribute("aria-expanded","false");}});
var io="IntersectionObserver" in window?new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");if(en.target.hasAttribute("data-count"))count(en.target);io.unobserve(en.target);}});},{threshold:.15,rootMargin:"0px 0px -6% 0px"}):null;
document.querySelectorAll(".rv,[data-count]").forEach(function(el){if(io)io.observe(el);else{el.classList.add("in");}});
function count(el){var to=parseFloat(el.getAttribute("data-count")),dur=1600,st=null,fmt=function(v){var n=Math.round(v);return L()==="en"?String(n).replace(/\B(?=(\d{3})+(?!\d))/g,","):n.toLocaleString("it-IT").replace(/\B(?=(\d{3})+(?!\d))/g,".");};
 if(matchMedia("(prefers-reduced-motion: reduce)").matches){el.textContent=fmt(to);return;}
 function f(ts){if(!st)st=ts;var p=Math.min(1,(ts-st)/dur);var e=1-Math.pow(1-p,3);el.textContent=fmt(to*e);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
/* contact form: confirmation on screen, nothing is transmitted */
var form=document.querySelector("form.cf");
if(form){var T=function(it,en){return '<span lang-it>'+it+'</span><span lang-en>'+en+'</span>';};
 var esc=function(v){return String(v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});};
 form.addEventListener("submit",function(e){e.preventDefault();if(!form.reportValidity())return;
  var f=form.elements,ref="NT-"+Date.now().toString(36).toUpperCase().slice(-6);
  var who=f.w.options[f.w.selectedIndex].text,when=f.q.options[f.q.selectedIndex].text;
  var sum="Nostos Tuscany · "+ref+"\n"+f.n.value+" · "+who+" · "+when+(f.m.value?"\n"+f.m.value:"");
  var ok=document.getElementById("cf-ok");
  ok.innerHTML='<div class="okh"><span class="okc"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span><h3>'+T("Richiesta presa in carico","Request received")+'</h3></div>'
  +'<p class="ref">'+T("Riferimento","Reference")+' <b>'+ref+'</b></p>'
  +'<ol class="steps"><li class="on"><i>1</i><span>'+T("Richiesta compilata","Request completed")+'</span></li><li class="on"><i>2</i><span>'+T("Presa in carico dal team","Taken on by the team")+'</span></li><li><i>3</i><span>'+T("Conversazione con una persona","Conversation with a person")+'</span></li></ol>'
  +'<dl><dt>'+T("Nome","Name")+'</dt><dd>'+esc(f.n.value)+'</dd><dt>Email</dt><dd>'+esc(f.e.value)+'</dd><dt>'+T("Profilo","Profile")+'</dt><dd>'+esc(who)+'</dd><dt>'+T("Trasferimento","Move")+'</dt><dd>'+esc(when)+'</dd></dl>'
  +'<p class="okn">'+T("Per la Sua privacy i dati inseriti restano in questo browser: il modulo non li trasmette a terzi.","For your privacy, the details you entered stay in this browser: the form does not pass them to third parties.")+'</p>'
  +'<div class="oka"><button type="button" class="btn alt" data-act="copy">'+T("Copia il riepilogo","Copy summary")+'</button><button type="button" class="btn alt" data-act="edit">'+T("Modifica la richiesta","Edit request")+'</button></div>';
  form.classList.add("done");ok.classList.add("show");ok.focus();
  ok.onclick=function(ev){var bt=ev.target.closest("button");if(!bt)return;
   if(bt.dataset.act==="edit"){form.classList.remove("done");ok.classList.remove("show");ok.innerHTML="";f.n.focus();}
   else if(navigator.clipboard){navigator.clipboard.writeText(sum).then(function(){bt.classList.add("copied");bt.innerHTML=T("Copiato","Copied");}).catch(function(){});}};
 });
 var w=document.getElementById("cf-who");if(w)w.addEventListener("change",function(){w.dataset.touched="1";});}
var l0="it";if(FIXED){l0=H.getAttribute("data-lang")||"it";}else try{l0=localStorage.getItem("nostos_lang")||"";}catch(e){}
var qs=FIXED?null:/[?&]lang=(en|it)/.exec(location.search);if(qs)l0=qs[1];if(!l0)l0="it";
setLang(l0==="en"?"en":"it");
})();
