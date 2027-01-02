/* Prototipo v2.2 · pagina di richiesta/prenotazione. Nessun invio: nessun endpoint, nessuna rete, nessun salvataggio. */
(function(){
"use strict";
var form=document.getElementById("pr-form"); if(!form)return;
var L=(document.documentElement.lang||"it").slice(0,2)==="it"?"it":"en";
var script=document.currentScript, ASSETS=script.src.replace(/[^\/]*$/,"");
var T={it:{none:"Non indicato",profilo:"Profilo",da:"Pagina di provenienza",modo:"Incontro",quando:"Quando",lingua:"Lingua",nome:"Nome",email:"Email",nota:"Bisogno",consenso:"Consenso",si:"dato (versione dimostrativa)",no:"non dato",generic:"Non so ancora",err:"Per preparare la richiesta servono nome, email e la casella del consenso.",livello:"Percorso proposto",colloquio:"Colloquio con un referente",self:"Abbonamento self-serve, con colloquio se lo desidera",livelli:{patrimonio:"Patrimonio",famiglia:"Famiglia","essenziale-plus":"Essenziale Plus",essenziale:"Essenziale",aziende:"Aziende (Corporate Care)"}},
 en:{none:"Not given",profilo:"Profile",da:"Came from",modo:"Meeting",quando:"When",lingua:"Language",nome:"Name",email:"Email",nota:"Need",consenso:"Consent",si:"given (demo version)",no:"not given",generic:"Not sure yet",err:"To prepare the request we need your name, email and the consent box.",livello:"Suggested path",colloquio:"Call with a coordinator",self:"Self-serve membership, with a call if you wish",livelli:{patrimonio:"Patrimonio",famiglia:"Family","essenziale-plus":"Essential Plus",essenziale:"Essential",aziende:"Companies (Corporate Care)"}}}[L];
var q=new URLSearchParams(location.search);
var personas=[];
fetch(ASSETS+"prototipo-testi.json",{cache:"no-cache"}).then(function(r){return r.json()}).then(function(C){
  personas=C.personas;
  var sel=document.getElementById("pr-profilo");
  sel.innerHTML='<option value="generico">'+T.generic+"</option>"+personas.map(function(p){return '<option value="'+p.id+'">'+p[L].nome+"</option>"}).join("");
  var want=q.get("profilo"); if(!want){try{want=sessionStorage.getItem("nostos-prototipo-profilo")}catch(e){}}
  if(want&&personas.some(function(p){return p.id===want}))sel.value=want;
  var da=q.get("da");
  if(da){var c=document.getElementById("pr-context");c.hidden=false;c.textContent=T.da+": "+da;}
  update();
});
var context=document.getElementById("pr-context");
var extraContext=(function(){
  var it=L==="it",rows=[];
  var da=q.get("da")||"";
  var town=q.get("comune");
  if(town&&/^guida\/(en\/)?comuni\.html(?:\?[^#]*)?#.+/.test(da)){
    rows.push([it?"Comune":"Town",town.slice(0,100)]);
  }
  var maps={
    gps_profilo:{label:it?"Profilo scelto nella Plancia GPS":"Profile selected in the roadmap",values:it?{pensionato:"Pensionato",imprenditore:"Imprenditore / HNWI",famiglia:"Famiglia / Lavoro da remoto",studente:"Studente / Visiting faculty"}:{pensionato:"Retiree",imprenditore:"Entrepreneur / HNWI",famiglia:"Family / Remote work",studente:"Student / Visiting faculty"}},
    gps_origine:{label:it?"Provenienza":"Coming from",values:it?{"us-uk":"USA / UK",ue:"UE","extra-ue":"Extra-UE"}:{"us-uk":"USA / UK",ue:"EU","extra-ue":"Non-EU"}},
    gps_arrivo:{label:it?"Arrivo previsto":"Expected arrival",values:it?{"3m":"Entro 3 mesi","3-12m":"Tra 3 e 12 mesi",esploro:"Fase esplorativa"}:{"3m":"Within 3 months","3-12m":"In 3 to 12 months",esploro:"Just exploring"}}
  };
  if(/^(index\.html|en\/|en\/index\.html)?(?:\?[^#]*)?#gps-plancia$/.test(da)){
    Object.keys(maps).forEach(function(k){
      var v=q.get(k),m=maps[k];
      if(v&&Object.prototype.hasOwnProperty.call(m.values,v))rows.push([m.label,m.values[v]]);
    });
  }

  if(["quiz.html","en/quiz.html"].indexOf(da)>=0){
    var quizMaps={"it":{"quiz_situazione":{"label":"Progetto dal quiz","values":{"pensione":"Vivere qui in pensione","remoto":"Lavorare da remoto o in proprio","lavoro":"Lavorare come dipendente","casa":"Comprare una casa","famiglia":"Trasferirmi con i figli","patrimonio":"Organizzare il mio patrimonio","impresa":"Aprire un B&B o un agriturismo","studio":"Studiare o fare ricerca","cittadinanza":"Chiedere la cittadinanza per discendenza","partner":"Raggiungere il mio partner","genitori":"Portare in Italia i miei genitori","problema":"Risolvere una pratica già iniziata","uscita":"Lasciare l'Italia o gestire un'eredità","azienda":"Trasferire dipendenti della mia azienda","altro":"Non ho ancora deciso"}},"quiz_cittadinanza":{"label":"Cittadinanza dal quiz","values":{"ue":"Unione europea (esclusa l'Italia)","it":"Italiana","uk":"Britannica","us":"Statunitense","extra":"Un altro Paese, anche Svizzera o Canada","skip":"Preferisco non indicarla"}},"quiz_quando":{"label":"Tempi dal quiz","values":{"esploro":"Sto solo esplorando","mesi":"Tra 3 e 12 mesi o più","presto":"Nei prossimi 90 giorni","qui":"Sono già in Toscana"}}},"en":{"quiz_situazione":{"label":"Project from quiz","values":{"pensione":"Retiring here","remoto":"Remote work or self-employment","lavoro":"Working as an employee","casa":"Buying a home","famiglia":"Moving with my children","patrimonio":"Organising my assets","impresa":"Opening a B&B or an agriturismo","studio":"Studying or doing research","cittadinanza":"Seeking citizenship by descent","partner":"Joining my partner","genitori":"Bringing my parents to Italy","problema":"Resolving an existing administrative issue","uscita":"Leaving Italy or dealing with an inheritance","azienda":"Relocating employees of my company","altro":"I haven't decided yet"}},"quiz_cittadinanza":{"label":"Citizenship from quiz","values":{"ue":"European Union (excluding Italy)","it":"Italian","uk":"British","us":"United States","extra":"Another country, including Switzerland or Canada","skip":"I'd rather not say"}},"quiz_quando":{"label":"Timing from quiz","values":{"esploro":"I'm just exploring","mesi":"In 3 to 12 months or later","presto":"Within the next 90 days","qui":"I'm already in Tuscany"}}}};
    Object.keys(quizMaps[L]).forEach(function(k){
      var m=quizMaps[L][k],v=q.get(k);
      if(v&&Object.prototype.hasOwnProperty.call(m.values,v))rows.push([m.label,m.values[v]]);
    });
  }
  if(context&&rows.length){
    var box=document.createElement("dl");box.id="pr-extra-context";
    rows.forEach(function(r){
      var dt=document.createElement("dt"),dd=document.createElement("dd");
      dt.textContent=r[0];dd.textContent=r[1];box.appendChild(dt);box.appendChild(dd);
    });
    context.insertAdjacentElement("afterend",box);
  }
  return rows;
})();
function val(id){var e=document.getElementById(id);return e?e.value.trim():""}
function update(){
  var pid=document.getElementById("pr-profilo").value;
  var p=personas.filter(function(x){return x.id===pid})[0];
  var modo=(form.querySelector("input[name=modo]:checked")||{}).parentElement;
  var rows=[
    [T.profilo,p?p[L].nome:T.generic],
    [T.livello,p?(p.percorso==="self-serve"?T.self:T.colloquio)+(p.livello?" · "+(T.livelli[p.livello]||p.livello):""):T.colloquio],
    [T.da,q.get("da")||T.none],
    [T.modo,modo?modo.textContent.trim():T.none],
    [T.quando,val("pr-quando")],
    [T.lingua,val("pr-lingua")],
    [T.nome,val("pr-nome")?"✓":T.none],
    [T.email,val("pr-email")?"✓":T.none],
    [T.nota,val("pr-nota")||T.none],
    [T.consenso,document.getElementById("pr-consenso").checked?T.si:T.no]
  ];
  rows=rows.slice(0,3).concat(extraContext,rows.slice(3));
  document.getElementById("pr-brief").innerHTML=rows.map(function(r){return "<dt>"+r[0]+"</dt><dd>"+String(r[1]).replace(/[&<>]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})+"</dd>"}).join("");
}
document.querySelectorAll(".pr-booking-link").forEach(function(a){a.addEventListener("click",function(e){e.preventDefault()})});
form.addEventListener("input",update); form.addEventListener("change",update);
form.addEventListener("submit",function(e){
  e.preventDefault();
  var err=document.getElementById("pr-err");
  var ok=val("pr-nome")&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val("pr-email"))&&document.getElementById("pr-consenso").checked;
  if(!ok){err.hidden=false;err.textContent=T.err;return}
  err.hidden=true;
  update();
  form.hidden=true;
  var d=document.getElementById("pr-done"); d.hidden=false; d.focus();
});
})();

/* v2.1.14 · cambio lingua: i dati inseriti restano solo in sessionStorage di questa scheda del browser.
   Mai nell'URL, mai inviati, mai in localStorage o cookie. I parametri di contesto (profilo, provenienza, quiz)
   restano nei link di lingua. */
(function(){
  var KEY="nostos-richiesta-demo";
  var form=document.getElementById("pr-form"); if(!form)return;
  var langLinks=[].slice.call(document.querySelectorAll(".lang a[hreflang]"));
  function isReq(a){return /(^|\/)(richiesta|request)\.html$/.test((a.getAttribute("href")||"").split(/[?#]/)[0]);}
  langLinks=langLinks.filter(isReq);
  function carryQuery(){
    if(!location.search)return;
    langLinks.forEach(function(a){var h=a.getAttribute("href").split(/[?#]/)[0];a.setAttribute("href",h+location.search);});
  }
  carryQuery();
  function idx(sel){return sel?sel.selectedIndex:-1;}
  function save(){
    try{
      var modo=form.querySelector("input[name=modo]:checked");
      var d={nome:document.getElementById("pr-nome").value,email:document.getElementById("pr-email").value,nota:document.getElementById("pr-nota").value,
        modo:modo?modo.value:null,quando:idx(document.getElementById("pr-quando")),lingua:idx(document.getElementById("pr-lingua")),
        profilo:document.getElementById("pr-profilo").value,consenso:document.getElementById("pr-consenso").checked,done:document.getElementById("pr-done")&&!document.getElementById("pr-done").hidden};
      sessionStorage.setItem(KEY,JSON.stringify(d));
    }catch(e){}
  }
  langLinks.forEach(function(a){a.addEventListener("click",save);});
  var saved=null; try{saved=JSON.parse(sessionStorage.getItem(KEY)||"null");sessionStorage.removeItem(KEY);}catch(e){}
  if(saved&&typeof saved==="object"){
    var set=function(id,v){var e=document.getElementById(id);if(e&&typeof v==="string")e.value=v;};
    set("pr-nome",saved.nome);set("pr-email",saved.email);set("pr-nota",saved.nota);
    if(saved.modo){var r=form.querySelector('input[name=modo][value="'+String(saved.modo).replace(/[^a-z]/g,"")+'"]');if(r)r.checked=true;}
    var q=document.getElementById("pr-quando"); if(q&&saved.quando>=0&&saved.quando<q.options.length)q.selectedIndex=saved.quando;
    var l=document.getElementById("pr-lingua"); if(l&&saved.lingua>=0&&saved.lingua<l.options.length)l.selectedIndex=saved.lingua;
    if(saved.consenso)document.getElementById("pr-consenso").checked=true;
    var sel=document.getElementById("pr-profilo");
    if(saved.profilo){
      var tries=0;(function wait(){
        if([].some.call(sel.options,function(o){return o.value===saved.profilo})){sel.value=saved.profilo;}
        else if(tries++<40){setTimeout(wait,50);return;}
        form.dispatchEvent(new Event("input",{bubbles:true}));
      })();
    }
    form.dispatchEvent(new Event("input",{bubbles:true}));
    form.dispatchEvent(new Event("change",{bubbles:true}));
  }
})();
