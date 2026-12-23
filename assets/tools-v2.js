/* Nostos v2.0.1 - helper comuni. Nessun cookie, nessuna memoria del browser. */
(function(){
"use strict";
var H=document.documentElement,EN=H.getAttribute("lang")==="en";
var mt=document.querySelector(".menu-t"),nav=document.querySelector(".nav");
if(mt&&nav)mt.addEventListener("click",function(){var o=nav.classList.toggle("open");mt.setAttribute("aria-expanded",o)});
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
var el=document.getElementById("t2-data"),D=el?JSON.parse(el.textContent):{};
/* stato letto dal frammento solo se l'utente apre un link condiviso; mai scritto automaticamente */
function read(){return new URLSearchParams(location.hash.slice(1))}
function buildLink(o){var p=new URLSearchParams();Object.keys(o).forEach(function(k){if(o[k]!==""&&o[k]!=null&&o[k]!==false)p.set(k,o[k]===true?"1":String(o[k]))});var qs=p.toString();return location.origin+location.pathname+location.search+(qs?"#"+qs:"")}
function copyText(text,cb){
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(text).then(function(){cb(true)},function(){fallbackCopy(text,cb)});
 }else{fallbackCopy(text,cb)}
}
function fallbackCopy(text,cb){
 try{
  var ta=document.createElement("textarea");ta.value=text;ta.setAttribute("readonly","");ta.style.position="fixed";ta.style.left="-9999px";
  document.body.appendChild(ta);ta.select();var ok=document.execCommand("copy");document.body.removeChild(ta);cb(!!ok);
 }catch(e){cb(false)}
}
function mountShare(host,getState){
 if(!host)return;
 var btnLabel=EN?"Copy link with these choices":"Copia link con queste scelte";
 var note=EN?"The copied link includes your choices in the page address (#...): share it only with people you choose. Until you open a shared link, the page address does not change.":"Il link copiato include le Sue scelte nell’indirizzo della pagina (#...): lo condivida solo con chi desidera. Finché non apre un link condiviso, l’indirizzo non cambia.";
 host.className="t2-share";
 host.innerHTML='<div class="t2-share-row"><button type="button" class="t2-share-btn">'+esc(btnLabel)+'</button><span class="t2-share-msg" role="status" aria-live="polite"></span></div><p class="t2-hint t2-share-note">'+esc(note)+'</p>';
 var btn=host.querySelector(".t2-share-btn"),msg=host.querySelector(".t2-share-msg");
 btn.addEventListener("click",function(){
  var url=buildLink(getState());
  btn.setAttribute("data-last-url",url);
  copyText(url,function(ok){
   msg.textContent=ok?(EN?"Link copied.":"Link copiato."):(EN?"Link ready: ":"Link pronto: ")+ (ok?"":url);
  });
 });
}
function a(href,label,ext){return '<a href="'+esc(href)+'"'+(ext?' target="_blank" rel="noopener"':'')+'>'+esc(label)+(ext?' ↗':' →')+'</a>'}
function links(ids,extra){var out=[];(ids||[]).forEach(function(id){var k=D.kb[id];if(!k)return;out.push(a(k.u,(EN?"Card: ":"Scheda: ")+k.t));(k.j||[]).forEach(function(j){out.push(a(j[0],"Journal: "+j[1]))});(k.f||[]).forEach(function(f){out.push(a(f[0],(EN?"Source: ":"Fonte: ")+f[1],true))})});
 (extra||[]).forEach(function(x){out.push(a(x[0],x[1],/^https?:/.test(x[0])))});
 var seen={};out=out.filter(function(s){if(seen[s])return false;seen[s]=1;return true});return '<div class="t2-links">'+out.join("")+'</div>'}
window.T2={EN:EN,esc:esc,D:D,read:read,buildLink:buildLink,mountShare:mountShare,a:a,links:links};
})();
