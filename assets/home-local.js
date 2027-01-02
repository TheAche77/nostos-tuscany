(function(){
"use strict";
var cfg=window.NOSTOS_LOCAL;
if(!cfg)return;
var L=cfg.lang,D=cfg.dict,H=typeof document!=="undefined"?document.documentElement:null;
var available=new Set(cfg.available);
var gloss={de:"glossar.html",fr:"glossaire.html",nl:"woordenlijst.html"};
function norm(s){return String(s).replace(/\s+/g," ").trim();}
function translate(s){
 var v=norm(s);
 if(!v)return s;
 var out=null;
 if(Object.prototype.hasOwnProperty.call(D,v))out=D[v];
 else if(v.split(" · ").length>1){
   var parts=v.split(" · ");
   if(parts.some(function(p){return Object.prototype.hasOwnProperty.call(D,p);}))
    out=parts.map(function(p){return Object.prototype.hasOwnProperty.call(D,p)?D[p]:p;}).join(" · ");
 }
 if(out===null)return s;
 var pre=s.match(/^\s*/)[0],post=s.match(/\s*$/)[0];
 return pre+out+post;
}
function split(h){
 var m=/^([^?#]*)(\?[^#]*)?(#.*)?$/.exec(h);
 return {path:m[1],query:m[2]||"",hash:m[3]||""};
}
function map(h){
 if(!h||h[0]==="#"||/^(?:[a-z][a-z0-9+.-]*:|\/\/|\/)/i.test(h))return {href:h,fallback:null};
 var p=split(h),root;
 if(p.path.indexOf("../")===0)root=p.path.slice(3);
 else root="en/"+p.path;
 if(root==="en/index.html"||root==="en/"||root==="en")return {href:"index.html"+p.query+p.hash,fallback:null};
 if(root.indexOf("guida/en/")===0){
   var f=root.slice(9),target=f==="glossary.html"?gloss[L]:f;
   if((f==="scheda.html")&&p.query){
     var id=new URLSearchParams(p.query.slice(1)).get("id");
     if(id&&available.has("guida/"+L+"/"+id+".html"))return {href:"../guida/"+L+"/"+id+".html"+p.hash,fallback:null};
   }
   if(available.has("guida/"+L+"/"+target))return {href:"../guida/"+L+"/"+target+p.query+p.hash,fallback:null};
 }
 var key=root;
 if(!key||key.endsWith("/"))key+="index.html";
 var lang=cfg.pages[key];
 var q9=p.query; /* v2.1.14 */
 if(root.indexOf("strumenti/")===0&&!/[?&]lang=/.test(q9))q9=(q9?q9+"&":"?")+"lang="+L;
 return {href:(root.indexOf("en/")===0?"../":"../")+root+q9+p.hash,fallback:lang&&lang!==L?lang:null,strumentiLang:1};
}
function textNode(n){
 var el=n.parentElement;
 if(!el||el.closest("script,style,.lang,.local-lang,.llang-mark,.local-note"))return;
 var v=n.nodeValue,t=translate(v);
 if(t!==v)n.nodeValue=t;
}
function element(el){
 if(el.closest(".lang,.local-lang,.local-note"))return;
 ["aria-label","alt","title","placeholder"].forEach(function(a){
   if(el.hasAttribute(a)){var v=el.getAttribute(a),t=translate(v);if(v!==t)el.setAttribute(a,t);}
 });
 if(el.tagName==="A"&&el.hasAttribute("href")){
   var h=el.getAttribute("href");
   if(el.getAttribute("data-local-href")!==h){
     var m=map(h);
     el.setAttribute("href",m.href);
     el.setAttribute("data-local-href",m.href);
     var old=el.querySelector(":scope > .llang-mark");if(old)old.remove();
     if(m.fallback){
       el.setAttribute("hreflang",m.fallback);
       /* v2.1.14: se il testo del link indica gia' la lingua, non ripetere l'etichetta */
       if(new RegExp("\\("+m.fallback.toUpperCase()+"\\)").test(el.textContent)){m=Object.assign({},m,{fallback:null});}
     }
     if(m.fallback){
       var b=document.createElement("span");
       b.className="llang-mark";
       b.setAttribute("lang",m.fallback);
       b.textContent=" ("+m.fallback.toUpperCase()+")";
       b.style.fontSize=".78em";
       b.style.whiteSpace="nowrap";
       b.style.fontWeight="600";
       el.appendChild(b);
     }else el.removeAttribute("hreflang");
   }else{
     // If dynamic rendering replaced children, it also would be a new element normally.
   }
 }
}
function walk(root){
 if(root.nodeType===3){textNode(root);return;}
 if(root.nodeType!==1&&root.nodeType!==9)return;
 if(root.nodeType===1)element(root);
 var w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);
 while(w.nextNode()){var n=w.currentNode;if(n.nodeType===3)textNode(n);else element(n);}
}
function restore(){if(H.getAttribute("lang")!==L)H.setAttribute("lang",L);}
if(typeof module!=="undefined"&&module.exports){module.exports={map:map,translate:translate};return;}
var initial=new MutationObserver(function(){});
function start(){
 walk(document.documentElement);restore();
 new MutationObserver(function(ms){
   ms.forEach(function(m){
     if(m.type==="characterData")textNode(m.target);
     else if(m.type==="attributes"){
       if(m.target===H)restore();else if(m.target!==H){
         if(m.attributeName==="href")element(m.target);
         else element(m.target);
       }
     }else m.addedNodes.forEach(walk);
   });
   restore();
 }).observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["lang","href","aria-label","alt","title","placeholder"]});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
