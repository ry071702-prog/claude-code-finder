(function(){
  var ups = window.CCF_UPDATES || [];
  function esc(v){ return String(v==null?"":v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
  var el = document.getElementById("updList");
  el.innerHTML = ups.map(function(u){
    var links = (u.links||[]).map(function(l){
      return '<a class="upd-src" href="'+esc(l.url)+'" target="_blank" rel="noopener noreferrer">'+esc(l.name)+' ↗</a>';
    }).join("");
    return '<article class="upd-item reveal">'+
      '<div class="upd-meta"><span class="upd-period">'+esc(u.period)+'</span>'+
      '<span class="upd-tag">'+esc(u.tag)+'</span></div>'+
      '<div class="upd-main"><h3>'+esc(u.title)+'</h3>'+
      '<p>'+esc(u.summary)+'</p>'+
      (links? '<div class="upd-srcs"><span class="upd-verified">Verified via</span>'+links+'</div>':"")+
      '</div></article>';
  }).join("");

  // ---- 公式 CHANGELOG の要点（手書きの日本語　原文は転載しない）----
  // 2026-12-25 変更　ここは以前 window.CCF_CHANGELOG の英語原文 711 項目をそのまま描いていた
  // ほぼ空のページに他社の原文だけが載る形になっていたので、要点の日本語に差し替えた
  var cl = window.CCF_CHANGELOG_JA || {};
  var clEl = document.getElementById("changelogList");
  var srcEl = document.getElementById("clSrcLink");
  if(srcEl && cl.source){
    srcEl.innerHTML = '<a href="'+esc(cl.source)+'" target="_blank" rel="noopener noreferrer">CHANGELOG.md ↗</a>';
  }
  if(clEl){
    var versions = (cl.versions||[]);
    if(!versions.length){
      clEl.innerHTML = '<p class="updates-note">要点をまだ書けていません。公式の CHANGELOG を見てください。</p>';
    } else {
      clEl.innerHTML = versions.map(function(v, vi){
        var points = (v.points||[]).map(function(t){
          return '<li><span class="cl-text">'+esc(t)+'</span></li>';
        }).join("");
        return '<details class="cl-ver reveal"'+(vi===0?" open":"")+'>'+
          '<summary><span class="cl-ver-n">v'+esc(v.version)+'</span>'+
          '<span class="cl-ver-c">'+esc(v.breakdown||((v.items||0)+" 件"))+'</span></summary>'+
          '<p class="cl-headline">'+esc(v.headline)+'</p>'+
          '<ul class="cl-items">'+points+'</ul></details>';
      }).join("");
    }
  }

  var reveals = [].slice.call(document.querySelectorAll(".reveal"));
  if("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches){
    var io = new IntersectionObserver(function(ents){
      ents.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
    }, {rootMargin:"0px 0px -8% 0px"});
    reveals.forEach(function(x){ io.observe(x); });
  } else {
    reveals.forEach(function(x){ x.classList.add("in"); });
  }
})();
