/* Prototipo v2.2 · percorso verso il colloquio (D-133). Offline: nessun invio, nessuno script esterno, nessun tracciamento.
   I testi stanno in assets/prototipo-testi.json e si possono sostituire senza toccare questo file. */
(function(){
"use strict";
var script=document.currentScript;
var ASSETS=script?script.src.replace(/[^\/]*$/,""):"";
var ROOT=ASSETS.replace(/assets\/$/,"");
var LOCKED=/(^|\/)(abbonamenti\.html|membership\.html|privacy\.html)$/.test(location.pathname)||/aea92dccc082374f6a665/.test(location.pathname);
if(LOCKED)return;
var path=location.pathname.replace(ROOT.replace(/^https?:\/\/[^\/]+/,""),"");
var file=path.split("/").pop()||"index.html";
if(path===""||/\/$/.test(path))path+="index.html"; /* v2.1.14: la radice vale index.html come pagina di provenienza */
var lang=(document.documentElement.lang||"it").slice(0,2);
var L=(lang==="it")?"it":"en"; /* DE/FR/NL: testi EN finché non c'è la traduzione */
var pageLangParam=new URLSearchParams(location.search).get("lang");
if(pageLangParam&&document.documentElement.getAttribute("data-fixed")!=="1"){L=pageLangParam==="it"?"it":"en";}
var inGuida=/^guida\//.test(path), inJournal=/journal\//.test(path), inTools=/^(strumenti|en\/tools)\//.test(path);
var isCard=false, cardId=null;
if(inGuida){
  if(/^scheda\.html$/.test(file)){cardId=new URLSearchParams(location.search).get("id");isCard=!!cardId;}
  else if(!/^(index|comuni|calendario|calendar|glossario|glossary)\.html$/.test(file)){cardId=file.replace(/\.html$/,"");isCard=true;}
}
var isArticle=inJournal&&file!=="index.html";
var isTool=inTools&&file!=="index.html";
var isEmergency=cardId&&/(^|-)(112|116117|118)(-|$)|emergenz|pronto-soccorso|guardia-medica/.test(cardId);
var KEY="nostos-prototipo-profilo";
function store(v){try{if(v===null)sessionStorage.removeItem(KEY);else sessionStorage.setItem(KEY,v)}catch(e){}}
function load(){try{return sessionStorage.getItem(KEY)}catch(e){return null}}
function reqUrl(persona,extra){
  var base=(L==="it")?"richiesta.html":"en/request.html";
  var q=new URLSearchParams();
  if(persona&&persona!=="generico")q.set("profilo",persona);
  q.set("da",path+(location.search||""));
  if(extra)Object.keys(extra).forEach(function(k){q.set(k,extra[k])});
  return ROOT+base+"?"+q.toString();
}
function membershipUrl(){return ROOT+(L==="it"?"abbonamenti.html":"en/membership.html")}
function el(tag,attrs,html){var e=document.createElement(tag);for(var k in attrs||{})e.setAttribute(k,attrs[k]);if(html!=null)e.innerHTML=html;return e}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

fetch(ASSETS+"prototipo-testi.json",{cache:"no-cache"}).then(function(r){return r.json()}).then(function(C){
  var needItems=isCard;
  var fullItems=function(){return fetch(ROOT+"guida/data/micro-bisogni.json",{cache:"no-cache"}).then(function(r){return r.json()}).catch(function(){return []})};
  var itemsP=needItems?(window.nostosCard&&window.nostosCardId===cardId?window.nostosCard.then(function(b){return b?b.items:fullItems()}):fullItems()):Promise.resolve([]);
  itemsP.then(function(items){init(C,Array.isArray(items)?items:(items.items||[]))});
}).catch(function(){});

function init(C,items){
  var ui=C.ui[L];
  var personas={};C.personas.forEach(function(p){personas[p.id]=p});
  headerCta(ui);
  chatSlot(ui);
  homeContact(ui);
  contextualNextSteps(C);
  if(!(isCard||isArticle||isTool))return;
  if((isArticle||isTool)&&/(^|-)(112|116117|118)(-|$)|emergenz|emergency|pronto-soccorso|guardia-medica|se-succede-il-peggio|allerte|sismic|seismic|weather-alerts/.test(file.replace(/\.html$/,'')))return;
  if(isEmergency)return; /* emergenze: resta solo il 112 */
  var inferred=infer(C,items);
  var chosen=load();
  var current=(chosen&&personas[chosen])?chosen:inferred;
  var mount=function(){place(render(C,personas,current,chosen&&personas[chosen]?"chosen":"auto"))};
  if(isCard&&/^scheda\.html$/.test(file)){
    var tries=0;(function wait(){if(document.querySelector(".g-srv, .g-foot, #g-scheda h1")||tries>40){mount()}else{tries++;setTimeout(wait,100)}})();
  } else mount();
  /* strumenti multilingua: se cambia la lingua della pagina, aggiorna i testi */
  if(isTool){new MutationObserver(function(){var nl=(document.documentElement.lang||"it").slice(0,2)==="it"?"it":"en";if(nl!==L){L=nl;ui=C.ui[L];var old=document.querySelector(".pp-block");if(old)old.remove();mount();headerCta(ui);}}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});}
}

function contextualNextSteps(C){
  var it=L==="it";
  function block(kind,title,text,label,href){
    var id="pp-context-title-"+kind;
    var b=el("section",{"class":"pp-block pp-context","aria-labelledby":id,"data-prototipo":kind});
    var top=el("div",{"class":"pp-top"});
    var eye=el("span",{"class":"pp-eyebrow"});eye.textContent=C.ui[L].eyebrow;
    var proto=el("span",{"class":"pp-proto"});proto.textContent=C.ui[L].proto;
    top.appendChild(eye);top.appendChild(proto);b.appendChild(top);
    var h=el("h3",{"id":id});h.textContent=title;b.appendChild(h);
    var p=el("p");p.textContent=text;b.appendChild(p);
    var actions=el("div",{"class":"pp-actions"});
    var a=el("a",{"class":"pp-btn primary","data-pp":"colloquio","href":href});a.textContent=label;
    actions.appendChild(a);b.appendChild(actions);
    var note=el("p",{"class":"pp-context-note"});
    note.textContent=it?"Versione dimostrativa: nessun dato viene inviato.":"Demo version: no data is sent.";
    b.appendChild(note);
    return b;
  }
  function valid(v){return v&&C.personas.some(function(p){return p.id===v})?v:null;}

  if(path==="guida/comuni.html"||path==="guida/en/comuni.html"){
    var updateTown=function(){
      var panel=document.getElementById("cm-panel"),pb=document.getElementById("cm-pb"),pt=document.getElementById("cm-pt");
      if(!panel||!pb||!pt)return;
      var key="";try{key=decodeURIComponent(location.hash.slice(1))}catch(e){return}
      var town=pb.querySelector("[data-prototipo=comune]");
      if(!key||key.indexOf("provincia-")===0){if(town)town.remove();return;}
      var name=pt.textContent.trim();
      if(!name||!pb.querySelector(".cm-sum"))return;
      if(town&&town.getAttribute("data-comune")===key)return;
      if(town)town.remove();
      var b=block("comune",
        (it?"Parliamo di ":"Let's talk about ")+name,
        it?"Prepari una richiesta di colloquio con un referente: riceverà anche il nome del comune.":"Prepare a request for a call with a coordinator, including the name of this town.",
        it?"Prenoti un colloquio":"Book a call",
        reqUrl(valid(load()),{"da":path+location.search+location.hash,"comune":name}));
      b.setAttribute("data-comune",key);
      pb.appendChild(b); /* In fondo al pannello, dopo le informazioni del comune. */
    };
    updateTown();
    new MutationObserver(updateTown).observe(document.body,{childList:true,subtree:true});
    window.addEventListener("hashchange",updateTown);
  }

  var gps=document.getElementById("gps-plancia");
  if(gps&&(path===""||path==="index.html"||path==="en/"||path==="en/index.html")){
    var out=document.getElementById("gps-out");
    var updateGps=function(){
      if(!out||!out.querySelector(".gps-disc")||!out.firstElementChild)return;
      var selected={},labels=[];
      ["profile","origin","when"].forEach(function(k){
        var b=gps.querySelector('.gps-pills[data-key="'+k+'"] [aria-checked="true"]');
        if(b){selected[k]=b.getAttribute("data-val");labels.push(b.textContent.trim());}
      });
      if(labels.length!==3)return;
      var sig=JSON.stringify(selected);
      var old=out.querySelector("[data-prototipo=gps]");
      if(old&&old.getAttribute("data-gps")===sig)return;
      if(old)old.remove();
      var pid=null;
      if(selected.profile==="studente")pid="studente-ricercatore";
      else if(selected.profile==="pensionato"&&selected.origin==="ue")pid="pensionato-ue";
      pid=valid(pid)||valid(load());
      var exploring=selected.when==="esploro";
      var b=block("gps",
        it?(exploring?"Vuole confrontarsi con un referente?":"Vuole preparare il Suo arrivo con un referente?"):
           (exploring?"Would you like to talk things through with a coordinator?":"Would you like to prepare for your arrival with a coordinator?"),
        it?"La richiesta di colloquio riporterà le scelte mostrate qui: "+labels.join(" · ")+".":
           "Your call request will include the choices shown here: "+labels.join(" · ")+".",
        it?"Prenoti un colloquio":"Book a call",
        reqUrl(pid,{"da":path+location.search+"#gps-plancia","gps_profilo":selected.profile,"gps_origine":selected.origin,"gps_arrivo":selected.when}));
      b.setAttribute("data-gps",sig);
      var disc=out.querySelector("p.gps-disc");
      if(disc&&disc.parentNode===out)disc.insertAdjacentElement("beforebegin",b);else out.appendChild(b);
    };
    updateGps();
    if(out)new MutationObserver(updateGps).observe(out,{childList:true});
  }
}

function infer(C,items){
  var M=C.mappa, slug=(cardId||file.replace(/\.html$/,""));
  if(isCard&&M.schede[slug])return M.schede[slug];
  if(isTool&&M.strumenti[slug])return M.strumenti[slug];
  if(isCard){
    var x=items.filter(function(i){return i.id===slug})[0];
    if(x){
      var pr=x.profili||[];
      for(var i=0;i<pr.length;i++){if(pr[i]!=="tutti"&&M.profili[pr[i]])return M.profili[pr[i]]}
      if(x.servizio_nostos&&M.servizi[x.servizio_nostos])return M.servizi[x.servizio_nostos];
    }
  }
  for(var j=0;j<M.parole.length;j++){if(new RegExp(M.parole[j][0]).test(slug))return M.parole[j][1]}
  return "generico";
}

function render(C,personas,pid,how){
  var ui=C.ui[L];
  var p=personas[pid];
  var t=p?p[L]:C.generico[L];
  var self=p&&p.percorso==="self-serve";
  var box=el("section",{"class":"pp-block","aria-labelledby":"pp-title","data-prototipo":"passo-successivo","data-profilo":pid});
  var chips=C.personas.map(function(q){return '<button type="button" data-p="'+q.id+'" aria-pressed="'+(q.id===pid)+'">'+esc(q[L].nome)+"</button>"}).join("")+'<button type="button" data-p="generico" aria-pressed="'+(pid==="generico")+'">'+esc(ui.generic)+"</button>";
  var secondary=self?'<a class="pp-btn primary" data-pp="self" href="'+membershipUrl()+'">'+esc(ui.secondarySelf)+'</a><a class="pp-btn ghost" data-pp="colloquio" href="'+reqUrl(pid)+'">'+esc(t.cta||ui.primary)+"</a>"
                   :'<a class="pp-btn primary" data-pp="colloquio" href="'+reqUrl(pid)+'">'+esc(t.cta||ui.primary)+'</a><a class="pp-btn ghost" data-pp="livelli" href="'+membershipUrl()+'">'+esc(ui.secondaryAppt)+"</a>";
  box.innerHTML='<div class="pp-top"><span class="pp-eyebrow">'+esc(ui.eyebrow)+'</span><span class="pp-proto">'+esc(ui.proto)+'</span></div>'+
    '<h2 id="pp-title">'+esc(t.titolo)+'</h2><p>'+esc(t.testo)+'</p>'+
    '<div class="pp-profile"><span>'+esc(ui.profileLabel)+': <b>'+esc(p?p[L].nome:ui.generic)+'</b> <small>('+esc(how==="chosen"?ui.profileChosen:ui.profileAuto)+')</small></span><button type="button" class="pp-change" aria-expanded="false">'+esc(ui.change)+'</button></div>'+
    '<div class="pp-chips" hidden role="group" aria-label="'+esc(ui.choose)+'">'+chips+'</div>'+
    '<div class="pp-actions">'+secondary+'</div>'+
    '<div class="pp-notes"><span>'+esc(ui.how)+'</span><span>'+esc(ui.brief)+'</span></div>';
  var ch=box.querySelector(".pp-change"), cw=box.querySelector(".pp-chips");
  ch.addEventListener("click",function(){var open=cw.hidden;cw.hidden=!open;ch.setAttribute("aria-expanded",String(open))});
  cw.addEventListener("click",function(e){var b=e.target.closest("button[data-p]");if(!b)return;var v=b.getAttribute("data-p");store(v==="generico"?null:v);var nb=render(C,personas,v,v==="generico"?"auto":"chosen");box.replaceWith(nb);nb.querySelector(".pp-chips").hidden=false;nb.querySelector(".pp-change").setAttribute("aria-expanded","true")});
  return box;
}

function place(box){
  if(document.querySelector(".pp-block"))return;
  var main=document.querySelector("main")||document.body;
  if(isCard){
    var srv=document.querySelector(".g-srv");
    if(srv){srv.insertAdjacentElement("afterend",box);return}
    var foot=document.querySelector(".g-foot");
    if(foot){foot.insertAdjacentElement("beforebegin",box);return}
  }
  if(isArticle){
    var cta=main.querySelector(".j-cta-btn");
    if(cta){var sec=cta.closest("section, aside, div.j-cta")||cta.parentElement;sec.insertAdjacentElement("afterend",box);return}
  }
  if(isTool){
    var kids=Array.prototype.filter.call(main.children,function(e){return !/^(SCRIPT|STYLE|LINK)$/.test(e.tagName)});
    var last=kids[kids.length-1];
    if(kids.length===1&&last.tagName==='DIV'){last.appendChild(box);return;}
    /* Add at the end of the tool's content without placing it inside interactive controls. */
    if(last&&/wrapper|wrap|container|tool/.test(last.className||'')&&last.tagName==='DIV'){last.appendChild(box);return;}
  }
  main.appendChild(box);
}

function fixLangSwitch(){
  if(!/^scheda\.html$/.test(file)||!inGuida)return;
  var id=new URLSearchParams(location.search).get("id");
  if(!id)return;
  document.querySelectorAll('a[hreflang]').forEach(function(a){
    var h=a.getAttribute("href")||"";
    if(!/(^|\/)scheda\.html$/.test(h))return;
    a.setAttribute("href",h+"?id="+encodeURIComponent(id));
    a.setAttribute("data-prototipo","lingua-con-id");
  });
}
fixLangSwitch();

function headerCta(ui){
  document.querySelectorAll('a[href]').forEach(function(a){
    var h=a.getAttribute("href")||"";
    if(!/#contatti$/.test(h))return;
    if(!a.classList.contains("btn"))return;
    var span=a.querySelector("span");
    var label=ui.header;
    if(span){span.textContent=label;a.querySelectorAll("span").forEach(function(s,i){if(i>0)s.remove()})}else a.textContent=label;
    a.setAttribute("href",reqUrl(load()));
    a.setAttribute("data-prototipo","header-colloquio");
  });
}

function homeContact(ui){
  var sec=document.getElementById("contatti");
  if(!sec||!/(^|\/)(en\/)?index\.html$/.test(path)&&!/\/$/.test(path))return;
  var form=sec.querySelector("form");
  if(!form)return;
  var it=L==="it";
  var box=el("div",{"class":"pr-card","data-prototipo":"contatti-home"});
  box.innerHTML='<span class="pp-proto" style="color:#8F4029;border-color:#8F4029">'+esc(ui.proto)+'</span>'+
    '<h3 style="font-size:28px;margin:10px 0 8px">'+(it?"Prenoti un colloquio con un referente":"Book a call with a coordinator")+'</h3>'+
    '<p>'+(it?"Versione dimostrativa: la richiesta si prepara nella pagina di prenotazione. Nessun dato viene inviato.":"Demo version: the request is prepared on the booking page. No data is sent.")+'</p>'+
    '<a class="pp-btn primary" href="'+reqUrl(load())+'">'+esc(ui.header)+"</a>";
  form.replaceWith(box);
  sec.querySelectorAll("h2").forEach(function(h){h.textContent=it?"Parliamo del Suo trasferimento.":"Let's talk about your move.";});
  var lede=sec.querySelector(".lede"); if(lede) lede.textContent=it?"Versione dimostrativa: da qui si apre la pagina di prenotazione del colloquio. Nessun dato viene inviato.":"Demo version: from here you open the call booking page. No data is sent.";
  sec.querySelectorAll(".chan span").forEach(function(sp){ if(/Modulo non ancora attivo|not live yet|not active yet/i.test(sp.textContent)) sp.textContent=it?"Versione dimostrativa: prenotazione del colloquio, senza invio.":"Demo version: call booking, no submission."; });
}

function chatSlot(ui){
  if(document.querySelector(".pp-chat-btn"))return;
  var b=el("button",{"class":"pp-chat-btn","type":"button","aria-expanded":"false","aria-controls":"pp-chat","data-slot":"assistente-futuro"},esc(ui.chatOpen));
  var p=el("div",{"class":"pp-chat pp-slot","id":"pp-chat","role":"dialog","aria-label":ui.chatTitle,"data-slot":"assistente-futuro","hidden":""});
  p.innerHTML='<button type="button" class="pp-chat-x" aria-label="'+esc(ui.chatClose)+'">×</button><h2>'+esc(ui.chatTitle)+'</h2><span class="pp-soon">'+esc(ui.chatSoon)+'</span><p>'+esc(ui.chatBody)+'</p><a class="pp-btn primary" href="'+reqUrl(load())+'">'+esc(ui.chatCta)+"</a>";
  b.addEventListener("click",function(){p.hidden=!p.hidden;b.setAttribute("aria-expanded",String(!p.hidden))});
  p.querySelector(".pp-chat-x").addEventListener("click",function(){p.hidden=true;b.setAttribute("aria-expanded","false");b.focus()});
  document.body.appendChild(b);document.body.appendChild(p);
}
})();
