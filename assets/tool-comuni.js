/* Nostos v2.0.1 - Confronto comuni. Dati: schede comunali del sito e ISPRA IdroGEO. */
(function(){
"use strict";
var T=window.T2,EN=T.EN,esc=T.esc,out=document.getElementById("t2-out"),pick=document.getElementById("t2-pick"),prov=document.getElementById("t2-prov"),only=document.getElementById("t2-only");
function L(it,en){return EN?en:it}
var G=T.D.guida,R,S,sel=[],keys=[];
function pct(v){return (Math.round(v*10)/10).toLocaleString(EN?"en-GB":"it-IT",{minimumFractionDigits:1,maximumFractionDigits:1})+"%"}
function card(title,body){return '<section class="t2-card"><h2>'+esc(title)+'</h2>'+body+'</section>'}
function parse(c){var d=new DOMParser().parseFromString(c.html,"text/html"),p=d.querySelector("article p"),src=[];
 [].forEach.call(d.querySelectorAll(".src a"),function(a){var u=a.getAttribute("href");if(/^https?:/.test(u))src.push([u,a.textContent.replace(/\s*↗\s*$/,"")])});
 return {text:p?p.textContent:"",src:src}}
function selects(){var f=prov.value,n=pick.getAttribute("data-n")|0;
 [].forEach.call(pick.querySelectorAll("select"),function(s,i){var cur=sel[i]||"";s.innerHTML=(i===2?'<option value="">'+esc(L("— nessun terzo comune —","— no third town —"))+'</option>':'')+keys.filter(function(k){return !f||R[k].prov===f||k===cur}).map(function(k){return '<option value="'+k+'"'+(k===cur?" selected":"")+'>'+esc(R[k].n)+" ("+esc(R[k].prov)+")</option>"}).join("")})}
function getState(){var ks=sel.filter(function(k,i){return k&&sel.indexOf(k)===i});return {c:ks.join(",")}}
function render(){var ks=sel.filter(function(k,i){return k&&sel.indexOf(k)===i});
 var cols=function(fn){return '<div class="t2-cols" style="--n:'+ks.length+'">'+ks.map(function(k){return '<div class="t2-cell"><h4>'+esc(R[k].n)+'</h4>'+fn(k)+'</div>'}).join("")+'</div>'};
 var h=card(L("Carta d'identità","At a glance"),cols(function(k){var c=R[k],cards=S[k].cards,v=cards.filter(function(x){return x.v}).length;
   return '<p>'+esc(L("Provincia di ","Province of "))+esc(c.prov)+'<br>'+v+" "+esc(L("schede verificate su","verified cards out of"))+" "+cards.length+'</p>'+
   '<p>'+esc(L("Residenti in aree a frana elevata o molto elevata","Residents in high or very high landslide-hazard areas"))+': <strong>'+pct(c.fr)+'</strong></p><div class="t2-bar" aria-hidden="true"><i style="width:'+Math.min(100,c.fr)+'%"></i></div>'+
   '<p>'+esc(L("Residenti in aree a pericolosità idraulica media","Residents in medium flood-hazard areas"))+': <strong>'+pct(c.al)+'</strong></p><div class="t2-bar" aria-hidden="true"><i style="width:'+Math.min(100,c.al)+'%"></i></div>'+
   '<div class="t2-links">'+T.a(G+"comuni.html#"+k,L("Scheda completa del comune","Full town page"))+T.a("https://idrogeo.isprambiente.it/app/pir/c/"+parseInt(c.istat,10),"ISPRA IdroGEO",true)+'</div>'})+'<p class="t2-hint">'+esc(L("Indicatori ISPRA per l'intero comune, letti il 15/12/2026: non descrivono un singolo indirizzo.","ISPRA indicators for the whole municipality, read on 15 December 2026: they do not describe a specific address."))+'</p>');
 var ids=[];ks.forEach(function(k){S[k].cards.forEach(function(c){if(ids.indexOf(c.id)<0)ids.push(c.id)})});
 var body="";ids.forEach(function(id,n){var found=ks.map(function(k){return S[k].cards.filter(function(c){return c.id===id})[0]});
  if(only.checked&&found.filter(function(c){return c&&c.v}).length<ks.length)return;
  var label=T.D.themes[id]||id,nv=found.filter(function(c){return c&&c.v}).length;
  body+='<details class="t2-item t2-theme"'+(body?"":" open")+'><summary>'+esc(label)+' <span class="t2-badge '+(nv===ks.length?"ok":"warn")+'">'+nv+"/"+ks.length+" "+esc(L("verificate","verified"))+'</span></summary>'+
  cols(function(k){var c=found[ks.indexOf(k)];if(!c)return '<p>'+esc(L("Nessuna scheda per questo tema.","No card for this topic."))+'</p>';var x=parse(c);
   return '<span class="t2-badge '+(c.v?"ok":"no")+'">'+esc(c.v?L("Verificata","Verified"):L("Non verificata","Not verified"))+'</span><p><strong>'+esc(c.t)+'</strong></p><p>'+esc(x.text)+'</p><div class="t2-links">'+x.src.map(function(a){return T.a(a[0],a[1],true)}).join("")+'</div>'})+
  T.links([id])+'</details>'});
 h+=card(L("Tema per tema","Topic by topic"),body||'<p>'+esc(L("Nessun tema è verificato in tutti i comuni scelti.","No topic is verified in every selected town."))+'</p>');
 out.innerHTML=h}
var B=T.D.base,lg=EN?"en":"it";
Promise.all([fetch(B+"data/comuni-rischio.json").then(function(r){return r.json()}),fetch(B+"assets/comuni-schede-"+lg+".json").then(function(r){if(!r.ok)throw 0;return r.json()})]).then(function(a){
 R=a[0].comuni;S=a[1];keys=Object.keys(S).filter(function(k){return R[k]}).sort(function(x,y){return R[x].n.localeCompare(R[y].n,"it")});
 var q=(T.read().get("c")||"").split(",").filter(function(k){return keys.indexOf(k)>-1});sel=q.length>=2?q.slice(0,3):["firenze","lucca",""];
 var ps=keys.map(function(k){return R[k].prov}).filter(function(p,i,a){return a.indexOf(p)===i}).sort();prov.innerHTML='<option value="">'+esc(L("Tutte le province","All provinces"))+'</option>'+ps.map(function(p){return '<option>'+esc(p)+'</option>'}).join("");
 T.mountShare(document.getElementById("t2-share"),getState);selects();render();
 prov.addEventListener("change",selects);only.addEventListener("change",render);
 pick.addEventListener("change",function(e){var i=[].indexOf.call(pick.querySelectorAll("select"),e.target);if(i<0)return;sel[i]=e.target.value;render()});
}).catch(function(){out.innerHTML='<p class="t2-card">'+esc(L("Non è stato possibile caricare i dati. Riprovi o apra la pagina dei comuni nella Guida.","The data could not be loaded. Try again or open the towns page in the Guide."))+'</p>'});
})();
