/* Nostos v2.0 - helper comuni. Nessun cookie, nessuna memoria del browser. */
(function(){
"use strict";
var H=document.documentElement,EN=H.getAttribute("lang")==="en";
var mt=document.querySelector(".menu-t"),nav=document.querySelector(".nav");
if(mt&&nav)mt.addEventListener("click",function(){var o=nav.classList.toggle("open");mt.setAttribute("aria-expanded",o)});
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
var el=document.getElementById("t2-data"),D=el?JSON.parse(el.textContent):{};
/* stato condivisibile solo nel frammento dell'indirizzo (non inviato al server) */
function read(){return new URLSearchParams(location.hash.slice(1))}
function write(o){var p=new URLSearchParams();Object.keys(o).forEach(function(k){if(o[k]!==""&&o[k]!=null&&o[k]!==false)p.set(k,o[k]===true?"1":o[k])});history.replaceState(null,"",location.pathname+location.search+"#"+p.toString())}
function a(href,label,ext){return '<a href="'+esc(href)+'"'+(ext?' target="_blank" rel="noopener"':'')+'>'+esc(label)+(ext?' \u2197':' \u2192')+'</a>'}
function links(ids,extra){var out=[];(ids||[]).forEach(function(id){var k=D.kb[id];if(!k)return;out.push(a(k.u,(EN?"Card: ":"Scheda: ")+k.t));(k.j||[]).forEach(function(j){out.push(a(j[0],"Journal: "+j[1]))});(k.f||[]).forEach(function(f){out.push(a(f[0],(EN?"Source: ":"Fonte: ")+f[1],true))})});
 (extra||[]).forEach(function(x){out.push(a(x[0],x[1],/^https?:/.test(x[0])))});
 var seen={};out=out.filter(function(s){if(seen[s])return false;seen[s]=1;return true});return '<div class="t2-links">'+out.join("")+'</div>'}
window.T2={EN:EN,esc:esc,D:D,read:read,write:write,a:a,links:links};
})();
