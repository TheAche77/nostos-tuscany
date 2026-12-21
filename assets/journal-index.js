/* Nostos Tuscany · Journal Client-Side Index Filter (zero-cookie, zero-storage) */
(function(){
  "use strict";
  var root = document.getElementById("j-root");
  if(!root) return;
  var lang = root.getAttribute("data-lang") || "it";
  var src = root.getAttribute("data-index-src");
  var grid = document.getElementById("j-grid");
  var countEl = document.getElementById("j-count");
  var searchEl = document.getElementById("j-search");
  var resetBtn = document.getElementById("j-reset");
  var clusterWrap = document.getElementById("j-clusters");
  var profileWrap = document.getElementById("j-profiles");

  var state = { cluster: "all", profile: "all", q: "" };
  var data = { articles: [], clusters: [], profiles: [] };

  var L = lang === "en" ? {
    all: "All",
    shown: function(n, t){ return n === t ? (t + " verified articles") : (n + " of " + t + " articles"); },
    read: "Read article →",
    min: "min read",
    sources: "official sources",
    empty: "No articles match your current filters. Try clearing the search or choosing another theme.",
    err: "Could not load the article index."
  } : {
    all: "Tutti",
    shown: function(n, t){ return n === t ? (t + " articoli verificati") : (n + " di " + t + " articoli"); },
    read: "Leggi l'articolo →",
    min: "min di lettura",
    sources: "fonti ufficiali",
    empty: "Nessun articolo corrisponde ai filtri attuali. Prova a svuotare la ricerca o a cambiare tema.",
    err: "Impossibile caricare l'indice degli articoli."
  };

  function esc(s){
    return String(s || "").replace(/[&<>"']/g, function(c){
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
    });
  }

  function norm(s){
    return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }

  function buildChips(wrap, items, kind){
    if(!wrap) return;
    var html = '<button type="button" class="j-chip" data-kind="' + kind + '" data-val="all" aria-pressed="true">' + esc(L.all) + '</button>';
    for(var i=0;i<items.length;i++){
      var it = items[i];
      html += '<button type="button" class="j-chip" data-kind="' + kind + '" data-val="' + esc(it.id) + '" aria-pressed="false">' + esc(it.label) + ' (' + it.count + ')</button>';
    }
    wrap.innerHTML = html;
  }

  function syncChips(){
    var btns = root.querySelectorAll(".j-chip");
    for(var i=0;i<btns.length;i++){
      var b = btns[i];
      var k = b.getAttribute("data-kind");
      var v = b.getAttribute("data-val");
      b.setAttribute("aria-pressed", state[k] === v ? "true" : "false");
    }
  }

  function render(){
    var q = norm(state.q).trim();
    var terms = q ? q.split(/s+/).filter(Boolean) : [];
    var matched = [];
    for(var i=0;i<data.articles.length;i++){
      var a = data.articles[i];
      if(state.cluster !== "all" && a.cluster !== state.cluster) continue;
      if(state.profile !== "all" && (!a.profiles || a.profiles.indexOf(state.profile) === -1)) continue;
      if(terms.length){
        var hay = a._hay;
        var ok = true;
        for(var j=0;j<terms.length;j++){
          if(hay.indexOf(terms[j]) === -1){ ok = false; break; }
        }
        if(!ok) continue;
      }
      matched.push(a);
    }

    if(countEl) countEl.textContent = L.shown(matched.length, data.articles.length);
    if(!matched.length){
      grid.innerHTML = '<div class="j-empty">' + esc(L.empty) + '</div>';
      return;
    }
    var out = [];
    for(var k=0;k<matched.length;k++){
      var m = matched[k];
      out.push(
        '<article class="j-card">' +
          '<div class="j-card-meta">' +
            '<span class="j-badge">' + esc(m.clusterLabel) + '</span>' +
            '<span>' + esc(m.readMin) + ' ' + esc(L.min) + '</span>' +
          '</div>' +
          '<h2><a href="' + esc(m.href) + '">' + esc(m.title) + '</a></h2>' +
          '<p class="j-card-summary">' + esc(m.answer) + '</p>' +
          '<div class="j-card-foot">' +
            '<a class="j-card-link" href="' + esc(m.href) + '">' + esc(L.read) + '</a>' +
            '<span class="j-card-src">' + esc(m.sourcesCount) + ' ' + esc(L.sources) + '</span>' +
          '</div>' +
        '</article>'
      );
    }
    grid.innerHTML = out.join("");
  }

  root.addEventListener("click", function(e){
    var btn = e.target.closest ? e.target.closest(".j-chip") : null;
    if(!btn) return;
    var k = btn.getAttribute("data-kind");
    var v = btn.getAttribute("data-val");
    if(!k || !v) return;
    state[k] = v;
    syncChips();
    render();
  });

  if(searchEl){
    searchEl.addEventListener("input", function(){
      state.q = searchEl.value || "";
      render();
    });
  }

  if(resetBtn){
    resetBtn.addEventListener("click", function(){
      state.cluster = "all";
      state.profile = "all";
      state.q = "";
      if(searchEl) searchEl.value = "";
      syncChips();
      render();
    });
  }

  fetch(src)
    .then(function(r){ if(!r.ok) throw new Error(r.status); return r.json(); })
    .then(function(json){
      data = json;
      for(var i=0;i<data.articles.length;i++){
        var a = data.articles[i];
        a._hay = norm([a.title, a.answer, a.clusterLabel, (a.keywords || []).join(" ")].join(" "));
      }
      buildChips(clusterWrap, data.clusters || [], "cluster");
      buildChips(profileWrap, data.profiles || [], "profile");
      syncChips();
      render();
    })
    .catch(function(){
      if(grid) grid.innerHTML = '<div class="j-empty">' + esc(L.err) + '</div>';
    });
})();
