(function(){
"use strict";
var script=document.currentScript, ROOT=script.src.replace(/assets\/quiz\.js.*$/,"");
var L=document.documentElement.lang==="en"?"en":"it";
var t=function(it,en){return L==="it"?it:en;};
var $=function(s){return document.querySelector(s);};
var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});};
var answers={},checked={},step=0,data=null,personas=null,loadError=false;

var Q=[
 {key:"situazione",it:"Qual è la ragione principale per cui guarda alla Toscana?",en:"What is the main reason you are looking at Tuscany?",
 options:[
 ["pensione","Vivere qui in pensione","Retiring here"],
 ["remoto","Lavorare da remoto o in proprio","Remote work or self-employment"],
 ["lavoro","Lavorare come dipendente","Working as an employee"],
 ["casa","Comprare una casa","Buying a home"],
 ["famiglia","Trasferirmi con i figli","Moving with my children"],
 ["patrimonio","Organizzare il mio patrimonio","Organising my assets"],
 ["impresa","Aprire un B&B o un agriturismo","Opening a B&B or an agriturismo"],
 ["studio","Studiare o fare ricerca","Studying or doing research"],
 ["cittadinanza","Chiedere la cittadinanza per discendenza","Seeking citizenship by descent"],
 ["partner","Raggiungere il mio partner","Joining my partner"],
 ["genitori","Portare in Italia i miei genitori","Bringing my parents to Italy"],
 ["problema","Risolvere una pratica già iniziata","Resolving an existing administrative issue"],
 ["uscita","Lasciare l'Italia o gestire un'eredità","Leaving Italy or dealing with an inheritance"],
 ["azienda","Trasferire dipendenti della mia azienda","Relocating employees of my company"],
 ["altro","Non ho ancora deciso","I haven't decided yet"]
 ]},
 {key:"cittadinanza",it:"Quale cittadinanza usa per questo progetto?",en:"Which citizenship will you use for this project?",
 options:[
 ["ue","Unione europea (esclusa l'Italia)","European Union (excluding Italy)"],
 ["it","Italiana","Italian"],
 ["uk","Britannica","British"],
 ["us","Statunitense","United States"],
 ["extra","Un altro Paese, anche Svizzera o Canada","Another country, including Switzerland or Canada"],
 ["skip","Preferisco non indicarla","I'd rather not say"]
 ]},
 {key:"quando",it:"A che punto è il Suo progetto?",en:"Where are you with your plans?",
 options:[
 ["esploro","Sto solo esplorando","I'm just exploring"],
 ["mesi","Tra 3 e 12 mesi o più","In 3 to 12 months or later"],
 ["presto","Nei prossimi 90 giorni","Within the next 90 days"],
 ["qui","Sono già in Toscana","I'm already in Tuscany"]
 ]}
];
function label(k,v){
 var q=Q.filter(function(x){return x.key===k;})[0];
 var o=q&&q.options.filter(function(x){return x[0]===v;})[0];
 return o?o[L==="it"?1:2]:"";
}
function plan(a){
 var s=a.situazione,c=a.cittadinanza,w=a.quando;
 var eu=c==="ue"||c==="it", non=!eu&&c!=="skip";
 var p="generico",cards=[],tool="budget-primo-anno";
 switch(s){
 case "pensione":
   cards=["pensione-estera-tassazione"];tool="pensionati-s1";
   if(c==="us"){p="pensionato-usa";cards.unshift("visto-residenza-elettiva");cards.push("iscrizione-ssn-extra-ue-obbligatoria-o-volontaria");}
   else if(c==="uk"){p="pensionato-uk";cards.unshift("britannici-arrivati-dopo-2021");cards.push("modello-s1-pensionati-ue-uk-ssn");}
   else if(c==="ue"){p="pensionato-ue";cards.push("modello-s1-pensionati-ue-uk-ssn","iscrizione-ssn-cittadino-ue");}
   else if(c==="extra"){cards.unshift("visto-residenza-elettiva");cards.push("iscrizione-ssn-extra-ue-obbligatoria-o-volontaria");}
   else cards.push("scegliere-medico-di-base");
   break;
 case "remoto":
   tool="kit-lavoro-remoto";
   if(eu){p="remoto-ue";cards=c==="it"?["regime-impatriati","aprire-partita-iva","regime-forfettario"]:["certificato-a1-lavoro-remoto-ue","lavoro-remoto-per-datore-estero-residenza-fiscale","aprire-partita-iva"];}
   else if(non){p="remoto-extra-ue";cards=["visto-nomadi-digitali","permesso-nomade-digitale-questura-rinnovo","lavoro-remoto-per-datore-estero-residenza-fiscale"];}
   else cards=["lavoro-remoto-per-datore-estero-residenza-fiscale","aprire-partita-iva","ue-o-extra-ue-cosa-cambia"];
   break;
 case "lavoro":
   if(c==="ue"){p="lavoratore-ue";cards=["cittadino-ue-requisiti-oltre-tre-mesi","iscrizione-ssn-cittadino-ue","residenza-fiscale-183-giorni"];}
   else if(c==="it"){p="impatriato-rientro";cards=["regime-impatriati","residenza-fiscale-183-giorni","scegliere-medico-di-base"];tool="visti-fisco";}
   else if(non){cards=["visto-lavoro-subordinato-flussi","residenza-anagrafica-cittadino-extra-ue","residenza-fiscale-183-giorni"];tool="visti-fisco";}
   else cards=["ue-o-extra-ue-cosa-cambia","residenza-fiscale-183-giorni","registrazione-contratto-affitto-30-giorni"];
   break;
 case "casa":p="seconda-casa-casale";cards=["conformita-catastale-compravendita","imposte-acquisto-casa","sanita-vicina-ospedali","bonus-ristrutturazioni"];tool="annuncio-casa-anti-truffa";break;
 case "famiglia":p="famiglia-scolare";cards=["scuole-internazionali-scelta","iscrizione-scuola-figli","scegliere-pediatra","figlio-non-parla-italiano-supporto-scuola"];tool="calendario-scolastico-iscrizioni";break;
 case "patrimonio":p="grande-patrimonio";cards=["residenza-fiscale-183-giorni","flat-tax-neo-residenti","quadro-rw-beni-esteri"];tool="visti-fisco";break;
 case "impresa":p="imprenditore-ricettivo";cards=["aprire-bb-bar-caffe-toscana-requisiti-costi","agriturismo-toscana-requisiti","aprire-partita-iva"];break;
 case "studio":p="studente-ricercatore";cards=non?["permesso-per-studio","affittare-casa-senza-contratto-lavoro-garanzie","cauzione-affitto-massimo"]:["affittare-casa-senza-contratto-lavoro-garanzie","cauzione-affitto-massimo","registrazione-contratto-affitto-30-giorni"];tool=non?"annuncio-casa-anti-truffa":"corsi-italiano-gratuiti";break;
 case "cittadinanza":p="discendente-italiani";cards=["cittadinanza-per-discendenza-riforma-2025","cittadinanza-residenza-figli-nipoti-di-italiani","ue-o-extra-ue-cosa-cambia"];tool="verso-lungo-periodo-cittadinanza";break;
 case "partner":p="coniuge-partner-italiano";cards=["coniuge-straniero-di-cittadino-italiano","partner-al-seguito-lavoro","registrazione-contratto-affitto-30-giorni"];tool="coppie-miste";break;
 case "genitori":p="genitore-anziano";cards=["genitori-anziani-ricongiungimento","ricongiungimento-familiare","sanita-vicina-ospedali"];tool="confronta-comuni";break;
 case "problema":p="residente-con-problema";cards=non?["rinnovo-permesso-90-giorni-prima","errore-dati-o-blocco-pagamento-permesso-soggiorno","truffe-affitto-restituzione-cauzione","registrazione-contratto-affitto-30-giorni"]:["truffe-affitto-restituzione-cauzione","canone-affitto-nero-tutele","registrazione-contratto-affitto-30-giorni","scegliere-medico-di-base"];break;
 case "uscita":p="uscita-eredi-professionista";cards=["cancellazione-anagrafica-trasferimento-estero","residenza-fiscale-anno-partenza","successione-dichiarazione-12-mesi"];tool="testamento-successione-internazionale";break;
 case "azienda":p="corporate-relocation";cards=non?["visto-lavoro-subordinato-flussi","residenza-fiscale-183-giorni","iscrizione-scuola-figli","registrazione-contratto-affitto-30-giorni"]:eu?["cittadino-ue-requisiti-oltre-tre-mesi","residenza-fiscale-183-giorni","iscrizione-scuola-figli","registrazione-contratto-affitto-30-giorni"]:["ue-o-extra-ue-cosa-cambia","residenza-fiscale-183-giorni","iscrizione-scuola-figli"];if(c==="it")cards[0]="regime-impatriati";break;
 default:cards=["costo-vita-firenze-casa","ue-o-extra-ue-cosa-cambia","residenza-fiscale-183-giorni"];tool="confronta-comuni";
 }
 if(s!=="uscita"){
   var extra;
   if(w==="esploro")extra="costo-vita-firenze-casa";
   else if(w==="qui")extra=eu?"residenza-anagrafica-cittadino-ue":non?"residenza-anagrafica-cittadino-extra-ue":"registrazione-contratto-affitto-30-giorni";
   else extra="codice-fiscale-prima-di-partire";
   if(c==="it"&&w==="qui")extra="registrazione-contratto-affitto-30-giorni";
   if(cards.indexOf(extra)<0){
      if(w==="esploro")cards.unshift(extra);else cards.splice(Math.min(1,cards.length),0,extra);
   }
 }
 cards=cards.filter(function(v,i,arr){return arr.indexOf(v)===i;}).slice(0,5);
 var note={
 esploro:t("Ha tempo per confrontare le possibilità. Usi questa lista per orientarsi prima di prendere decisioni.","You have time to compare possibilities. Use this list to get your bearings before making decisions."),
 mesi:t("Può iniziare a raccogliere le informazioni e segnare le domande da porre a un professionista.","You can start gathering information and note down questions for a professional."),
 presto:t("Con un arrivo vicino, legga per prime le schede che riguardano il Suo progetto e verifichi le scadenze con le fonti indicate.","With your arrival approaching, start with the guides specific to your project and check deadlines against the sources provided."),
 qui:t("Poiché è già in Toscana, segni come lette le schede che non riguardano più la Sua situazione o che ha già controllato.","Since you are already in Tuscany, tick off any guides that no longer apply to you or that you have already checked.")
 }[w];
 if(s==="uscita")note=t("Questa lista distingue tra lasciare l'Italia e gestire una successione: legga le schede pertinenti al Suo caso.","This list covers leaving Italy and dealing with an inheritance separately: read the guides relevant to your case.");
 var toolUrl;
 if(L==="en"&&tool==="visti-fisco")toolUrl="en/tools/visas-tax.html";
 else if(L==="en"&&tool==="confronta-comuni")toolUrl="en/tools/compare-towns.html";
 else toolUrl="strumenti/"+tool+".html"+(L==="en"?"?lang=en":"");
 return {p:p,cards:cards,tool:tool,toolUrl:toolUrl,note:note};
}
var tools={
 "budget-primo-anno":["Calcolare il budget del primo anno","Calculate your first-year budget"],
 "pensionati-s1":["Pensione estera e modulo S1","Foreign pension and the S1 form"],
 "kit-lavoro-remoto":["Il kit per il lavoro da remoto","The remote work kit"],
 "visti-fisco":["Simulatore di visti e regimi fiscali","Visa and tax regime simulator"],
 "annuncio-casa-anti-truffa":["Controllare un annuncio prima di versare una caparra","Check a listing before paying a deposit"],
 "calendario-scolastico-iscrizioni":["Calendario scolastico e iscrizioni","School calendar and enrolment"],
 "corsi-italiano-gratuiti":["Corsi di italiano gratuiti","Free Italian courses"],
 "verso-lungo-periodo-cittadinanza":["Il percorso verso la cittadinanza","The path to citizenship"],
 "coppie-miste":["In Toscana con un partner italiano","In Tuscany with an Italian partner"],
 "testamento-successione-internazionale":["Testamento ed eredità internazionali","International wills and inheritance"],
 "confronta-comuni":["Confrontare i comuni della Toscana","Compare towns in Tuscany"]
};
function safe(u){return typeof u==="string"&&/^https?:\/\//i.test(u)?u:"";}
function loc(v){if(!v)return "";if(typeof v==="string")return v;return v[L]||"";}
function landscape(){
 var marks=[[75,176],[255,139],[440,166],[620,93]];
 var pts=marks.map(function(m,i){return '<g><circle cx="'+m[0]+'" cy="'+m[1]+'" r="17" fill="'+(i<=step?'#f4ead5':'#40503e')+'" stroke="#f4ead5" stroke-width="2"/><text x="'+m[0]+'" y="'+(m[1]+5)+'" text-anchor="middle" fill="'+(i<=step?'#2f3b2f':'#f4ead5')+'" font-size="15" font-family="Inter,Arial,sans-serif">'+(i===3?'✓':i+1)+'</text></g>';}).join("");
 return '<svg class="landscape" viewBox="0 0 700 220" aria-hidden="true" preserveAspectRatio="xMidYMid meet"><circle cx="535" cy="57" r="39" fill="#d8b77c"/><path d="M0 134 Q110 55 235 111 T480 103 T700 86V220H0Z" fill="#52634b"/><path d="M0 170 Q150 100 300 153T530 132T700 155V220H0Z" fill="#71805b"/><path d="M0 208Q170 155 330 198T700 180V220H0Z" fill="#8e966c"/><path d="M75 176 C170 190 160 130 255 139 S370 190 440 166 S510 90 620 93" fill="none" stroke="#f4ead5" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/><path d="M75 176 C170 190 160 130 255 139 S370 190 440 166 S510 90 620 93" fill="none" stroke="#e5bd85" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="'+(step/3*100)+' 100" class="trail"/><g fill="#26392d"><path d="M350 140q-12-35 0-61q12 26 0 61Z"/><path d="M365 143q-9-28 0-46q10 24 0 46Z"/><path d="M130 151q-10-29 0-48q10 23 0 48Z"/></g>'+pts+'</svg>';
}
function cardData(id){return data&&data[id];}
function sourceLink(f){return '<a href="'+esc(f.url)+'" target="_blank" rel="noopener noreferrer">'+esc(typeof f.titolo==='string'?f.titolo:loc(f.titolo)||t('Fonte','Source'))+'</a>';}
function cardHtml(id,i){
 var x=cardData(id);
 if(!x)return "";
 var url=ROOT+(L==="it"?"guida/":"guida/en/")+"scheda.html?id="+encodeURIComponent(id);
 var sources=(x.fonti||[]).filter(function(f){return safe(f.url);});
 var verified=x.verificato===true&&sources.length>0;
 var notes=loc(x.nota_verifica),trans=loc(x.transizione_2027);
 return '<li class="stop '+(checked[id]?"done":"")+'"><div class="stoprow"><label class="check"><input type="checkbox" data-check="'+esc(id)+'" '+(checked[id]?"checked":"")+' aria-label="'+esc(t("Segna come letta: ","Mark as read: ")+loc(x.titolo))+'"><span></span></label><details '+(i===0?"open":"")+'><summary>'+esc(loc(x.titolo))+'</summary><div class="detail"><p>'+esc(loc(x.sintesi))+'</p>'+
 (trans?'<p class="notice">'+esc(trans)+'</p>':'')+
 (notes?'<p class="notice">'+esc(notes)+'</p>':'')+
 (!verified?'<p class="notice">'+t("Non verificato","Not verified")+': '+t("la scheda non ha una verifica o una fonte disponibile.","this guide has no available verification or source.")+'</p>':'')+
 (loc(x.perche_non_lo_sai)?'<p>'+esc(loc(x.perche_non_lo_sai))+'</p>':'')+
 '<div class="sources">'+(sources.length?'<b>'+t("Fonti","Sources")+':</b> '+sources.slice(0,3).map(sourceLink).join(" ")+(sources.length>3?'<details class="more-sources"><summary>'+t("Altre fonti","More sources")+'</summary>'+sources.slice(3).map(sourceLink).join(" ")+'</details>':''):"")+'</div>'+
 '<a class="read" href="'+esc(url)+'">'+t("Legga la scheda completa","Read the full guide")+' →</a></div></details></div></li>';
}
function progress(){
 if(step!==3)return;
 var pl=plan(answers),ids=pl.cards.filter(cardData),n=ids.filter(function(id){return checked[id];}).length;
 var count=$("#count");if(count)count.textContent=n+" / "+ids.length;
 var ring=$("#ring");if(ring)ring.style.strokeDashoffset=String(100-(ids.length?100*n/ids.length:0));
 var labs=$("#progress-text");if(labs)labs.textContent=t("schede lette","guides read");
 document.querySelectorAll("[data-check]").forEach(function(c){c.closest(".stop").classList.toggle("done",c.checked);});
}
function requestUrl(pl){
 var q=new URLSearchParams();
 q.set("profilo",pl.p);
 q.set("da",L==="it"?"quiz.html":"en/quiz.html");
 ["situazione","cittadinanza","quando"].forEach(function(k){q.set("quiz_"+k,answers[k]);});
 return ROOT+(L==="it"?"richiesta.html":"en/request.html")+"?"+q.toString();
}
function render(focus){
 var side=$("#journey");
 side.innerHTML='<div class="eyebrow">'+t("Il Suo viaggio inizia qui","Your journey starts here")+'</div><h1>'+t("Tre domande.<br><em>Una lista tutta Sua.</em>","Three questions.<br><em>A checklist of your own.</em>")+'</h1><p>'+t("Le mostriamo da dove iniziare, con le schede della guida e le loro fonti. Il risultato è immediato e non chiediamo né nome né email.","We'll show you where to start, with guides and their sources. You get your result immediately, without giving your name or email.")+'</p>'+landscape()+
 '<ol class="answers">'+Q.map(function(q,i){return '<li class="'+(i===step?"active":"")+'"><span>'+(i+1)+'</span><div><small>'+[t("Il progetto","Your project"),t("La cittadinanza","Citizenship"),t("I tempi","Timing")][i]+'</small><b>'+esc(answers[q.key]?label(q.key,answers[q.key]):t("Da scegliere","To choose"))+'</b></div>'+(i<step||step===3?'<button type="button" data-edit="'+i+'" aria-label="'+esc(t("Modifica","Edit")+": "+q[L])+'">'+t("Modifica","Edit")+'</button>':"")+'</li>';}).join("")+'</ol>';
 var main=$("#stage");
 if(step<3){
 var q=Q[step];
 main.innerHTML='<div class="quizpanel"><div class="eyebrow">'+t("Domanda ","Question ")+(step+1)+t(" di 3"," of 3")+'</div><h2 id="focus" tabindex="-1">'+esc(q[L])+'</h2><p class="hint">'+(step===0?t("Scelga la risposta più vicina alla Sua situazione.","Choose the answer closest to your situation."):step===1?t("Se ha più cittadinanze, scelga quella che intende usare.","If you have more than one citizenship, choose the one you intend to use."):t("Adattiamo la lista al momento in cui si trova.","We'll adapt the list to where you are now."))+'</p><div class="options '+(step===0?"many":"")+'">'+q.options.map(function(o){return '<button type="button" class="option" data-value="'+o[0]+'" aria-pressed="'+(answers[q.key]===o[0])+'"><span>'+esc(o[L==="it"?1:2])+'</span><span aria-hidden="true">↗</span></button>';}).join("")+'</div><div class="qfoot">'+(step>0?'<button type="button" id="back" class="linkbtn">← '+t("Indietro","Back")+'</button>':'<span></span>')+'<span>'+t("Nessun dato salvato o inviato","No data is saved or sent")+'</span></div></div>';
 }else if(!data){
 main.innerHTML='<div class="quizpanel"><h2 id="focus" tabindex="-1">'+ (loadError?t("Non è stato possibile caricare la guida.","The guide could not be loaded."):t("Prepariamo la Sua lista…","Preparing your checklist…"))+'</h2>'+(loadError?'<button class="button" id="retry">'+t("Riprovi","Try again")+'</button>':'')+'</div>';
 }else{
 var pl=plan(answers),ids=pl.cards.filter(cardData);
 main.innerHTML='<div class="result"><div class="resulthead"><div><div class="eyebrow">'+t("Il Suo quaderno personale","Your personal notebook")+'</div><h2 id="focus" tabindex="-1">'+t("Da dove iniziare","Where to start")+'</h2><p>'+esc(pl.note)+'</p></div><div class="ringwrap"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="none" stroke="#e4ddce" stroke-width="3"/><circle id="ring" cx="20" cy="20" r="16" fill="none" stroke="#98603e" stroke-width="3" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" transform="rotate(-90 20 20)"/></svg><div><b id="count"></b><small id="progress-text"></small></div></div></div>'+
 '<p class="hint">'+t("Apra una scheda per leggere il riassunto e le fonti. Spunti quelle che ha già letto.","Open a guide to read its summary and sources. Tick the ones you have read.")+'</p><ol class="stops">'+ids.map(cardHtml).join("")+'</ol>'+
 (ids.length<pl.cards.length?'<p class="notice">'+t("Alcune schede non sono disponibili.","Some guides are unavailable.")+'</p>':'')+
 '<div class="actions"><button class="button" id="print">'+t("Stampa o salva in PDF","Print or save as PDF")+'</button><button class="button secondary" id="download">'+t("Scarica il quaderno","Download your notebook")+'</button></div>'+
 '<p class="privacy">'+t("Le spunte restano solo in questa pagina finché non la chiude o la ricarica. Per conservarle, salvi il quaderno.","Your ticks remain only on this page until you close or reload it. Save the notebook to keep them.")+'</p>'+
 '<a class="tool" href="'+esc(ROOT+pl.toolUrl)+'"><span><small>'+t("Uno strumento per andare avanti","A tool for your next step")+'</small><b>'+esc(tools[pl.tool][L==="it"?0:1])+'</b></span><span aria-hidden="true">→</span></a>'+
 '<div class="contact"><div class="eyebrow">'+t("Se desidera un aiuto","If you would like some help")+'</div><h3>'+t("Ne parliamo con un referente?","Would you like to talk to a coordinator?")+'</h3><p>'+t("Solo se sceglie di aprire la richiesta, le tre risposte verranno riportate nella pagina successiva.","Your three answers will be carried over to the next page only if you choose to open the request.")+'</p><a class="button" id="contact" href="'+esc(requestUrl(pl))+'">'+t("Prepari una richiesta di colloquio","Prepare a request for a call")+' →</a></div>'+
 '<p class="privacy">'+t("Orientamento informativo tratto dalle schede Nostos. Non è una consulenza legale, fiscale o medica.","Informational guidance taken from the Nostos guides. This is not legal, tax or medical advice.")+'</p><button class="linkbtn restart" id="restart">'+t("Ricomincia il quiz","Start the quiz again")+'</button></div>';
 progress();
 }
 document.body.classList.toggle("showing-result",step===3);
 if(focus){var f=$("#focus");if(f){f.focus({preventScroll:true});if(window.innerWidth<800)f.scrollIntoView({block:"start",behavior:"auto"});}}
}
function notebook(){
 var pl=plan(answers);
 var publicRoot="https://theache77.github.io/nostos-tuscany/";
 var ids=pl.cards.filter(cardData);
 var body=ids.map(function(id){
 var x=cardData(id),sources=(x.fonti||[]).filter(function(f){return safe(f.url);});
 var url=publicRoot+(L==="it"?"guida/":"guida/en/")+"scheda.html?id="+encodeURIComponent(id);
 return '<section><label><input type="checkbox" '+(checked[id]?"checked":"")+'><h2>'+esc(loc(x.titolo))+'</h2></label><p>'+esc(loc(x.sintesi))+'</p>'+
 [x.transizione_2027,x.nota_verifica,x.perche_non_lo_sai].filter(function(v){return loc(v);}).map(function(v){return '<p>'+esc(loc(v))+'</p>';}).join("")+
 (!(x.verificato===true&&sources.length)?'<p>'+t("Non verificato","Not verified")+'</p>':'')+
 '<p><a href="'+esc(url)+'">'+t("Scheda completa","Full guide")+'</a></p><p>'+t("Fonti","Sources")+': '+sources.map(function(f){return '<a href="'+esc(f.url)+'">'+esc(typeof f.titolo==="string"?f.titolo:loc(f.titolo)||t("Fonte","Source"))+'</a>';}).join(" · ")+'</p></section>';
 }).join("");
 return '<!doctype html><html lang="'+L+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Nostos · '+t("Il mio quaderno","My notebook")+'</title><style>body{max-width:760px;margin:40px auto;padding:0 22px;background:#faf6ed;color:#2f3b2f;font:17px/1.6 Arial,sans-serif}h1,h2{font-family:Georgia,serif}h1{font-size:44px;line-height:1.1}section{background:white;border:1px solid #ddd5c5;border-radius:12px;padding:20px;margin:18px 0;break-inside:avoid}label{display:flex;gap:12px;align-items:start}h2{font-size:26px;margin:0;line-height:1.15}input{margin-top:8px;width:18px;height:18px;flex:none}a{color:#8f4029;overflow-wrap:anywhere}@media print{body{background:white;margin:0}}</style></head><body><p>Nostos · '+t("Versione dimostrativa","Demo version")+'</p><h1>'+t("Il mio quaderno per la Toscana","My Tuscany notebook")+'</h1><p>'+esc(Q.map(function(q){return label(q.key,answers[q.key]);}).join(" · "))+'</p><p>'+esc(pl.note)+'</p>'+body+'<p><a href="'+esc(publicRoot+pl.toolUrl)+'">'+esc(tools[pl.tool][L==="it"?0:1])+'</a></p><p>'+t("Informazioni orientative tratte dalle schede della guida Nostos. Verifichi le fonti prima di prendere decisioni.","Informational content taken from the Nostos guides. Check the sources before making decisions.")+'</p></body></html>';
}
document.addEventListener("click",function(e){
 var b=e.target.closest("button");
 if(e.target.closest("#language")){
 e.preventDefault();
 var h=new URLSearchParams();
 Object.keys(answers).forEach(function(k){h.set(k,answers[k]);});
 h.set("step",String(step));
 h.set("read",Object.keys(checked).filter(function(k){return checked[k];}).join(","));
 location.href=ROOT+(L==="it"?"en/quiz.html":"quiz.html")+"#"+h.toString();
 return;
 }
 if(!b)return;
 if(b.dataset.value){answers[Q[step].key]=b.dataset.value;step=Q.every(function(q){return !!answers[q.key];})?3:step+1;if(step<3){for(var i=0;i<3;i++){if(!answers[Q[i].key]){step=i;break;}}}render(true);}
 else if(b.dataset.edit!=null){step=Number(b.dataset.edit);render(true);}
 else if(b.id==="back"){step=Math.max(0,step-1);render(true);}
 else if(b.id==="restart"){answers={};checked={};step=0;render(true);}
 else if(b.id==="retry"){load();}
 else if(b.id==="print"){
 var previous=document.getElementById("quiz-print");if(previous)previous.remove();
 var frame=document.createElement("iframe");frame.id="quiz-print";frame.title=t("Stampa del quaderno","Print notebook");
 frame.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;";
 frame.onload=function(){frame.contentWindow.focus();frame.contentWindow.print();};
 frame.srcdoc=notebook().replace('</head>','<style>a::after{content:" (" attr(href) ")";font-size:11px;word-break:break-all}p{overflow-wrap:anywhere}</style></head>');
 document.body.appendChild(frame);
}
 else if(b.id==="download"){
 var blob=new Blob([notebook()],{type:"text/html;charset=utf-8"}),u=URL.createObjectURL(blob),a=document.createElement("a");
 a.href=u;a.download=L==="it"?"nostos-quaderno-toscana.html":"nostos-tuscany-notebook.html";document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u);},1000);
 }
});
document.addEventListener("change",function(e){var c=e.target;if(c.dataset.check){checked[c.dataset.check]=c.checked;progress();}});
var openBefore=null;
window.addEventListener("beforeprint",function(){openBefore=Array.from(document.querySelectorAll(".stop details")).map(function(d){var o=d.open;d.open=true;return [d,o];});});
window.addEventListener("afterprint",function(){if(openBefore){openBefore.forEach(function(x){x[0].open=x[1];});openBefore=null;}});
function load(){
 loadError=false;render(false);
 fetch(ROOT+"guida/data/micro-bisogni.json",{cache:"no-cache"}).then(function(r){if(!r.ok)throw new Error("guide");return r.json();}).then(function(rows){
 data={};(Array.isArray(rows)?rows:rows.items||[]).forEach(function(x){if(x.livello==="pubblico"&&(x.stato==="pubblicata"||x.stato==="verificata"))data[x.id]=x;});
 if(step===3)render(false);
 }).catch(function(){loadError=true;if(step===3)render(false);});
}
if(location.hash.length>1){
 var h=new URLSearchParams(location.hash.slice(1));
 Q.forEach(function(q){var v=h.get(q.key);if(v&&q.options.some(function(o){return o[0]===v;}))answers[q.key]=v;});
 var requested=Number(h.get("step"));
 if(requested===3&&Q.every(function(q){return answers[q.key];}))step=3;
 else{step=Q.findIndex(function(q){return !answers[q.key];});if(step<0)step=2;if([0,1,2].indexOf(requested)>=0&&requested<step)step=requested;}
 (h.get("read")||"").split(",").forEach(function(id){if(/^[a-z0-9-]+$/.test(id))checked[id]=true;});
 history.replaceState(null,"",location.pathname+location.search);
}
load();
})();
