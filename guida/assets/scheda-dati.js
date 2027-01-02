/* Dati della singola scheda dinamica. In caso di errore, ogni script torna ai dati completi. */
(function(){
 var id=new URLSearchParams(location.search).get('id')||'';
 if(!/^[a-z0-9-]+$/.test(id))return;
 var src=document.currentScript.src;
 var url=new URL('../data/schede/'+encodeURIComponent(id)+'.json',src).href;
 window.nostosCardId=id;
 window.nostosCard=fetch(url,{cache:'no-cache'}).then(function(r){
   if(!r.ok)return null;
   return r.json();
 }).then(function(d){
   return d&&Array.isArray(d.items)&&d.items.some(function(x){return x.id===id})&&d.comuni&&d.riassunti?d:null;
 }).catch(function(){return null;});
})();
