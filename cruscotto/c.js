window.NX=(function(){
var KS="nostos_cr_k";
function b64(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u;}
function ub64(u){var s="";for(var i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return btoa(s);}
function meta(){return fetch("data/kdf.json",{cache:"no-store"}).then(function(r){return r.json();});}
function derive(pw){return meta().then(function(m){return crypto.subtle.importKey("raw",new TextEncoder().encode(pw),"PBKDF2",false,["deriveBits"]).then(function(k){return crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:b64(m.salt),iterations:m.iter},k,256);});}).then(function(bits){return new Uint8Array(bits);});}
function imp(raw){return crypto.subtle.importKey("raw",raw,{name:"AES-GCM"},false,["decrypt"]);}
function dec(raw,name){return Promise.all([imp(raw),fetch("data/"+name+".enc",{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error("fetch");return r.text();})]).then(function(a){var d=b64(a[1].trim());return crypto.subtle.decrypt({name:"AES-GCM",iv:d.slice(0,12)},a[0],d.slice(12));}).then(function(p){return new TextDecoder().decode(p);});}
function saved(){var v=null;try{v=sessionStorage.getItem(KS)||localStorage.getItem(KS);}catch(e){}return v?b64(v):null;}
function save(raw,remember){try{sessionStorage.setItem(KS,ub64(raw));if(remember)localStorage.setItem(KS,ub64(raw));}catch(e){}}
function forget(){try{sessionStorage.removeItem(KS);localStorage.removeItem(KS);}catch(e){}}
return{derive:derive,dec:dec,saved:saved,save:save,forget:forget};
})();
