/* Nostos · Le Ricordanze, il Suo calendario personale (anteprima) — tutto lato client. Nessun dato lascia il browser. */
(function(){
"use strict";
var H=document.documentElement, L=(H.getAttribute("lang")||"it").slice(0,2)==="en"?"en":"it";
var ROOT=document.body.getAttribute("data-guida")||"";          // path to guida/ from this page
var SITE=document.body.getAttribute("data-site")||"../";        // path to site root
var LS_P="nostos_cal_profile", LS_D="nostos_cal_done", LS_R="nostos_cal_remember", LS_S="nostos_cal_seen"; // LS_S (15/12/2026): impronte delle schede, solo con «Ricordami», per l'avviso «cambiata dal Suo ultimo accesso» // LS_R: consenso esplicito «Ricordami» (v1.2)
var LG=(function(){var m=/(?:^|\/)(en|de|fr|nl)\/[^\/]*$/.exec(location.pathname);if(m)return m[1];var h=(H.getAttribute("data-lang")||H.getAttribute("lang")||"it").slice(0,2).toLowerCase();return ["en","de","fr","nl"].indexOf(h)>=0?h:L;})(); // lingua dei testi privacy: dalla cartella (assets/app.js riporta lang a it per de/fr/nl)
var DAY=864e5;

/* ---------------- testi ---------------- */
var T={
it:{fasi:["Prima di decidere","Entrare in regola","Fisco e patrimonio","Casa","Salute","Famiglia","Lavoro e impresa","Burocrazia quotidiana","Micro-bisogni quotidiani","Integrazione e solitudine","Grandi eventi della vita","Andarsene o tornare"],
 buckets:{past:"Da controllare",pre:"Prima dell'arrivo",d30:"Prossimi 30 giorni",m3:"Prossimi 3 mesi",y1:"Entro un anno",later:"Più avanti",always:"Da sapere",event:"Eventi di vita",undated:"Senza data"},
 months:["gen","feb","mar","apr","mag","giu","lug","ago","set","ott","nov","dic"],
 monthsL:["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"],
 why:"Perché è utile saperlo prima", pro:"Serve un professionista abilitato", nopro:"Nostos coordina", unv:"non verificato", ver:"fonte ufficiale indicata", src:"Fonti", nosrc:"Fonte da aggiungere",
 guide:"Apra la scheda",srcOpen:"Apra la fonte ufficiale", svc:"Servizio Nostos", partner:"Professionista di riferimento", done:"Fatto", remind:"Promemoria", daysBefore:"giorni prima",
 inDays:function(n){return n===0?"oggi":n===1?"domani":"tra "+n+" giorni";}, ago:function(n){return n===1?"scaduto da 1 giorno":"scaduto da "+n+" giorni";},legal:"Termine di legge",est:"Stima indicativa, non è una scadenza di legge",by:"Consigliato entro",byLegal:"Entro il",passed:"Data indicativa già trascorsa: verifichi con l'ente o con un professionista se serve ancora.",
 ready:"pronto per la Toscana",comune:"Il Suo comune",comuneData:function(c){return "Regola specifica del Comune di "+c+".";},comuneSee:function(c){return "Vedi la regola del Comune di "+c+" nel calendario";},comStar:"★ = regole del comune già raccolte", of:"di", items:"cose da sapere e da fare", empty:"Nessuna voce per questi filtri.",
 comuneNote:function(c){return "Le regole cambiano da comune a comune: verifichi con il Comune di "+c+".";}, comuneNoneSel:"Le regole cambiano da comune a comune: scelga il Suo comune.",
 icsWarn:"Il file contiene i titoli e le date delle voci scelte. Se lo importa in un calendario online (Google, Apple, Microsoft…), quei dati passano al fornitore del calendario. Vuole scaricarlo?",icsEst:"Data indicativa, non è una scadenza di legge.",shareWarn:"Il link contiene la data di arrivo e le scelte del profilo (cittadinanza, età dei figli, auto, casa, lavoro, patrimonio, comune), ma non gli eventi di vita. Lo condivida solo con chi vuole: chi lo apre lo vede nell'indirizzo e nella cronologia del proprio browser.",shareMake:"Crea link da condividere",shareCopy:"Copia",wiped:"Dati cancellati da questo dispositivo.",exNote:"Sta vedendo un profilo di esempio: non viene salvato.",remOn:"Il profilo, le spunte e l'impronta delle schede (per segnalarLe quelle cambiate) sono salvati solo su questo dispositivo.",remWait:"Attivo. Il salvataggio parte quando inserisce i Suoi dati (gli esempi non vengono salvati).",ics:"Calendario .ics", icsOne:"Aggiungi al calendario", print:"Stampa / PDF", share:"Crea link da condividere", copied:"Link copiato", reset:"Azzera spunte",
 demo:"Anteprima con dati di esempio: l'archivio completo delle schede è in preparazione. Le voci qui sotto sono dimostrative e non verificate.",
 dataInfo:function(n,v){return n+" schede caricate; per "+v+" la fonte ufficiale è stata controllata in automatico, non ancora riletta da un professionista.";},
 evDate:"Data prevista (facoltativa)", evNoDate:"Indichi una data per collocarlo nel calendario.",
 tier:"Il livello più vicino al Suo profilo", tierNote:"Suggerimento automatico e indicativo, calcolato nel Suo browser dalle risposte che ha dato. Non è un'offerta vincolante. Prezzi indicativi di pre-lancio, IVA inclusa. Nessun contratto e nessun pagamento prima della costituzione della società.",
 river:"Il fiume del Suo primo anno", today:"oggi", arrival:"arrivo", search:"Cerca…", all:"Tutte",
 icsDesc:"Data indicativa. Verifichi sempre la scheda e le fonti. Consulenze fiscali, legali e mediche solo da professionisti abilitati.",
 calName:"Nostos · Le Ricordanze · il Suo calendario personale", noDated:"Non ci sono voci con data da esportare.",
 evLabels:{"arrivo-ospiti":"Arrivano ospiti","nuova-casa":"Cambio casa","firma-contratto-affitto":"Firmo un contratto d'affitto","notifica-multa":"Mi arriva una multa","perdita-lavoro":"Perdo il lavoro","scadenza-permesso":"Mi scade il permesso","rinnovo-permesso":"Rinnovo il permesso","viaggio-estero":"Viaggio all'estero","ricerca-casa":"Cerco casa","ricongiungimento-familiare":"Mi raggiunge la famiglia","firma-compromesso":"Firmo il compromesso","ospitare-straniero":"Ospito uno straniero","lasciare-casa":"Lascio la casa","inizio-attivita":"Avvio un'attività","assunzione-domestico":"Assumo una persona in casa","residenza-ottenuta":"Ho ottenuto la residenza","scadenza-assicurazione-auto":"Scade l'assicurazione auto","scadenza-bollo":"Scade il bollo auto","scadenza-revisione":"Scade la revisione","scadenza-patente":"Scade la patente","unione-civile":"Unione civile","nascita-figlio":"Aspetto un figlio","acquisto-casa":"Compro casa","compro-casa":"Compro casa","matrimonio":"Mi sposo","separazione":"Separazione o divorzio","divorzio":"Separazione o divorzio","lutto":"Un lutto","decesso":"Un lutto","malattia":"Una malattia grave","malattia-grave":"Una malattia grave","arrivo-genitori":"Arrivano i miei genitori","genitori-anziani":"Arrivano i miei genitori","apertura-attivita":"Apro un'attività","apertura-partita-iva":"Apro la partita IVA","cambio-lavoro":"Cambio lavoro","ristrutturazione":"Ristrutturo casa","trasloco":"Cambio casa o comune","cambio-residenza":"Cambio casa o comune","partenza":"Lascio l'Italia","rientro":"Lascio l'Italia","cittadinanza":"Chiedo la cittadinanza","nuovo-animale":"Prendo un animale","assunzione-colf":"Assumo una persona in casa","iscrizione-scuola":"Iscrivo un figlio a scuola"}
},
en:{fasi:["Before deciding","Getting legal","Tax and assets","Home","Health","Family","Work and business","Everyday paperwork","Everyday micro-needs","Belonging and loneliness","Big life events","Leaving or returning"],
 buckets:{past:"To check",pre:"Before arrival",d30:"Next 30 days",m3:"Next 3 months",y1:"Within a year",later:"Further ahead",always:"Good to know",event:"Life events",undated:"No date"},
 months:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
 monthsL:["January","February","March","April","May","June","July","August","September","October","November","December"],
 why:"Why it helps to know early", pro:"A licensed professional is required", nopro:"Nostos coordinates", unv:"not verified", ver:"official source listed", src:"Sources", nosrc:"Source to be added",
 guide:"Open in The House Book",srcOpen:"Open the official source", svc:"Nostos service", partner:"Professional to involve", done:"Done", remind:"Reminder", daysBefore:"days before",
 inDays:function(n){return n===0?"today":n===1?"tomorrow":"in "+n+" days";}, ago:function(n){return n===1?"overdue by 1 day":"overdue by "+n+" days";},legal:"Legal deadline",est:"Indicative estimate, not a legal deadline",by:"Suggested by",byLegal:"By",passed:"Indicative date already passed: check with the authority or a professional whether it still applies.",
 ready:"ready for Tuscany",comune:"Your municipality",comuneData:function(c){return "Rule specific to the Comune di "+c+".";},comuneSee:function(c){return "See the Comune di "+c+" rule in your calendar";},comStar:"★ = municipal rules already collected", of:"of", items:"things to know and do", empty:"Nothing matches these filters.",
 comuneNote:function(c){return "Rules differ from one municipality to the next: check with the Comune di "+c+".";}, comuneNoneSel:"Rules differ by municipality: choose yours.",
 icsWarn:"The file contains the titles and dates of the chosen items. If you import it into an online calendar (Google, Apple, Microsoft…), that data goes to the calendar provider. Download it?",icsEst:"Indicative date, not a legal deadline.",shareWarn:"The link contains your arrival date and profile choices (citizenship, children's ages, car, home, work, assets, municipality) but not life events. Share it only with people you choose: whoever opens it will see it in their browser's address bar and history.",shareMake:"Create a link to share",shareCopy:"Copy",wiped:"Data deleted from this device.",exNote:"You are viewing an example profile: it is not saved.",remOn:"Your profile, ticks and a fingerprint of each guide (to flag the ones that changed) are saved on this device only.",remWait:"On. Saving starts once you enter your own details (examples are never saved).",ics:"Calendar .ics", icsOne:"Add to calendar", print:"Print / PDF", share:"Create a link to share", copied:"Link copied", reset:"Clear ticks",
 demo:"Preview with sample data: the full library of guides is being prepared. The items below are illustrative and not verified.",
 dataInfo:function(n,v){return n+" guides loaded; for "+v+" the official source was checked automatically, not yet reviewed by a professional.";},
 evDate:"Expected date (optional)", evNoDate:"Add a date to place it in the calendar.",
 tier:"The plan closest to your profile", tierNote:"Automatic, indicative suggestion computed in your browser from the answers you gave. It is not a binding offer. Indicative pre-launch prices, VAT included. No contract and no payment before the company is set up.",
 river:"The river of your first year", today:"today", arrival:"arrival", search:"Search…", all:"All",
 icsDesc:"Indicative date. Always check The House Book and its sources. Tax, legal and medical advice only from licensed professionals.",
 calName:"Nostos · Le Ricordanze · your personal calendar", noDated:"There are no dated items to export.",
 evLabels:{"arrivo-ospiti":"Guests arriving","nuova-casa":"Moving home","firma-contratto-affitto":"Signing a lease","notifica-multa":"Getting a fine","perdita-lavoro":"Losing my job","scadenza-permesso":"My permit is expiring","rinnovo-permesso":"Renewing my permit","viaggio-estero":"Travelling abroad","ricerca-casa":"Looking for a home","ricongiungimento-familiare":"Family joining me","firma-compromesso":"Signing the preliminary contract","ospitare-straniero":"Hosting a foreign guest","lasciare-casa":"Leaving my home","inizio-attivita":"Starting a business","assunzione-domestico":"Hiring household help","residenza-ottenuta":"Residence granted","scadenza-assicurazione-auto":"Car insurance expiring","scadenza-bollo":"Car tax due","scadenza-revisione":"MOT due","scadenza-patente":"Licence expiring","unione-civile":"Civil union","nascita-figlio":"Expecting a baby","acquisto-casa":"Buying a home","compro-casa":"Buying a home","matrimonio":"Getting married","separazione":"Separation or divorce","divorzio":"Separation or divorce","lutto":"A bereavement","decesso":"A bereavement","malattia":"A serious illness","malattia-grave":"A serious illness","arrivo-genitori":"My parents are joining","genitori-anziani":"My parents are joining","apertura-attivita":"Starting a business","apertura-partita-iva":"Opening a partita IVA","cambio-lavoro":"Changing jobs","ristrutturazione":"Renovating","trasloco":"Moving home or town","cambio-residenza":"Moving home or town","partenza":"Leaving Italy","rientro":"Leaving Italy","cittadinanza":"Applying for citizenship","nuovo-animale":"Getting a pet","assunzione-colf":"Hiring household help","iscrizione-scuola":"Enrolling a child at school"}
}}[L];
var PH_COL=["#C9A66B","#B5573A","#6E5A8A","#8F4029","#3E7C6B","#D08C60","#4F6D8F","#7A8450","#A0522D","#5E8C7A","#2F3B2F","#8C7B6B"];

/* servizi: dalla scala canonica (ladder v1, 13/12/2026) e da Bivio 2027 */
var SVC={
 "check-2027":{it:"Check 2027",en:"Check 2027",p:{it:"390 € una tantum",en:"€390 one-off"},href:"bivio-2027.html",hrefEn:"en/crossroads-2027.html"},
 "trasferimento-2027":{it:"Trasferimento 2027",en:"Relocation 2027",p:{it:"3.900 € (famiglia 6.600 €)",en:"€3,900 (family €6,600)"},href:"bivio-2027.html",hrefEn:"en/crossroads-2027.html"},
 "famiglia-patrimonio":{it:"Famiglia & Patrimonio",en:"Family & Wealth",p:{it:"10.400 € il primo anno, su colloquio",en:"€10,400 first year, by interview"},href:"bivio-2027.html",hrefEn:"en/crossroads-2027.html"},
 "essenziale":{it:"Essenziale",en:"Essenziale",p:{it:"60 €/mese · 600 €/anno",en:"€60/month · €600/year"},href:"abbonamenti.html",hrefEn:"en/membership.html"},
 "essenziale-plus":{it:"Essenziale Plus",en:"Essenziale Plus",p:{it:"170 €/mese · 1.700 €/anno",en:"€170/month · €1,700/year"},href:"abbonamenti.html",hrefEn:"en/membership.html"},
 "famiglia":{it:"Famiglia",en:"Famiglia",p:{it:"330 €/mese · 3.300 €/anno",en:"€330/month · €3,300/year"},href:"abbonamenti.html",hrefEn:"en/membership.html"},
 "patrimonio":{it:"Patrimonio",en:"Patrimonio",p:{it:"800 €/mese, su colloquio",en:"€800/month, by interview"},href:"abbonamenti.html",hrefEn:"en/membership.html"},
 "casa-custodita":{it:"Casa custodita",en:"Casa custodita (home care)",p:{it:"190 €/mese · 1.900 €/anno",en:"€190/month · €1,900/year"},href:"abbonamenti.html",hrefEn:"en/membership.html"},
 "concierge":{it:"Crediti concierge",en:"Concierge credits",p:{it:"da 220 €/mese (2 ore)",en:"from €220/month (2 hours)"},href:"abbonamenti.html",hrefEn:"en/membership.html"}
};
/* dimensioni del profilo: una voce vale se, per ogni dimensione che cita, il profilo ne soddisfa almeno un valore */
var DIM={"ue":"cit","extra-ue":"cit","famiglia-figli":"fam","auto":"car","casa-affitto":"home","casa-proprieta":"home","casale-campagna":"rural","animali":"pet",
 "dipendente-remoto":"work","partita-iva":"work","imprenditore":"work","pensionato":"work","studente":"work","patrimonio":"assets"};
var COMUNI_FALLBACK=["Arezzo","Bagno a Ripoli","Capalbio","Carrara","Castellina in Chianti","Castiglione della Pescaia","Cortona","Fiesole","Firenze","Forte dei Marmi","Gaiole in Chianti","Greve in Chianti","Grosseto","Livorno","Lucca","Manciano","Massa","Massa Marittima","Montepulciano","Orbetello","Pietrasanta","Pisa","Pistoia","Pitigliano","Prato","Radda in Chianti","San Gimignano","Siena","Viareggio","Volterra"];

/* ---------------- utilità ---------------- */
function $(s,r){return (r||document).querySelector(s);} function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function tx(v){if(v==null)return "";if(typeof v==="string")return v;return v[L]||v.it||v.en||"";}
function slug(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");}
function d0(d){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate());return x;}
function parseD(s){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||"");if(!m)return null;var d=new Date(+m[1],+m[2]-1,+m[3]);return isNaN(d)?null:d;}
function iso(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function addD(d,n){var x=new Date(d);x.setDate(x.getDate()+n);return d0(x);}
function diff(a,b){return Math.round((d0(a)-d0(b))/DAY);}
function fmt(d){return d.getDate()+" "+T.months[d.getMonth()]+" "+d.getFullYear();}
function ls(k,v){try{if(v===undefined){return JSON.parse(localStorage.getItem(k)||"null");}localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}}
var TODAY=d0(new Date());
var qs=new URLSearchParams(location.search);
if(qs.get("oggi")&&parseD(qs.get("oggi")))TODAY=parseD(qs.get("oggi")); // solo per test e stampe datate

/* ---------------- profilo ---------------- */
function defProfile(){return {a:iso(addD(TODAY,30)),c:"extra-ue",k:[],car:"no",h:"affitto",rural:false,pet:false,w:"dipendente-remoto",pat:false,m:"",ev:{}};}
function fromQS(){if(!qs.get("a"))return null;var p=defProfile();p.a=parseD(qs.get("a"))?qs.get("a"):p.a;
 p.c=qs.get("c")==="ue"?"ue":"extra-ue";p.k=(qs.get("k")||"").split(",").map(function(x){return parseInt(x,10);}).filter(function(x){return x>=0&&x<30;});
 p.car=["no","it","estera"].indexOf(qs.get("car"))>=0?qs.get("car"):"no";p.h=qs.get("h")==="proprieta"?"proprieta":"affitto";p.rural=qs.get("r")==="1";
 p.pet=qs.get("pet")==="1";p.w=qs.get("w")||p.w;p.pat=qs.get("pat")==="1";p.m=qs.get("m")||"";
 return p;}
function toQS(p){var o={a:p.a,c:p.c};if(p.k.length)o.k=p.k.join(",");if(p.car!=="no")o.car=p.car;o.h=p.h;if(p.rural)o.r="1";if(p.pet)o.pet="1";o.w=p.w;if(p.pat)o.pat="1";if(p.m)o.m=p.m;
 if(qs.get("oggi"))o.oggi=qs.get("oggi");return new URLSearchParams(o).toString();}
function tags(p){var t=[p.c];if(p.k.length)t.push("famiglia-figli");if(p.car!=="no")t.push("auto");t.push(p.h==="proprieta"?"casa-proprieta":"casa-affitto");if(p.rural)t.push("casale-campagna");if(p.pet)t.push("animali");t.push(p.w);if(p.pat)t.push("patrimonio");return t;}
function matches(item,t){var pr=Array.isArray(item.profili)?item.profili:["tutti"];if(!pr.length||pr.indexOf("tutti")>=0)return true;
 var need={};pr.forEach(function(x){var d=DIM[x];if(!d)return;(need[d]=need[d]||[]).push(x);});var ks=Object.keys(need);if(!ks.length)return true;
 return ks.every(function(d){return need[d].some(function(x){return t.indexOf(x)>=0;});});}

/* ---------------- dati ---------------- */
var DATA=[],COMUNI=null,DEMO=false,P=null,DONE={},EX=false,REM=false,SCHEDA=false,CHG={};
/* «la regola è cambiata»: impronta del contenuto di ogni scheda (titolo, sintesi, perché, fonti, scadenza), confrontata con quella vista all'ultimo accesso. Solo lato client. */
function FP(x){var t=function(v){return v&&typeof v==="object"?(v.it||""):(v||"");};var s=JSON.stringify([t(x.titolo),t(x.sintesi),t(x.perche_non_lo_sai),(Array.isArray(x.fonti)?x.fonti:[]).map(function(f){return f&&f.url;}),x.trigger||null]);var h=5381;for(var i=0;i<s.length;i++){h=((h<<5)+h+s.charCodeAt(i))|0;}return (h>>>0).toString(36);}
function saveSeen(){if(!REM||EX||DEMO)return;var m={};DATA.forEach(function(it){m[it.id]=it.fp;});ls(LS_S,m);}
function initSeen(){CHG={};if(!REM||EX||DEMO)return;var old=ls(LS_S);if(old&&typeof old==="object"){DATA.forEach(function(it){if(old[it.id]&&old[it.id]!==it.fp)CHG[it.id]=1;});}saveSeen();}
var SENS=/(nascit|gravid|lutto|decess|mort|unione|crisi|separaz|divorz|malatt|salute|disabil|invalid|adozion)/;
function sensEv(k){return SENS.test(String(k||""));}
var SKIP_IDS={"emergenza-112":1};
var F={fase:"all",bucket:"all",pro:false,unv:false,hideDone:false,q:"",view:"month"};
function norm(x,i){if(!x||typeof x!=="object")return null;var tr=x.trigger&&typeof x.trigger==="object"?x.trigger:{tipo:"sempre"};
 var fase=parseInt(x.fase,10);if(!(fase>=1&&fase<=12))fase=0;
 return {id:x.id||("voce-"+i),fase:fase,cat:x.categoria||"",titolo:x.titolo,sintesi:x.sintesi,why:x.perche_non_lo_sai,profili:x.profili,cs:!!x.comune_specifico,
  tr:{tipo:tr.tipo||"sempre",g:+tr.giorni_dopo_arrivo||0,data:tr.data||"",ev:tr.evento||"",ant:tr.anticipo_giorni!=null&&!isNaN(+tr.anticipo_giorni)?+tr.anticipo_giorni:14,ge:tr.giorni_dopo_evento!=null?+tr.giorni_dopo_evento:null},
  prio:+x.priorita||3,dolore:+x.dolore||0,svc:x.servizio_nostos&&x.servizio_nostos!=="null"?x.servizio_nostos:null,partner:x.partner_categoria&&x.partner_categoria!=="null"?x.partner_categoria:null,
  pro:x.professionista_obbligatorio===true,tl:x.termine_legale===true,extra:Array.isArray(x.trigger_extra)?x.trigger_extra.filter(function(t){return t&&t.tipo==="data_annuale"&&t.data;}):[],hidden:x.livello==="interno"||x.livello==="membri"||x.stato==="ritirata",com:x._com||null,fonti:Array.isArray(x.fonti)?x.fonti.filter(function(f){return f&&f.url;}):[],ver:x.verificato===true,vman:x.verifica_tipo==="manuale",dv:x.data_verifica||"",fp:FP(x)};}
function nextAnnual(mmdd,from){var m=/^(\d{2})-(\d{2})$/.exec(mmdd||"");if(!m)return null;var y=from.getFullYear();var d=new Date(y,+m[1]-1,+m[2]);if(d0(d)<from)d=new Date(y+1,+m[1]-1,+m[2]);return d0(d);}
function firstSunday(from){for(var k=0;k<3;k++){var d=new Date(from.getFullYear(),from.getMonth()+k,1);d.setDate(1+(7-d.getDay())%7);if(d0(d)>=from)return d0(d);}return null;}
function arrD(){return parseD(P.a)||TODAY;}
function compute(){var t=tags(P),arr=parseD(P.a)||TODAY,base=arr>TODAY?arr:TODAY,out=[];
 var src=DATA.concat(comuneItems());
 function fin(e){var it=e.it,ant=e.ant!=null?e.ant:it.tr.ant;e.key=it.id+(e.date?"@"+iso(e.date):"");e.done=!!(DONE[e.key]||DONE[it.id]);
  if(e.date){var n=diff(e.date,TODAY);e.n=n;e.bucket=n<0?((e.date<arrD()&&arrD()>TODAY)?"pre":"past"):n<=30?"d30":n<=90?"m3":n<=365?"y1":"later";e.rem=addD(e.date,-ant);}
  else e.bucket=e.kind==="event"?"event":"always";}
 src.forEach(function(it){if(it.hidden||SKIP_IDS[it.id]||!matches(it,t))return;var e={it:it,date:null,kind:"dated"};
  var tp=it.tr.tipo;
  if(tp==="dopo_arrivo"){e.date=addD(arr,it.tr.g);}
  else if(tp==="data_annuale"){e.date=nextAnnual(it.tr.data,base);if(!e.date){e.kind="always";}
   else if(it.extra.length){it.extra.forEach(function(t2){var d2=nextAnnual(t2.data,base);if(!d2)return;var e2={it:it,date:d2,kind:"dated",ant:t2.anticipo_giorni!=null?+t2.anticipo_giorni:null};fin(e2);out.push(e2);});}}
  else if(tp==="evento"){if(!it.tr.ev||sensEv(it.tr.ev)||(!(it.tr.ev in P.ev)&&!(it.extra.length&&P.m==="pisa")))return;e.kind="event";var ed=parseD(P.ev[it.tr.ev]);
   if(ed){var off=it.tr.ge!=null?it.tr.ge:(it.tr.g||0);e.date=addD(ed,off);e.kind="dated";e.evt=it.tr.ev;e.fromEv=true;}else e.evt=it.tr.ev;e.fromEv=true;}
  else {e.kind="always";}
  /* v2.0.5: promemoria annuale/mensile anche per voci "sempre" o "evento" */
  if(it.extra.length&&tp!=="data_annuale"){
   if(it.id==="domenica-al-museo-gratis"){var sd=firstSunday(base);if(sd){e.date=sd;e.kind="dated";fin(e);e.ant=null;}}
   else if(tp==="sempre"||P.m==="pisa"||(it.tr.ev in P.ev)){it.extra.forEach(function(t2){var d2=nextAnnual(t2.data,base);if(!d2)return;var e2={it:it,date:d2,kind:"dated",ant:t2.anticipo_giorni!=null?+t2.anticipo_giorni:null};fin(e2);out.push(e2);});}}
  if(tp==="evento"&&!(it.tr.ev in P.ev))return;
  fin(e);out.push(e);});
 out.sort(function(a,b){if(a.date&&b.date)return a.date-b.date||b.it.prio-a.it.prio;if(a.date)return -1;if(b.date)return 1;return (a.it.fase-b.it.fase)||(b.it.prio-a.it.prio);});
 return out;}


function comEntries(){if(!P||!P.m||!COMUNI)return [];var c=COMUNI.filter(function(x){return x._id===P.m;})[0];return c&&c._entries?c._entries:[];}
var COM_CACHE={};
function comuneItems(){if(!P||!P.m)return [];if(COM_CACHE[P.m])return COM_CACHE[P.m];var byId={};DATA.forEach(function(x){byId[x.id]=x;});var out=[];
 comEntries().forEach(function(e,ix){var base=byId[e.micro_bisogno_id]||null,dated=[],notes=[];
  (Array.isArray(e.scadenze)?e.scadenze:[]).forEach(function(sc){sc=String(sc);var m=/^(\d{2})-(\d{2})\s*:?\s*(.*)$/.exec(sc),g=/^\+\s*(\d+)\s*giorn\w*\s*(.*)$/i.exec(sc);
   var en=L==="en"?SCEN[sc]:null;if(m)dated.push({tipo:"data_annuale",data:m[1]+"-"+m[2],d:en?en.replace(/^\d\d-\d\d:?\s*/,""):m[3]});else if(g)dated.push({tipo:"dopo_arrivo",g:+g[1],d:en?en.replace(/^\+\d+ days\s*/,""):g[2].replace(/^[^:]*:\s*/,"")||g[2]});else notes.push(en||sc);});
  var mk=function(tr,suffix,desc){var raw={id:"com-"+P.m+"-"+e.micro_bisogno_id+(suffix?"-"+suffix:""),fase:base?base.fase:0,categoria:base?base.cat:"",
    titolo:desc?{it:tx(e.titolo)+" · "+desc,en:tx(e.titolo)+" · "+desc}:e.titolo,sintesi:e.testo,perche_non_lo_sai:base?base.why:null,profili:base?base.profili:["tutti"],
    trigger:tr,servizio_nostos:base?base.svc:null,partner_categoria:base?base.partner:null,professionista_obbligatorio:base?base.pro:false,termine_legale:base&&base.tl?true:undefined,fonti:e.fonti,verificato:e.verificato===true,data_verifica:e.data_verifica,_com:P.m};
   var n=norm(raw,0);n.scheda=e.micro_bisogno_id;n.notes=notes;return n;};
  if(!dated.length)out.push(mk({tipo:"sempre"},"",""));
  dated.forEach(function(d,k){out.push(mk(d.tipo==="data_annuale"?{tipo:"data_annuale",data:d.data,anticipo_giorni:base?base.tr.ant:14}:{tipo:"dopo_arrivo",giorni_dopo_arrivo:d.g,anticipo_giorni:Math.min(7,d.g)},k?String(k):"",d.d));});});
 COM_CACHE[P.m]=out;return out;}

/* ---------------- render ---------------- */
var ALL=[];
function passes(e){if(F.fase!=="all"&&String(e.it.fase)!==F.fase)return false;if(F.bucket!=="all"&&e.bucket!==F.bucket)return false;if(F.pro&&!e.it.pro)return false;if(F.unv&&e.it.ver)return false;if(F.hideDone&&e.done)return false;
 if(F.q){var s=(tx(e.it.titolo)+" "+tx(e.it.sintesi)+" "+e.it.cat+" "+tx(e.it.why)).toLowerCase();if(s.indexOf(F.q.toLowerCase())<0)return false;}return true;}
function faseName(f){return f>=1&&f<=12?T.fasi[f-1]:T.comune;}
function faseCol(f){return f>=1&&f<=12?PH_COL[f-1]:"#1F6F78";}
function comuneName(id){if(!id)return "";var c=(COMUNI||[]).filter(function(x){return x._id===id;})[0];return c?c._nome:id;}
function comuneInfo(it){if(it.com)return '<p class="cl-com">📍 '+esc(T.comuneData(comuneName(it.com)))+'</p>';var ce=comEntries().filter(function(x){return x.micro_bisogno_id===it.id;})[0];
 if(P.m&&ce)return '<p class="cl-com">📍 <a href="#" data-jump="com-'+esc(P.m)+'-'+esc(it.id)+'">'+esc(T.comuneSee(comuneName(P.m)))+'</a></p>';
 if(!P.m)return '<p class="cl-com">'+esc(T.comuneNoneSel)+'</p>';var c=(COMUNI||[]).filter(function(x){return x._id===P.m;})[0];var extra="";
 if(c&&c._raw){var r=c._raw,hit=null;Object.keys(r).forEach(function(k){var v=r[k];if(hit)return;if(v&&typeof v==="object"&&!Array.isArray(v)&&v[it.id])hit=v[it.id];
  if(Array.isArray(v))v.forEach(function(o){if(!hit&&o&&typeof o==="object"&&(o.id===it.id||o.micro_bisogno===it.id||o.micro_bisogno_id===it.id))hit=o;});});
  if(hit){var txt=typeof hit==="string"?hit:tx(hit.testo||hit.nota||hit.sintesi||hit.regola||hit.titolo);var u=typeof hit==="object"?(hit.url||(hit.fonti&&hit.fonti[0]&&hit.fonti[0].url)):null;
   extra=(txt?' '+esc(txt):'')+(u?' <a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+esc(comuneName(P.m))+' ↗</a>':'')+(hit.verificato===true?'':' <span class="cl-unv">'+T.unv+'</span>');}
  else if(r.url||r.sito){extra=' <a href="'+esc(r.url||r.sito)+'" target="_blank" rel="noopener noreferrer">'+esc(c._nome)+' ↗</a>';}}
 return '<p class="cl-com">📍 '+esc(T.comuneNote(comuneName(P.m)))+extra+'</p>';}
function svcHtml(id){var s=SVC[id];if(!s)return "";return '<a class="cl-svc" href="'+SITE+(L==="en"?s.hrefEn:s.href)+'"><span>'+T.svc+'</span><b>'+esc(s[L])+'</b><em>'+esc(s.p[L])+'</em></a>';}
function card(e,i){var it=e.it,col=faseCol(it.fase),when="";
 if(e.date){var lg=it.tl===true;
   when=(lg?'<span class="cl-lg">⚖ '+T.legal+'</span> '+T.byLegal+' ':'<span class="cl-es">'+T.est+'</span> '+T.by+' ')+'<time datetime="'+iso(e.date)+'">'+fmt(e.date)+'</time>'+
   (e.n>=0?'<span class="cl-cd">'+T.inDays(e.n)+'</span>':(lg?'<span class="cl-cd neg">'+T.ago(-e.n)+'</span>':'<span class="cl-cd">'+T.passed+'</span>'));}
 else if(e.kind==="event"){when='<span class="cl-cd">'+esc(T.evNoDate)+'</span>';}
 var href=SCHEDA?ROOT+"scheda.html?"+(L==="en"?"lang=en&":"")+"id="+encodeURIComponent(it.scheda||it.id):(it.fonti[0]?it.fonti[0].url:"");
  var ext=!SCHEDA;
 var fonti=it.fonti.length?'<ul class="cl-src">'+it.fonti.map(function(f){return '<li><a href="'+esc(f.url)+'" target="_blank" rel="noopener noreferrer">'+esc(tx(f.titolo)||f.url)+'</a></li>';}).join("")+'</ul>':'<p class="cl-src0">'+T.nosrc+'</p>';
 return '<article class="cl-card'+(e.done?" is-done":"")+'" style="--pc:'+col+';--i:'+(i%12)+'" data-key="'+esc(e.key)+'" data-id="'+esc(it.id)+'" id="v-'+esc(slug(e.key))+'">'+
 '<div class="cl-dot" aria-hidden="true"></div>'+
 '<header><span class="cl-ph">'+(it.fase?it.fase+" · ":"")+esc(faseName(it.fase))+'</span>'+(it.ver?'<span class="cl-ver" title="'+(it.vman?(L==="en"?"Verified against the official source on "+(parseD(it.dv)?fmt(parseD(it.dv)):"")+"; not yet reviewed by a professional":"Verificata sulla fonte ufficiale il "+(parseD(it.dv)?fmt(parseD(it.dv)):"")+"; non ancora riletta da un professionista"):(L==="en"?"Official source linked and checked automatically; not yet reviewed by a professional":"Fonte ufficiale collegata e controllata in automatico; non ancora riletta da un professionista"))+'">✓ '+T.ver+'</span>':'<span class="cl-unv">'+T.unv+'</span>')+(it.pro?'<span class="cl-pro">⚖ '+T.pro+'</span>':'')+(CHG[it.id]?'<span class="cl-chg">↻ '+(L==="en"?"Changed since your last visit":"Cambiata dal Suo ultimo accesso")+'</span>':'')+(parseD(it.dv)?'<span class="cl-upd">'+(L==="en"?"Updated ":"Aggiornata il ")+fmt(parseD(it.dv))+'</span>':'')+'</header>'+
 '<h3>'+esc(tx(it.titolo)||it.id)+'</h3><div class="cl-when">'+when+(e.rem&&e.n>=0&&e.rem>=TODAY?'<span class="cl-rem">🔔 '+T.remind+': '+fmt(e.rem)+'</span>':'')+'</div>'+
 (tx(it.sintesi)?'<p class="cl-sint">'+esc(tx(it.sintesi))+'</p>':'')+
 (tx(it.why)?'<div class="cl-why"><b>'+T.why+'</b><p>'+esc(tx(it.why))+'</p></div>':'')+
 (it.cs||it.com?comuneInfo(it):'')+(it.notes&&it.notes.length?'<ul class="cl-notes">'+it.notes.map(function(n){return '<li>'+esc(n)+'</li>';}).join("")+'</ul>':'')+
 '<div class="cl-foot">'+svcHtml(it.svc)+(it.partner?'<span class="cl-part">'+T.partner+': <b>'+esc(it.partner.replace(/-/g," "))+'</b></span>':'')+'</div>'+
 '<details class="cl-det"><summary>'+T.src+' ('+it.fonti.length+')</summary>'+fonti+'</details>'+
 '<div class="cl-act"><label class="cl-chk"><input type="checkbox" '+(e.done?"checked":"")+' data-done="'+esc(e.key)+'"><span>'+T.done+'</span></label>'+
 (href?'<a class="cl-link" href="'+esc(href)+'"'+(ext?' target="_blank" rel="noopener noreferrer"':'')+'>'+(ext?T.srcOpen+' ↗':T.guide+' →')+'</a>':'')+(e.date&&!e.fromEv?'<button type="button" class="cl-ics1" data-ics="'+esc(e.key)+'">📅 '+T.icsOne+'</button>':'')+'</div></article>';}

function renderRing(list){var tot=list.length,dn=list.filter(function(e){return e.done;}).length,pct=tot?Math.round(dn/tot*100):0;
 var c=2*Math.PI*52,el=$("#cl-ring");if(!el)return;
 el.innerHTML='<svg viewBox="0 0 120 120" role="img" aria-label="'+pct+'% '+T.ready+'"><circle cx="60" cy="60" r="52" class="rg-bg"/><circle cx="60" cy="60" r="52" class="rg-fg" style="stroke-dasharray:'+c+';stroke-dashoffset:'+c+'" data-off="'+(c*(1-pct/100))+'"/></svg>'+
 '<div class="rg-tx"><b data-count="'+pct+'">0</b><span>%</span><small>'+T.ready+'</small></div>';
 requestAnimationFrame(function(){requestAnimationFrame(function(){var fg=$(".rg-fg",el);if(fg)fg.style.strokeDashoffset=fg.getAttribute("data-off");});});
 countUp($("[data-count]",el));
 var s=$("#cl-stats");if(s){var by={};list.forEach(function(e){by[e.bucket]=(by[e.bucket]||0)+1;});
  s.innerHTML='<p class="cl-big"><b data-count="'+tot+'">0</b> '+T.items+'</p><p class="cl-sub">'+dn+' '+T.of+' '+tot+' · '+T.done.toLowerCase()+'</p>'+
  '<div class="cl-bk">'+["pre","past","d30","m3","y1","later","event","always"].filter(function(b){return by[b];}).map(function(b){return '<button type="button" data-bucket="'+b+'" class="cl-bkb b-'+b+(F.bucket===b?" on":"")+'"><b>'+by[b]+'</b>'+T.buckets[b]+'</button>';}).join("")+'</div>';
  countUp($("[data-count]",s));}}
function countUp(el){if(!el)return;var to=+el.getAttribute("data-count"),t0=performance.now(),dur=matchMedia("(prefers-reduced-motion: reduce)").matches?0:900;
 function f(t){var k=dur?Math.min(1,(t-t0)/dur):1;el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f);}requestAnimationFrame(f);}

function renderRiver(list){var box=$("#cl-river");if(!box)return;var arr=parseD(P.a)||TODAY,start=new Date(Math.min(arr,TODAY));start=new Date(start.getFullYear(),start.getMonth(),1);
 var N=14,W=980,Hh=170,cw=W/N,mid=92,counts=[],dots=[];
 for(var i=0;i<N;i++){counts.push(0);}
 list.forEach(function(e){if(!e.date)return;var mi=(e.date.getFullYear()-start.getFullYear())*12+e.date.getMonth()-start.getMonth();if(mi<0||mi>=N)return;counts[mi]++;dots.push({m:mi,e:e,k:counts[mi]});});
 var mx=Math.max.apply(null,counts.concat([1]));
 var top=[],bot=[];for(i=0;i<N;i++){var w=10+46*(counts[i]/mx);var x=cw*i+cw/2;top.push([x,mid-w]);bot.push([x,mid+w]);}
 function smooth(pts){var d="M"+pts[0][0]+","+pts[0][1];for(var j=1;j<pts.length;j++){var p0=pts[j-1],p1=pts[j],cx=(p0[0]+p1[0])/2;d+=" C"+cx+","+p0[1]+" "+cx+","+p1[1]+" "+p1[0]+","+p1[1];}return d;}
 var tp=[[0,top[0][1]]].concat(top).concat([[W,top[N-1][1]]]),bp=[[W,bot[N-1][1]]].concat(bot.slice().reverse()).concat([[0,bot[0][1]]]);
 var path=smooth(tp)+" L"+bp[0][0]+","+bp[0][1]+smooth(bp).replace(/^M[^ ]+/,"")+" Z";
 var g='<defs><linearGradient id="rvg" x1="0" x2="1"><stop offset="0" stop-color="#C9A66B" stop-opacity=".55"/><stop offset=".5" stop-color="#5E8C7A" stop-opacity=".55"/><stop offset="1" stop-color="#4F6D8F" stop-opacity=".55"/></linearGradient></defs>';
 var svg='<svg viewBox="0 0 '+W+' '+Hh+'" class="rv-svg" role="group" aria-label="'+T.river+'">'+g+'<path class="rv-path" d="'+path+'" fill="url(#rvg)"/>';
 var flow="";for(i=0;i<3;i++){flow+='<path class="rv-flow" style="animation-delay:'+(-i*2.2)+'s" d="'+smooth(top.map(function(p,j){return [p[0],(p[1]+bot[j][1])/2+(i-1)*8];}))+'"/>';}svg+=flow;
 dots.forEach(function(o){var x=cw*o.m+cw/2+((o.k%5)-2)*9,y=mid+((Math.floor(o.k/5)%5)-2)*10+(o.k%2?4:-4);svg+='<a href="#v-'+slug(o.e.key)+'" class="rv-dot'+(o.e.done?" dn":"")+'"><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="5" fill="'+faseCol(o.e.it.fase)+'"><title>'+esc(tx(o.e.it.titolo))+' · '+fmt(o.e.date)+'</title></circle></a>';});
 for(i=0;i<N;i++){var md=new Date(start.getFullYear(),start.getMonth()+i,1);svg+='<a href="#m-'+md.getFullYear()+'-'+(md.getMonth()+1)+'" class="rv-m"><text x="'+(cw*i+cw/2)+'" y="'+(Hh-8)+'" text-anchor="middle">'+T.months[md.getMonth()]+(md.getMonth()===0||i===0?" "+String(md.getFullYear()).slice(2):"")+'</text>'+(counts[i]?'<text x="'+(cw*i+cw/2)+'" y="18" text-anchor="middle" class="rv-n">'+counts[i]+'</text>':'')+'</a>';}
 function xOf(d){var mi=(d.getFullYear()-start.getFullYear())*12+d.getMonth()-start.getMonth();var dim=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();return cw*mi+cw*((d.getDate()-.5)/dim);}
 [[TODAY,T.today,"rv-today"],[arr,T.arrival,"rv-arr"]].forEach(function(m){var x=xOf(m[0]);if(x<0||x>W)return;svg+='<g class="'+m[2]+'"><line x1="'+x+'" x2="'+x+'" y1="26" y2="'+(Hh-26)+'"/><text x="'+(x+4)+'" y="36">'+m[1]+'</text></g>';});
 svg+='</svg>';box.innerHTML='<div class="rv-scroll">'+svg+'</div>';}

function renderList(list){var box=$("#cl-list");var vis=list.filter(passes);if(!vis.length){box.innerHTML='<p class="cl-empty">'+T.empty+'</p>';return;}
 var html="",i=0;
 if(F.view==="phase"){for(var f=0;f<=12;f++){var g=vis.filter(function(e){return e.it.fase===f;});if(!g.length)continue;
   html+='<section class="cl-grp"><h2 class="cl-gh" style="--pc:'+faseCol(f)+'"><span>'+(f||"")+'</span>'+esc(faseName(f))+' <small>'+g.length+'</small></h2>'+g.map(function(e){return card(e,i++);}).join("")+'</section>';}}
 else{var dated=vis.filter(function(e){return e.date;}),groups=[],cur=null;
  [["pre","→"],["past","?"]].forEach(function(bk){var pl=dated.filter(function(e){return e.n<0&&e.bucket===bk[0];});if(pl.length)html+='<section class="cl-grp"><h2 class="cl-gh past"><span>'+bk[1]+'</span>'+T.buckets[bk[0]]+' <small>'+pl.length+'</small></h2>'+pl.map(function(e){return card(e,i++);}).join("")+'</section>';});
  dated.filter(function(e){return e.n>=0;}).forEach(function(e){var k=e.date.getFullYear()+"-"+(e.date.getMonth()+1);if(!cur||cur.k!==k){cur={k:k,d:e.date,items:[]};groups.push(cur);}cur.items.push(e);});
  groups.forEach(function(g){html+='<section class="cl-grp" id="m-'+g.k+'"><h2 class="cl-gh"><span>'+T.months[g.d.getMonth()]+'</span>'+T.monthsL[g.d.getMonth()]+' '+g.d.getFullYear()+' <small>'+g.items.length+'</small></h2>'+
   '<div class="cl-phs">'+uniq(g.items.map(function(e){return e.it.fase;})).map(function(f){return '<i style="background:'+faseCol(f)+'" title="'+esc(faseName(f))+'"></i>';}).join("")+'</div>'+g.items.map(function(e){return card(e,i++);}).join("")+'</section>';});
  var ev=vis.filter(function(e){return e.kind==="event";});if(ev.length){var byE={};ev.forEach(function(e){(byE[e.evt]=byE[e.evt]||[]).push(e);});
   Object.keys(byE).forEach(function(k){html+='<section class="cl-grp"><h2 class="cl-gh ev"><span>✦</span>'+esc(evLabel(k))+' <small>'+byE[k].length+'</small></h2>'+byE[k].map(function(e){return card(e,i++);}).join("")+'</section>';});}
  var al=vis.filter(function(e){return e.kind==="always";});if(al.length)html+='<section class="cl-grp"><h2 class="cl-gh al"><span>i</span>'+T.buckets.always+' <small>'+al.length+'</small></h2>'+al.map(function(e){return card(e,i++);}).join("")+'</section>';}
 box.innerHTML=html;reveal();}
function uniq(a){return a.filter(function(x,i){return a.indexOf(x)===i;});}
var EVB={"it":{"acquisto-barca":"acquisto di una barca","acquisto-casa":"acquisto di una casa","acquisto-casa-firenze":"acquisto di una casa a Firenze","acquisto-casale":"acquisto di un casale","acquisto-drone":"acquisto di un drone","acquisto-immobile-storico":"acquisto di un immobile storico","acquisto-immobile-vincolato":"acquisto di un immobile vincolato","acquisto-terreno":"acquisto di un terreno","affitto-turistico":"affitto turistico","anniversario-contratto":"anniversario del contratto d'affitto","apertura-impresa":"apertura di un'impresa","arrivo":"arrivo in Italia","arrivo-con-visto-nomade":"arrivo con il visto per nomadi digitali","arrivo-ospiti":"arrivo di ospiti","assunzione-domestico":"assunzione di un lavoratore domestico","avviso-tari":"arriva l'avviso TARI","cambio-residenza":"cambio di residenza","cessazione-attivita":"chiusura dell'attività","compromesso":"firma del compromesso","compromesso-terreno-agricolo":"compromesso per un terreno agricolo","crisi-coppia":"crisi di coppia","decreto-cittadinanza":"decreto di cittadinanza","donazione-culturale":"donazione di un bene culturale","esportazione-opera":"esportazione di un'opera","estate":"estate","fine-lavori":"fine dei lavori","fine-studi":"fine degli studi","firma-compromesso":"firma del compromesso","firma-contratto-affitto":"firma del contratto d'affitto","gravidanza":"gravidanza","impianto-vigna":"impianto di una vigna","inizio-attivita":"inizio di un'attività","inizio-lavori":"inizio dei lavori","lasciare-casa":"quando si lascia la casa","lavori-energia":"lavori di risparmio energetico","lavori-immobile-vincolato":"lavori su un immobile vincolato","lavori-terreno":"lavori sul terreno","lavori-tetto":"lavori al tetto","lutto":"lutto","malattia-grave":"malattia grave","matrimonio":"matrimonio","nascita-figlio":"nascita di un figlio","notifica-multa":"notifica di una multa","nuova-casa":"nuova casa","ospitare-straniero":"ospitare uno straniero","partenza-definitiva":"partenza definitiva","partenza-lunga":"assenza lunga","perdita-lavoro":"perdita del lavoro","primo-anno-residenza":"primo anno di residenza","primo-contratto-studente":"primo contratto da studente","primo-ospite":"primo ospite","progetto-agriturismo":"progetto di agriturismo","proposta-acquisto":"proposta d'acquisto","raccolta-tartufi":"raccolta di tartufi","residenza-ottenuta":"residenza ottenuta","ricerca-casa":"ricerca della casa","richiesta-esistenza-in-vita":"richiesta di esistenza in vita","ricongiungimento-familiare":"ricongiungimento familiare","rinnovo-permesso":"rinnovo del permesso","ristrutturazione":"ristrutturazione","rogito":"rogito","scadenza-assicurazione-auto":"scadenza dell'assicurazione auto","scadenza-bollo":"scadenza del bollo auto","scadenza-patente":"scadenza della patente","scadenza-permesso":"scadenza del permesso","scadenza-polizza-sanitaria":"scadenza della polizza sanitaria","scadenza-revisione":"scadenza della revisione auto","stagione-funghi":"stagione dei funghi","successione":"successione","taglio-legna":"taglio della legna","trasferimento-bene-culturale":"trasferimento di un bene culturale","trasloco":"trasloco","trasloco-opere":"trasloco di opere d'arte","trust":"istituzione di un trust","unione-civile":"unione civile","vendita-casa":"vendita della casa","viaggio-estero":"viaggio all'estero","viaggio-extra-ue":"viaggio fuori dall'UE","inizio-lavoro-remoto-italia":"inizio del lavoro da remoto dall’Italia","malattia-lavoratore":"malattia da lavoratore dipendente","diniego-visto-permesso":"diniego di un visto o di un permesso","furto-smarrimento-documenti":"furto o smarrimento di documenti","mancato-pagamento-stipendio":"stipendio o TFR non pagato","richiesta-contrassegno-disabili":"richiesta del contrassegno disabili","controversia-civile":"una lite civile","contratto-ricerca-italia":"contratto di ricerca in Italia","incidente-stradale":"incidente stradale","trasferimento-intra-ue":"trasferimento da un altro Paese UE","rientro-in-italia":"rientro in Italia","cure-mediche-italia":"cure mediche in Italia","non-autosufficienza-familiare":"un familiare non autosufficiente","notifica-atto-fiscale":"notifica di un atto fiscale"},"en":{"acquisto-barca":"buying a boat","acquisto-casa":"buying a home","acquisto-casa-firenze":"buying a home in Florence","acquisto-casale":"buying a farmhouse","acquisto-drone":"buying a drone","acquisto-immobile-storico":"buying a historic property","acquisto-immobile-vincolato":"buying a listed property","acquisto-terreno":"buying land","affitto-turistico":"short-term tourist letting","anniversario-contratto":"lease anniversary","apertura-impresa":"starting a business","arrivo":"arriving in Italy","arrivo-con-visto-nomade":"arriving on a digital nomad visa","arrivo-ospiti":"guests arriving","assunzione-domestico":"hiring a domestic worker","avviso-tari":"a TARI waste-tax notice arrives","cambio-residenza":"changing your registered residence","cessazione-attivita":"closing your business","compromesso":"signing the preliminary contract","compromesso-terreno-agricolo":"preliminary contract for farmland","crisi-coppia":"relationship breakdown","decreto-cittadinanza":"citizenship decree","donazione-culturale":"donating a cultural asset","esportazione-opera":"exporting a work of art","estate":"summer","fine-lavori":"end of the works","fine-studi":"end of studies","firma-compromesso":"signing the preliminary contract","firma-contratto-affitto":"signing a lease","gravidanza":"pregnancy","impianto-vigna":"planting a vineyard","inizio-attivita":"starting a business activity","inizio-lavori":"start of the works","lasciare-casa":"moving out","lavori-energia":"energy-saving works","lavori-immobile-vincolato":"works on a listed property","lavori-terreno":"works on your land","lavori-tetto":"roof works","lutto":"bereavement","malattia-grave":"serious illness","matrimonio":"marriage","nascita-figlio":"birth of a child","notifica-multa":"a fine is served","nuova-casa":"moving into a new home","ospitare-straniero":"hosting a foreign guest","partenza-definitiva":"leaving Italy for good","partenza-lunga":"a long absence","perdita-lavoro":"losing your job","primo-anno-residenza":"first year of residence","primo-contratto-studente":"first student lease","primo-ospite":"first guest","progetto-agriturismo":"planning a farm stay (agriturismo)","proposta-acquisto":"making a purchase offer","raccolta-tartufi":"truffle gathering","residenza-ottenuta":"once residence is registered","ricerca-casa":"looking for a home","richiesta-esistenza-in-vita":"a proof-of-life request arrives","ricongiungimento-familiare":"family reunification","rinnovo-permesso":"renewing a residence permit","ristrutturazione":"renovation","rogito":"signing the final deed","scadenza-assicurazione-auto":"car insurance expiry","scadenza-bollo":"car tax due date","scadenza-patente":"driving licence expiry","scadenza-permesso":"residence permit expiry","scadenza-polizza-sanitaria":"health insurance expiry","scadenza-revisione":"car inspection due date","stagione-funghi":"mushroom season","successione":"inheritance","taglio-legna":"cutting firewood","trasferimento-bene-culturale":"transferring a cultural asset","trasloco":"moving house","trasloco-opere":"moving artworks","trust":"setting up a trust","unione-civile":"civil union","vendita-casa":"selling a home","viaggio-estero":"travelling abroad","viaggio-extra-ue":"travelling outside the EU","inizio-lavoro-remoto-italia":"starting remote work from Italy","malattia-lavoratore":"sick leave as an employee","diniego-visto-permesso":"refusal of a visa or permit","furto-smarrimento-documenti":"theft or loss of documents","mancato-pagamento-stipendio":"unpaid salary or severance","richiesta-contrassegno-disabili":"applying for a disabled parking permit","controversia-civile":"a civil dispute","contratto-ricerca-italia":"research position in Italy","incidente-stradale":"road accident","trasferimento-intra-ue":"moving from another EU country","rientro-in-italia":"returning to Italy","cure-mediche-italia":"medical treatment in Italy","non-autosufficienza-familiare":"a relative who needs long-term care","notifica-atto-fiscale":"service of a tax notice"}};
var SCEN={"04-30: 1ª rata acconto TARI":"04-30: TARI first advance instalment","07-31: 2ª rata acconto TARI":"07-31: TARI second advance instalment","12-02: saldo TARI":"12-02: TARI (waste tax) balance payment","+20 giorni dal trasloco: dichiarazione di residenza":"+20 days from moving: residence declaration","11-01: inizio periodo critico qualità dell'aria":"11-01: start of the critical air-quality period","03-31: fine periodo critico":"03-31: end of the critical period","11-01: inizio divieto abbruciamenti (qualità aria)":"11-01: start of the ban on burning garden waste (air quality)","03-31: fine divieto (qualità aria)":"03-31: end of the ban (air quality)","07-01: inizio periodo rischio incendi (base, la Regione può anticipare)":"07-01: start of the wildfire-risk period (standard dates, the Region may bring it forward)","08-31: fine periodo base rischio incendi":"08-31: end of the standard wildfire-risk period","06-16: acconto IMU":"06-16: IMU first instalment","12-16: saldo IMU":"12-16: IMU balance payment","03-04: apertura iscrizioni nidi (date 2026)":"03-04: nursery enrolment opens (2026 dates)","03-24: chiusura medi e grandi (2026)":"03-24: closing date, middle and older groups (2026)","06-04: chiusura piccoli (2026)":"06-04: closing date, youngest group (2026)","+90 giorni dall'ingresso in casa: denuncia di inizio utenza":"+90 days from moving into the home: start-of-occupancy declaration","02-27: apertura iscrizioni (date 2026)":"02-27: enrolment opens (2026 dates)","03-31: chiusura medi e grandi (2026)":"03-31: closing date, middle and older groups (2026)","04-30: chiusura piccoli (2026)":"04-30: closing date, youngest group (2026)","04-02: apertura gruppo A (date 2026)":"04-02: group A opens (2026 dates)","04-30: chiusura gruppo A":"04-30: group A closes","07-01: apertura gruppo B":"07-01: group B opens","08-16: chiusura gruppo B":"08-16: group B closes","12-31: scadenza dei permessi e degli abbonamenti annuali":"12-31: annual permits and season passes expire","02-28: essere in regola con la TARI dell'anno prima per lo sconto ecobonus":"02-28: be up to date with last year's TARI to get the recycling discount","12-31: azzeramento punti ecobonus":"12-31: recycling points are reset","06-30: 1ª rata TARI (2026)":"06-30: TARI first instalment (2026)","12-02: 2ª rata TARI (2026)":"12-02: TARI second instalment (2026)","04-01: inizio ZTL estiva (2026)":"04-01: summer ZTL starts (2026)","10-31: fine ZTL estiva (2026)":"10-31: summer ZTL ends (2026)","+90 giorni dall'ingresso in casa: dichiarazione TARI":"+90 days from moving into the home: TARI declaration","12-31: ritiro kit TARIC (2026)":"12-31: collect the TARIC kit (2026)","01-01: avvio TARIC (2027)":"01-01: TARIC starts (2027)","03-16: apertura iscrizioni nidi (date 2026)":"03-16: nursery enrolment opens (2026 dates)","04-16: chiusura iscrizioni (2026)":"04-16: enrolment closes (2026)","05-01: inizio orario estivo ZTL":"05-01: summer ZTL hours start","10-01: inizio orario invernale ZTL":"10-01: winter ZTL hours start","+90 giorni dall'inizio dell'utenza: dichiarazione TARI":"+90 days from the start of the utility: TARI declaration","12-09: avvio della nuova ZTL e dell'area pedonale (2026)":"12-09: new ZTL and pedestrian area start (2026)","04-01: apertura iscrizioni nidi (date 2026)":"04-01: nursery enrolment opens (2026 dates)","04-30: chiusura iscrizioni (2026)":"04-30: enrolment closes (2026)","+90 giorni: dichiarazione iniziale TARI dall'inizio di possesso o detenzione":"+90 days initial TARI declaration from the start of ownership or occupancy","04-04: apertura iscrizioni (edizione 2026)":"04-04: enrolment opens (2026 edition)","04-26: chiusura iscrizioni (edizione 2026)":"04-26: enrolment closes (2026 edition)","02-17: apertura iscrizioni nidi (date 2026)":"02-17: nursery enrolment opens (2026 dates)","03-26: chiusura iscrizioni (2026)":"03-26: enrolment closes (2026)","04-01: apertura mese delle domande nido (aprile, ogni anno)":"04-01: nursery application month opens (April, every year)","07-16: 1° acconto TARI":"07-16: TARI first instalment","09-16: 2° acconto TARI":"09-16: TARI second instalment","03-10: apertura iscrizioni nidi (date 2026)":"03-10: nursery enrolment opens (2026 dates)","04-10: chiusura iscrizioni (2026)":"04-10: enrolment closes (2026)","06-30: 1ª rata o rata unica acconto TARI (2026)":"06-30: TARI first or single advance instalment (2026)","08-31: 2ª rata acconto TARI (2026)":"08-31: TARI second advance instalment (2026)","10-31: 3ª rata acconto TARI (2026)":"10-31: TARI third advance instalment (2026)","12-01: saldo TARI (2026)":"12-01: TARI balance payment (2026)","04-30: chiusura medi e grandi (2026)":"04-30: closing date, middle and older groups (2026)","04-01: inizio divieto di sosta a varchi accesi (Barberino Val d'Elsa)":"04-01: parking ban starts while the gates are on (Barberino Val d'Elsa)","10-31: fine":"10-31: end","12-16: saldo TARI 2026":"12-16: TARI balance payment 2026","12-13: chiusura iscrizioni indicata dalla pagina (2026)":"12-13: enrolment closing date shown on the page (2026)","05-16: 1° acconto TARI":"05-16: TARI first instalment","07-15: 1ª rata acconto TARI (2026)":"07-15: TARI first advance instalment (2026)","09-15: 2ª rata":"09-15: second instalment","11-15: 3ª rata":"11-15: third instalment","03-27: apertura iscrizioni nido (date 2026)":"03-27: nursery enrolment opens (2026 dates)","06-16: inizio orario estivo ZTL via Roma":"06-16: summer ZTL hours start, via Roma","09-15: inizio orario invernale ZTL via Roma":"09-15: winter ZTL hours start, via Roma","03-31: scadenza proroga dei permessi dell'anno precedente (edizione 2026)":"03-31: end of the extension of last year's permits (2026 edition)","12-23: ultimo sportello straordinario Alia sulla fatturazione TARIC (edizione 2026)":"12-23: last extra Alia help desk on TARIC billing (2026 edition)","03-15: scadenza domanda online nidi (ogni anno)":"03-15: online nursery application deadline (every year)","06-30: prima rata TARI (2026, posticipata dal 31 maggio)":"06-30: TARI first instalment (2026, postponed from 31 May)","09-30: seconda rata TARI e termine agevolazioni":"09-30: TARI second instalment and end of reduced-rate applications","12-31: saldo TARI":"12-31: TARI (waste tax) balance payment","01-15: fine riconferma o rinuncia per l'anno educativo successivo (ore 12, edizione 2027)":"01-15: deadline to confirm or give up the place for the next school year (12 noon, 2027 edition)","04-30: acconto TARI":"04-30: TARI advance payment","01-29: chiusura iscrizioni nidi comunali (edizione 2027/28)":"01-29: municipal nursery enrolment closes (2027/28 edition)","12-31: rinnovo permessi ZTL e sosta per l'anno successivo":"12-31: renew ZTL and parking permits for next year","12-31: rinnovo permessi sosta residenti":"12-31: renew resident parking permits","04-16: primo acconto TARI":"04-16: TARI first instalment","09-16: secondo acconto TARI":"09-16: TARI second instalment","12-16: saldo TARI":"12-16: TARI (waste tax) balance payment","12-02: conguaglio TARI (2026, secondo la stampa locale)":"12-02: TARI adjustment (2026, according to local press)","12-31: pagamento tariffa annuale contrassegno ZTL/ZSC":"12-31: annual fee payment for the ZTL/ZSC permit","12-31: seconda rata TARI (2026)":"12-31: TARI second instalment (2026)","03-01: terza rata TARI (edizione 2027)":"03-01: TARI third instalment (2027 edition)","02-28: rinnovo annuale permessi ZTL (secondo avviso 2025, non verificato per il 2027)":"02-28: annual ZTL permit renewal (according to a 2025 notice, not verified for 2027)","06-30: scadenza dichiarazione TARI per l'anno precedente":"06-30: TARI declaration deadline for the previous year","06-30: dichiarazione TARI (anno successivo all'inizio dell'utenza, secondo la scheda del Comune)":"06-30: TARI declaration (year after the utility starts, according to the Municipality's page)","07-31: TARI 2026, 1ª rata":"07-31: TARI 2026, first instalment","09-30: TARI 2026, 2ª rata":"09-30: TARI 2026, second instalment","11-30: TARI 2026, 3ª rata":"11-30: TARI 2026, third instalment","06-30: termine della dichiarazione TARI (anno successivo all'inizio)":"06-30: TARI declaration deadline (year after it starts)","03-31: ultima data per domande «fuori bando» 2026/2027":"03-31: last date for late applications 2026/2027","12-31: scadenza dei permessi ZTL permanenti (ogni anno)":"12-31: permanent ZTL permits expire (every year)","12-02: saldo TARI 2026":"12-02: TARI balance payment 2026","04-24: scadenza domande nido 2026/2027 (già passata)":"04-24: nursery application deadline 2026/2027 (already passed)","10-31: termine richieste di riduzione TARI 2026 (già passato)":"10-31: deadline for TARI 2026 reduction requests (already passed)","04-21: scadenza bando nidi 2026/2027 (già passata)":"04-21: nursery call deadline 2026/2027 (already passed)","04-30: scadenza domande nido 2026/2027 (già passata)":"04-30: nursery application deadline 2026/2027 (already passed)","06-01: inizio ZTL estiva (21-05)":"06-01: summer ZTL starts (21:00-05:00)","09-15: fine ZTL estiva":"09-15: summer ZTL ends","05-31: 1ª rata acconto TARI 2026 (rinviata)":"05-31: TARI 2026 first advance instalment (postponed)","07-31: 2ª rata acconto TARI 2026":"07-31: TARI 2026 second advance instalment","04-30: scadenza iscrizioni nidi 2026/2027 (già passata)":"04-30: nursery enrolment deadline 2026/2027 (already passed)","05-01: inizio ZTL tutti i giorni":"05-01: daily ZTL starts","09-30: fine ZTL tutti i giorni":"09-30: daily ZTL ends","05-09: inizio sosta a pagamento 2026":"05-09: paid parking starts 2026","10-15: fine sosta a pagamento 2026":"10-15: paid parking ends 2026","05-31: TARI, 1ª rata (33%) secondo il regolamento":"05-31: TARI, first instalment (33%) under the local rules","09-30: TARI, 2ª rata (33%)":"09-30: TARI, second instalment (33%)","12-02: TARI, 3ª rata (34%)":"12-02: TARI, third instalment (34%)","03-15: scadenza domande nido 2026/2027 (già passata)":"03-15: nursery application deadline 2026/2027 (already passed)","05-30: scadenza bando nidi Casentino 2026/2027 (già passata)":"05-30: Casentino nursery call deadline 2026/2027 (already passed)","05-30: ISEE per la retta agevolata dei nidi (anno educativo 2026/2027, già passata)":"05-30: ISEE for reduced nursery fees (school year 2026/2027, already passed)"};
function evLabel(k){var b=EVB[L][k];return T.evLabels[k]||(b?b.replace(/^./,function(c){return c.toUpperCase();}):"")||k.replace(/-/g," ").replace(/^./,function(c){return c.toUpperCase();});}
var io=null;function reveal(){var cards=$$(".cl-card");if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches){cards.forEach(function(c){c.classList.add("in");});return;}
 if(io)io.disconnect();io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target);}});},{rootMargin:"0px 0px -8% 0px"});cards.forEach(function(c){io.observe(c);});}

function renderTier(){var el=$("#cl-tier");if(!el)return;var id=P.pat?"patrimonio":P.k.length?"famiglia":"essenziale-plus",s=SVC[id];
 el.innerHTML='<span class="eyebrow">'+T.tier+'</span><a href="'+SITE+(L==="en"?s.hrefEn:s.href)+'"><b>'+esc(s[L])+'</b> · '+esc(s.p[L])+'</a><small>'+T.tierNote+'</small>';}
function renderPhaseChips(list){var el=$("#cl-fasi");if(!el)return;var cnt={};list.forEach(function(e){cnt[e.it.fase]=(cnt[e.it.fase]||0)+1;});
 el.innerHTML='<button type="button" data-fase="all" class="'+(F.fase==="all"?"on":"")+'">'+T.all+' <b>'+list.length+'</b></button>'+T.fasi.map(function(n,i){var f=i+1;if(!cnt[f])return "";return '<button type="button" data-fase="'+f+'" style="--pc:'+PH_COL[i]+'" class="'+(F.fase===String(f)?"on":"")+'"><i></i>'+esc(n)+' <b>'+cnt[f]+'</b></button>';}).join("");}

function syncCalendarMonths(){
 $$("[data-cl-month-anchor]").forEach(function(x){x.remove();});
 $$("#cl-list .cl-card").forEach(function(c){
   var time=$("time[datetime]",c);
   if(!time)return;
   var parts=time.getAttribute("datetime").split("-");
   var id="m-"+Number(parts[0])+"-"+Number(parts[1]);
   if(!document.getElementById(id)){
     var a=document.createElement("span");a.id=id;a.setAttribute("data-cl-month-anchor","1");
     c.parentNode.insertBefore(a,c);
   }
 });
 $$("#cl-river a.rv-m").forEach(function(a){
   var orig=a.getAttribute("data-month");
   if(!orig){orig=a.getAttribute("href");a.setAttribute("data-month",orig);}
   a.setAttribute("href",document.getElementById(orig.slice(1))?orig:"#cl-list");
 });
}
function render(){ALL=compute();renderRing(ALL);renderRiver(ALL);renderPhaseChips(ALL);renderList(ALL);renderTier();syncCalendarMonths();
 var di=$("#cl-datainfo");if(di){var nch=Object.keys(CHG).length;di.textContent=(DEMO?T.demo:T.dataInfo(DATA.length,DATA.filter(function(x){return x.ver;}).length))+(nch?(L==="en"?" "+nch+" changed since your last visit (marked ↻).":" "+nch+" cambiate dal Suo ultimo accesso (segnate ↻)."):"");di.classList.toggle("demo",DEMO);}
 var xn=$("#cl-exnote");if(xn){xn.hidden=!EX;xn.textContent=T.exNote;}}
function savable(){var o=JSON.parse(JSON.stringify(P)),ev={};Object.keys(o.ev||{}).forEach(function(k){if(!sensEv(k))ev[k]=o.ev[k];});o.ev=ev;return o;}
function persist(){var st=$("#cl-status");if(!REM)return;if(EX){if(st)st.textContent=T.remWait;return;}try{localStorage.setItem(LS_R,"1");}catch(x){}ls(LS_P,savable());ls(LS_D,DONE);saveSeen();LEGACY=false;legacyBox();if(st)st.textContent=T.remOn;}
function wipe(){PENDING=null;LEGACY=false;try{Object.keys(localStorage).filter(function(k){return k.indexOf("nostos_")===0;}).forEach(function(k){localStorage.removeItem(k);});}catch(e){}
 try{if(String(window.name).indexOf("nostoscal:")===0)window.name="";}catch(e){}
 DONE={};REM=false;var rc=$("#cl-rem");if(rc)rc.checked=false;legacyBox();var st=$("#cl-status");if(st)st.textContent=T.wiped;
 if(location.search){try{history.replaceState(null,"",location.pathname+location.hash);}catch(e){}}render();}
function shareURL(){var q=new URLSearchParams(toQS(P));q.delete("ev");q.delete("oggi");if(qs.get("oggi"))q.set("oggi",qs.get("oggi"));return location.origin+location.pathname+"?"+q.toString();}

/* ---------------- form ---------------- */
function fillForm(){var f=$("#cl-form");f.a.value=P.a;f.c.value=P.c;f.kids.value=P.k.join(", ");f.car.value=P.car;f.h.value=P.h;f.r.checked=P.rural;f.pet.checked=P.pet;f.w.value=P.w;f.pat.checked=P.pat;f.m.value=P.m;
 $$("[data-ev]").forEach(function(b){var k=b.getAttribute("data-ev"),on=k in P.ev;b.setAttribute("aria-pressed",on);var d=$('[data-evd="'+k+'"]');if(d){d.hidden=!on;d.querySelector("input").value=P.ev[k]||"";}});}
function readForm(){var f=$("#cl-form");P.a=parseD(f.a.value)?f.a.value:P.a;P.c=f.c.value;P.k=f.kids.value.split(/[ ,;]+/).map(function(x){return parseInt(x,10);}).filter(function(x){return x>=0&&x<30;});
 P.car=f.car.value;P.h=f.h.value;P.rural=f.r.checked;P.pet=f.pet.checked;P.w=f.w.value;P.pat=f.pat.checked;P.m=f.m.value;}
function buildEvents(){var el=$("#cl-events");if(!el)return;var evs=uniq(DATA.filter(function(x){return x.tr.tipo==="evento"&&x.tr.ev&&!sensEv(x.tr.ev);}).map(function(x){return x.tr.ev;}));
 var pref=["acquisto-casa","firma-compromesso","ricerca-casa","firma-contratto-affitto","nuova-casa","matrimonio","ricongiungimento-familiare","inizio-attivita"];evs.sort(function(a,b){var ia=pref.indexOf(a),ib=pref.indexOf(b);return (ia<0?99:ia)-(ib<0?99:ib)||a.localeCompare(b);});
 el.innerHTML=evs.map(function(k){return '<div class="cl-ev"><button type="button" data-ev="'+esc(k)+'" aria-pressed="false">✦ '+esc(evLabel(k))+'</button><label data-evd="'+esc(k)+'" hidden><span>'+T.evDate+'</span><input type="date" data-evdate="'+esc(k)+'"></label></div>';}).join("")||'<p class="cl-sub">—</p>';}
function buildComuni(){var s=$("#cl-form").m;var list=(COMUNI&&COMUNI.length?COMUNI:COMUNI_FALLBACK.map(function(n){return {_id:slug(n),_nome:n};}));COMUNI=list;
 s.innerHTML='<option value="">—</option>'+list.slice().sort(function(a,b){return a._nome.localeCompare(b._nome);}).map(function(c){return '<option value="'+esc(c._id)+'">'+esc(c._nome)+(c._entries?" ★":"")+'</option>';}).join("");}

/* ---------------- .ics ---------------- */
function icsEsc(s){return String(s||"").replace(/\\/g,"\\\\").replace(/\r?\n/g,"\\n").replace(/,/g,"\\,").replace(/;/g,"\\;");}
function fold(line){var out=[],enc=new TextEncoder(),cur="",n=0;for(var ch of line){var b=enc.encode(ch).length;if(n+b>(out.length?74:75)){out.push(cur);cur="";n=0;}cur+=ch;n+=b;}out.push(cur);return out.join("\r\n ");}
function icsFor(list){var abs=new URL(ROOT+"scheda.html?"+(L==="en"?"lang=en&":"")+"id=",location.href).href;list=list.filter(function(e){return !e.fromEv&&!SKIP_IDS[e.it.id];});
 var now=new Date(),st=now.toISOString().replace(/[-:]/g,"").replace(/\.\d+/,"");
 var L1=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Nostos Tuscany//Calendario personale anteprima//"+L.toUpperCase(),"CALSCALE:GREGORIAN","METHOD:PUBLISH","X-WR-CALNAME:"+icsEsc(T.calName)];
 list.forEach(function(e){if(!e.date)return;var it=e.it,d=iso(e.date).replace(/-/g,""),d2=iso(addD(e.date,1)).replace(/-/g,""),url=SCHEDA?abs+encodeURIComponent(it.scheda||it.id):(it.fonti[0]?it.fonti[0].url:"");
   var desc=[it.tl===true?"":T.icsEst,tx(it.sintesi),tx(it.why)?T.why+": "+tx(it.why):"",it.pro?T.pro:"",it.ver?"":"("+T.unv+")",T.src+": "+(it.fonti.map(function(f){return f.url;}).join(" ")||T.nosrc),url,T.icsDesc].filter(Boolean).join("\n");
  L1.push.apply(L1,["BEGIN:VEVENT","UID:"+it.id+"-"+d+"@nostos-tuscany.preview","DTSTAMP:"+st,"DTSTART;VALUE=DATE:"+d,"DTEND;VALUE=DATE:"+d2,"SUMMARY:"+icsEsc((it.ver?"":"[!] ")+tx(it.titolo)),"DESCRIPTION:"+icsEsc(desc),].concat(url?["URL:"+url]:[]).concat(["CATEGORIES:"+icsEsc(faseName(it.fase)),"TRANSP:TRANSPARENT"]));
  var ant=Math.max(0,Math.round((e.ant!=null?e.ant:it.tr.ant)||0));L1.push("BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:"+icsEsc(tx(it.titolo)),"TRIGGER:-P"+ant+"D","END:VALARM");
  if(ant>1)L1.push("BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:"+icsEsc(tx(it.titolo)),"TRIGGER:-P1D","END:VALARM");
  L1.push("END:VEVENT");});
 L1.push("END:VCALENDAR");return L1.map(fold).join("\r\n")+"\r\n";}
function download(name,text){var b=new Blob([text],{type:"text/calendar;charset=utf-8"}),u=URL.createObjectURL(b),a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(u);a.remove();},500);}
window.NostosCal={ics:function(){return icsFor(ALL.filter(function(e){return e.date&&!e.done&&e.n>=0;}));},state:function(){return {evIds:ALL.filter(function(e){return e.fromEv;}).map(function(e){return e.it.id;}),n:ALL.length,demo:DEMO,data:DATA.length,profile:P,scheda:SCHEDA,ex:EX,rem:REM};},share:shareURL};

/* ---------------- eventi UI ---------------- */
function bind(){var f=$("#cl-form");
 f.addEventListener("change",function(e){if(e.target.hasAttribute("data-evdate")){P.ev[e.target.getAttribute("data-evdate")]=e.target.value||"";EX=false;render();persist();return;}readForm();EX=false;render();persist();});
  f.addEventListener("submit",function(e){e.preventDefault();readForm();EX=false;render();persist();var t=$("#cl-tl");if(t)t.scrollIntoView({behavior:"smooth"});});
 document.addEventListener("click",function(e){var b;
  if((b=e.target.closest("[data-ev]"))){var k=b.getAttribute("data-ev");if(k in P.ev)delete P.ev[k];else P.ev[k]="";EX=false;fillForm();render();persist();return;}
  if((b=e.target.closest("[data-jump]"))){e.preventDefault();var tg=document.querySelector('[data-id="'+b.getAttribute("data-jump")+'"]');if(tg){tg.classList.add("in");tg.scrollIntoView({behavior:"smooth",block:"center"});tg.classList.add("flash");setTimeout(function(){tg.classList.remove("flash");},1600);}return;}
  if((b=e.target.closest("[data-fase]"))){F.fase=b.getAttribute("data-fase");render();return;}
  if((b=e.target.closest("[data-bucket]"))){var v=b.getAttribute("data-bucket");F.bucket=F.bucket===v?"all":v;render();var t=$("#cl-tl");if(t)t.scrollIntoView({behavior:"smooth"});return;}
  if((b=e.target.closest("[data-view]"))){F.view=b.getAttribute("data-view");$$("[data-view]").forEach(function(x){x.setAttribute("aria-pressed",x===b);});renderList(ALL);return;}
  if((b=e.target.closest("[data-preset]"))){var p=PRESETS[+b.getAttribute("data-preset")];P=JSON.parse(JSON.stringify(p.p));EX=true;F.fase="all";F.bucket="all";fillForm();render();$$("[data-preset]").forEach(function(x){x.setAttribute("aria-pressed",x===b);});var t2=$("#cl-dash");if(t2)t2.scrollIntoView({behavior:"smooth"});return;}
  if((b=e.target.closest("[data-ics]"))){var key=b.getAttribute("data-ics"),en=ALL.filter(function(x){return x.key===key;});if(confirm(T.icsWarn))download("nostos-"+slug(key)+".ics",icsFor(en));return;}
  if(e.target.closest("#cl-ics")){var l=ALL.filter(function(x){return x.date&&!x.done&&x.n>=0;});l=l.filter(function(x){return !x.fromEv;});if(!l.length){alert(T.noDated);return;}if(confirm(T.icsWarn))download("nostos-calendario-toscana.ics",icsFor(l));return;}
  if(e.target.closest("#cl-print")){$$(".cl-det").forEach(function(d){d.open=true;});window.print();return;}
  if(e.target.closest("#cl-reset")){DONE={};if(REM&&!EX)ls(LS_D,DONE);render();return;}
   if(e.target.closest("#cl-wipe")){wipe();return;}
   if((b=e.target.closest("#cl-share"))){var bx=$("#cl-sharebox");if(bx){bx.hidden=false;$("#cl-sharewarn").textContent=T.shareWarn;$("#cl-shareurl").value=shareURL();$("#cl-shareurl").focus();$("#cl-shareurl").select();}return;}
   if((b=e.target.closest("#cl-sharecopy"))){var u0=$("#cl-shareurl").value;var ok0=function(){b.textContent="✓ "+T.copied;setTimeout(function(){b.textContent=T.shareCopy;},1800);};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u0).then(ok0,function(){$("#cl-shareurl").select();});else{$("#cl-shareurl").select();}return;}
  
 });
 document.addEventListener("change",function(e){var c=e.target.closest("[data-done]");if(c){var k=c.getAttribute("data-done");if(c.checked)DONE[k]=1;else{delete DONE[k];delete DONE[k.split("@")[0]];}persist();
  var cardEl=c.closest(".cl-card");if(cardEl)cardEl.classList.toggle("is-done",c.checked);ALL.forEach(function(x){if(x.key===k)x.done=c.checked;});renderRing(ALL);renderRiver(ALL);if(F.hideDone)renderList(ALL);syncCalendarMonths();return;}
  if(e.target.id==="cl-rem"){REM=e.target.checked;if(REM)persist();else{try{localStorage.removeItem(LS_P);localStorage.removeItem(LS_D);localStorage.removeItem(LS_R);localStorage.removeItem(LS_S);}catch(x){}CHG={};LEGACY=false;legacyBox();var st=$("#cl-status");if(st)st.textContent=T.wiped;}return;}
   if(e.target.id==="cl-pro"){F.pro=e.target.checked;renderList(ALL);}if(e.target.id==="cl-unvf"){F.unv=e.target.checked;renderList(ALL);}if(e.target.id==="cl-hide"){F.hideDone=e.target.checked;renderList(ALL);}});
  var q=$("#cl-q");if(q)q.addEventListener("input",function(){F.q=q.value.trim();renderList(ALL);});}

/* ---------------- profili di esempio (date relative a oggi) ---------------- */
function rel(n){return iso(addD(TODAY,n));}
var PRESETS=[
 {it:"Famiglia americana a Firenze con 2 figli",en:"American family in Florence with 2 children",p:{a:rel(-40),c:"extra-ue",k:[7,11],car:"no",h:"affitto",rural:false,pet:false,w:"dipendente-remoto",pat:true,m:"firenze",ev:{}}},
 {it:"Founder tedesco remote in Chianti",en:"German remote founder in Chianti",p:{a:rel(21),c:"ue",k:[],car:"estera",h:"affitto",rural:true,pet:false,w:"imprenditore",pat:true,m:"greve-in-chianti",ev:{}}},
 {it:"Pensionati olandesi in Maremma con cane",en:"Dutch retirees in Maremma with a dog",p:{a:rel(-150),c:"ue",k:[],car:"estera",h:"proprieta",rural:true,pet:true,w:"pensionato",pat:true,m:"castiglione-della-pescaia",ev:{}}},
 {it:"Coppia britannica che compra casa a Lucca",en:"British couple buying a home in Lucca",p:{a:rel(60),c:"extra-ue",k:[],car:"it",h:"affitto",rural:false,pet:false,w:"partita-iva",pat:true,m:"lucca",ev:{"acquisto-casa":rel(150)}}},
 {it:"Studentessa brasiliana a Siena",en:"Brazilian student in Siena",p:{a:rel(10),c:"extra-ue",k:[],car:"no",h:"affitto",rural:false,pet:false,w:"studente",pat:false,m:"siena",ev:{}}}
];
function buildPresets(){var el=$("#cl-presets");if(!el)return;el.innerHTML=PRESETS.map(function(p,i){return '<button type="button" data-preset="'+i+'" aria-pressed="false"><span>'+["🇺🇸","🇩🇪","🇳🇱","🇬🇧","🇧🇷"][i]+'</span>'+esc(p[L])+'</button>';}).join("");}


/* testi privacy v1.2 (IT di riferimento; Lei/you/Sie/vous/u) */
var PT={it:{oldT:"Su questo dispositivo ci sono dati salvati da una versione precedente del calendario, senza che «Ricordami su questo dispositivo» sia stato attivato. Non li usiamo: il salvataggio riparte solo se attiva «Ricordami».",oldDel:"Cancella i vecchi dati",oldDone:"Vecchi dati cancellati da questo dispositivo.",
 shT:"Sostituire il profilo salvato?",shB:"Questo link contiene un profilo diverso da quello salvato su questo dispositivo con «Ricordami». Vuole sostituire il profilo salvato con quello del link?",shY:"Sostituisci",shN:"Mantieni il profilo salvato",shKept:"Ha mantenuto il profilo salvato su questo dispositivo.",shRepl:"Il profilo del link ha sostituito quello salvato su questo dispositivo."},
en:{oldT:"This device holds data saved by an earlier version of the calendar, without “Remember me on this device” having been turned on. We do not use it: saving starts again only if you turn on “Remember me”.",oldDel:"Delete the old data",oldDone:"Old data deleted from this device.",
 shT:"Replace the saved profile?",shB:"This link contains a profile that differs from the one saved on this device with “Remember me”. Do you want to replace the saved profile with the one from the link?",shY:"Replace",shN:"Keep the saved profile",shKept:"You kept the profile saved on this device.",shRepl:"The profile from the link has replaced the one saved on this device."},
de:{oldT:"Auf diesem Gerät sind Daten gespeichert, die eine frühere Version des Kalenders ohne ausdrückliche Aktivierung von „Auf diesem Gerät merken“ abgelegt hat. Wir verwenden sie nicht: Das Speichern beginnt erst wieder, wenn Sie „Auf diesem Gerät merken“ aktivieren.",oldDel:"Alte Daten löschen",oldDone:"Alte Daten wurden von diesem Gerät gelöscht.",
 shT:"Gespeichertes Profil ersetzen?",shB:"Dieser Link enthält ein anderes Profil als das, das mit „Auf diesem Gerät merken“ auf diesem Gerät gespeichert ist. Möchten Sie das gespeicherte Profil durch das Profil aus dem Link ersetzen?",shY:"Ersetzen",shN:"Gespeichertes Profil behalten",shKept:"Sie haben das auf diesem Gerät gespeicherte Profil behalten.",shRepl:"Das Profil aus dem Link hat das auf diesem Gerät gespeicherte Profil ersetzt."},
fr:{oldT:"Cet appareil contient des données enregistrées par une version précédente du calendrier, sans que « Se souvenir de moi sur cet appareil » ait été activé. Nous ne les utilisons pas : l’enregistrement ne reprend que si vous activez « Se souvenir de moi ».",oldDel:"Supprimer les anciennes données",oldDone:"Anciennes données supprimées de cet appareil.",
 shT:"Remplacer le profil enregistré ?",shB:"Ce lien contient un profil différent de celui enregistré sur cet appareil avec « Se souvenir de moi ». Voulez-vous remplacer le profil enregistré par celui du lien ?",shY:"Remplacer",shN:"Conserver le profil enregistré",shKept:"Vous avez conservé le profil enregistré sur cet appareil.",shRepl:"Le profil du lien a remplacé celui enregistré sur cet appareil."},
nl:{oldT:"Op dit apparaat staan gegevens die een eerdere versie van de kalender heeft opgeslagen zonder dat «Onthoud mij op dit apparaat» is ingeschakeld. We gebruiken ze niet: het opslaan begint pas weer als u «Onthoud mij» inschakelt.",oldDel:"Oude gegevens verwijderen",oldDone:"Oude gegevens van dit apparaat verwijderd.",
 shT:"Opgeslagen profiel vervangen?",shB:"Deze link bevat een ander profiel dan het profiel dat met «Onthoud mij» op dit apparaat is opgeslagen. Wilt u het opgeslagen profiel vervangen door dat uit de link?",shY:"Vervangen",shN:"Opgeslagen profiel behouden",shKept:"U hebt het profiel behouden dat op dit apparaat is opgeslagen.",shRepl:"Het profiel uit de link heeft het profiel vervangen dat op dit apparaat is opgeslagen."}}[LG];
var LEGACY=false, PENDING=null;
function rawLS(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function consented(){return rawLS(LS_R)==="1";}
function hasLegacy(){return !consented()&&(rawLS(LS_P)!==null||rawLS(LS_D)!==null);}
function dropLegacy(){try{localStorage.removeItem(LS_P);localStorage.removeItem(LS_D);}catch(e){}LEGACY=false;}
function dropQuery(){if(location.search){try{history.replaceState(null,"",location.pathname+location.hash);}catch(e){}}qs=new URLSearchParams("");}
function setStatus(t){var st=$("#cl-status");if(st)st.textContent=t;}
function legacyBox(){var box=$("#cl-legacy");var mem=$(".cl-mem");if(!mem)return;
 if(!box){box=document.createElement("div");box.id="cl-legacy";box.setAttribute("role","note");box.style.cssText="margin:10px 0 4px;padding:10px 14px;border:1px dashed var(--line,#ccc);border-radius:10px;font-size:14px";
  box.innerHTML='<p style="margin:0 0 4px"></p><button type="button" id="cl-legacy-del"></button>';var st=$("#cl-status");mem.insertBefore(box,st||null);
  $("#cl-legacy-del",box).addEventListener("click",function(){dropLegacy();box.hidden=true;setStatus(PT.oldDone);});}
 $("p",box).textContent=PT.oldT;$("#cl-legacy-del",box).textContent=PT.oldDel;box.hidden=!LEGACY;}
function sameProfile(a,b){function n(p){var o=Object.assign(defProfile(),JSON.parse(JSON.stringify(p||{})));return JSON.stringify([o.a,o.c,(o.k||[]).slice().sort(),o.car,o.h,!!o.rural,!!o.pet,o.w,!!o.pat,o.m||""]);}return n(a)===n(b);}
function askShare(linkP,savedP,savedD){var d=document.getElementById("cl-shareask");
 if(!d){d=document.createElement("dialog");d.id="cl-shareask";d.setAttribute("aria-labelledby","cl-shareask-t");d.setAttribute("aria-describedby","cl-shareask-b");
  d.style.cssText="max-width:min(460px,92vw);border:1px solid var(--line,#ccc);border-radius:14px;padding:22px 24px;color:var(--cipresso,#2F3B2F);background:#fff;box-shadow:0 20px 60px rgba(0,0,0,.25)";
  d.innerHTML='<h2 id="cl-shareask-t" style="margin:0 0 8px;font-size:22px"></h2><p id="cl-shareask-b" style="margin:0 0 16px"></p><div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:flex-end"><button type="button" id="cl-shareask-no" style="all:unset;cursor:pointer;min-height:44px;padding:0 18px;border-radius:999px;background:var(--cipresso,#2F3B2F);color:#fff;font-weight:600"></button><button type="button" id="cl-shareask-yes" style="all:unset;cursor:pointer;min-height:44px;padding:0 18px;border-radius:999px;border:1px solid var(--terra,#B5573A);color:var(--cotto,#B5573A);font-weight:600"></button></div>';
  document.body.appendChild(d);
  if(!document.getElementById("cl-shareask-css")){var cs=document.createElement("style");cs.id="cl-shareask-css";cs.textContent="#cl-shareask::backdrop{background:rgba(47,59,47,.45)}#cl-shareask button:focus-visible{outline:3px solid var(--terra,#B5573A);outline-offset:2px}#cl-shareask:not([open]){display:none}dialog#cl-shareask[open]{position:fixed;inset:0;margin:auto;height:fit-content}";document.head.appendChild(cs);}
 }
 $("#cl-shareask-t",d).textContent=PT.shT;$("#cl-shareask-b",d).textContent=PT.shB;$("#cl-shareask-yes",d).textContent=PT.shY;$("#cl-shareask-no",d).textContent=PT.shN;
 PENDING={link:linkP,saved:savedP,done:savedD};
 function finish(replace){if(!PENDING)return;var q=PENDING;PENDING=null;try{if(d.open&&d.close)d.close();else d.removeAttribute("open");}catch(e){}
  if(replace){P=Object.assign(defProfile(),q.link);P.ev={};DONE={};if(REM&&consented()){ls(LS_P,savable());ls(LS_D,DONE);}setStatus(PT.shRepl);}
  else{P=Object.assign(defProfile(),q.saved);DONE=q.done||{};dropQuery();setStatus(PT.shKept);}
  P.ev=P.ev||{};Object.keys(P.ev).forEach(function(k){if(sensEv(k))delete P.ev[k];});P.k=Array.isArray(P.k)?P.k:[];EX=false;
  $$("[data-preset]").forEach(function(x){x.setAttribute("aria-pressed","false");});fillForm();render();}
 $("#cl-shareask-yes",d).onclick=function(){finish(true);};$("#cl-shareask-no",d).onclick=function(){finish(false);};
 d.oncancel=function(e){e.preventDefault();finish(false);};
 try{if(d.showModal)d.showModal();else d.setAttribute("open","");}catch(e){d.setAttribute("open","");}
 var nb=$("#cl-shareask-no",d);if(nb)nb.focus();}

/* ---------------- avvio ---------------- */
function loadJSON(u){return fetch(u,{cache:"no-cache"}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json();});}
function prettyComune(k){var small=["in","di","del","della","a","al","sul"];return k.split("-").map(function(w,i){return i&&small.indexOf(w)>=0?w:w.charAt(0).toUpperCase()+w.slice(1);}).join(" ");}
function normComuni(j){if(j&&!Array.isArray(j)&&typeof j==="object"&&Object.keys(j).some(function(k){return Array.isArray(j[k]);})){
  var withData=Object.keys(j).filter(function(k){return Array.isArray(j[k]);}).map(function(k){return {_id:k,_nome:prettyComune(k),_entries:j[k]};});
  var ids=withData.map(function(x){return x._id;});return withData.concat(COMUNI_FALLBACK.map(function(n){return {_id:slug(n),_nome:n};}).filter(function(x){return ids.indexOf(x._id)<0;}));}var arr=Array.isArray(j)?j:(j&&Array.isArray(j.comuni)?j.comuni:(j&&typeof j==="object"?Object.keys(j).map(function(k){var v=j[k];return typeof v==="object"?Object.assign({id:k},v):{id:k,nome:v};}):[]));
 return arr.map(function(c){if(typeof c==="string")return {_id:slug(c),_nome:c};var n=tx(c.nome)||tx(c.name)||c.comune||c.id;return n?{_id:c.id||slug(n),_nome:n,_raw:c}:null;}).filter(Boolean);}
function start(){buildPresets();
 Promise.all([fetch(ROOT+"scheda.html",{method:"HEAD",cache:"no-cache"}).then(function(r){SCHEDA=r.ok;}).catch(function(){SCHEDA=false;}),loadJSON(ROOT+"data/micro-bisogni.json").catch(function(){return null;}),loadJSON(ROOT+"data/comuni.json").catch(function(){return null;})]).then(function(r){
   r.shift();var raw=r[0];if(raw&&!Array.isArray(raw)&&Array.isArray(raw.micro_bisogni))raw=raw.micro_bisogni;if(raw&&!Array.isArray(raw)&&Array.isArray(raw.items))raw=raw.items;
  if(Array.isArray(raw)&&raw.length){DATA=raw.map(norm).filter(Boolean);}else{DEMO=true;DATA=(window.NOSTOS_CAL_FIXTURE||[]).map(norm).filter(Boolean);}
  var seen={};DATA=DATA.filter(function(x){if(seen[x.id])return false;seen[x.id]=1;return true;});
  if(r[1]){try{COMUNI=normComuni(r[1]);}catch(e){COMUNI=null;}}
  buildComuni();buildEvents();
  try{if(String(window.name).indexOf("nostoscal:")===0)window.name="";}catch(x){} // residui di versioni precedenti: solo cancellati, mai letti
   var OKC=consented(),stored=OKC?ls(LS_P):null;if(OKC&&(!stored||typeof stored!=="object")){OKC=false;stored=null;}
   LEGACY=hasLegacy();
   var linkP=fromQS(),ask=null;P=null;
   if(linkP&&OKC&&stored&&!sameProfile(linkP,stored)){ // punto 3: link condiviso su dispositivo con profilo salvato → conferma
     P=stored;DONE=ls(LS_D)||{};REM=true;EX=false;ask={link:linkP,saved:stored,done:DONE};}
   else if(linkP){P=linkP;EX=false;if(OKC&&stored){REM=true;DONE=ls(LS_D)||{};}}
   else if(OKC&&stored){P=stored;DONE=ls(LS_D)||{};REM=true;EX=false;}
   else{P=JSON.parse(JSON.stringify(PRESETS[0].p));EX=true;} // punto 1: dati senza consenso esplicito = «Ricordami» spento, non caricati
   var rc=$("#cl-rem");if(rc)rc.checked=REM;initSeen();
   $$("[data-preset]").forEach(function(x,ix){x.setAttribute("aria-pressed",EX&&ix===0);});
  P=Object.assign(defProfile(),P);P.ev=P.ev||{};Object.keys(P.ev).forEach(function(k){if(sensEv(k))delete P.ev[k];});P.k=Array.isArray(P.k)?P.k:[];
  fillForm();bind();render();legacyBox();document.body.classList.add("cl-ready");
  if(ask)askShare(ask.link,ask.saved,ask.done);
  if(location.hash){var t=document.getElementById(location.hash.slice(1));if(!t&&/^#m-\d{4}-\d{1,2}$/.test(location.hash))t=document.getElementById("cl-list");if(t)setTimeout(function(){t.scrollIntoView();},300);}
 });}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
