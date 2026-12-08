import{h as x}from"./main-0pD4kUBI.js";const u=x.holes,c=u.length,H=matchMedia("(prefers-reduced-motion: reduce)").matches,a=e=>document.getElementById(e),o=a("film"),m=a("sheet"),d=a("nums"),i=a("lb"),f=a("lbframe");let l=0;const b=e=>{const t=/^#hull-(\d{1,2})$/.exec(e||""),n=t?Number(t[1]):1;return n>=1&&n<=c?n:1},k=e=>(e-1+c)%c+1;function w(e){return e.flyover?`<video src="${e.flyover}" poster="${e.flyoverPoster||""}" autoplay muted loop playsinline controls aria-label="AI-flyover, hull ${e.number}"></video>`:`<div class="film-ph">
    <img src="${e.guideImage}" alt="" loading="lazy">
    <span class="big" aria-hidden="true">${e.number}</span>
    <div class="txt">
      <h3>Hull ${e.number}</h3>
      <p>AI-flyover kommer snart</p>
      <button class="btn ghost" type="button" data-yt="${e.youtubeId}">Se nuvarande filmklipp</button>
    </div>
  </div>`}function E(e){return`<div class="hd"><h2>Hull ${e.number}</h2><span class="pill">Par ${e.par}</span></div>
  <dl class="facts">
    <div><dt>Par</dt><dd>${e.par}</dd></div>
    <div><dt>Index</dt><dd>${e.index}</dd></div>
    <div><dt>Hull</dt><dd>${e.number}/18</dd></div>
  </dl>
  <table class="tee-table"><thead><tr><th>Tee</th><th>Lengde</th></tr></thead><tbody>
    <tr><td>Tee 51</td><td>${e.lengths[51]} m</td></tr>
    <tr><td>Tee 47</td><td>${e.lengths[47]} m</td></tr>
  </tbody></table>
  <div class="desc"><h3>Spilletips</h3><p>${e.description||"–"}</p></div>
  <figure><img src="${e.guideImage}" alt="Hullbilde, hull ${e.number}" decoding="async" width="1200" height="800"><figcaption class="gl">Hullbilde från klubben</figcaption></figure>`}function p(e,t){e.classList.remove("turn-next","turn-prev","fade"),e.offsetWidth,!H&&t&&e.classList.add(t)}function M(e,t){var h;const n=u[e-1];o.innerHTML=w(n),m.innerHTML=E(n),p(o,"fade"),p(m,t==="prev"?"turn-prev":t==="next"?"turn-next":null),[...d.children].forEach(($,L)=>$.setAttribute("aria-current",L+1===e?"true":"false")),(h=d.children[e-1])==null||h.scrollIntoView({inline:"center",block:"nearest"}),document.title=`Hull ${e} – Baneguide – Drøbak Golfklubb`}function r(e,t,{hash:n=!0}={}){e=k(e),e!==l&&(l=e,n&&history.replaceState(null,"",`#hull-${e}`),M(e,t))}d.innerHTML=u.map(e=>`<a href="#hull-${e.number}" aria-label="Hull ${e.number}">${e.number}</a>`).join("");d.addEventListener("click",e=>{const t=e.target.closest("a");if(!t)return;e.preventDefault();const n=Number(t.textContent);r(n,n>l?"next":"prev")});a("prev").addEventListener("click",()=>r(l-1,"prev"));a("next").addEventListener("click",()=>r(l+1,"next"));document.addEventListener("keydown",e=>{e.target.closest("input, textarea, select, [contenteditable]")||i.open||(e.key==="ArrowLeft"&&r(l-1,"prev"),e.key==="ArrowRight"&&r(l+1,"next"))});let s=null,v=null;const g=a("guide");g.addEventListener("touchstart",e=>{s=e.touches[0].clientX,v=e.touches[0].clientY},{passive:!0});g.addEventListener("touchend",e=>{if(s===null)return;const t=e.changedTouches[0].clientX-s,n=e.changedTouches[0].clientY-v;s=null,Math.abs(t)>50&&Math.abs(t)>Math.abs(n)*1.5&&r(l+(t<0?1:-1),t<0?"next":"prev")},{passive:!0});o.addEventListener("click",e=>{const t=e.target.closest("[data-yt]");t&&(f.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${t.dataset.yt}?autoplay=1&rel=0&modestbranding=1" title="Hullfilm, hull ${l}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`,i.showModal())});const y=()=>{i.close(),f.innerHTML=""};i.querySelector(".x").addEventListener("click",y);i.addEventListener("click",e=>{e.target===i&&y()});i.addEventListener("close",()=>{f.innerHTML=""});l=0;r(b(location.hash),null,{hash:!1});window.addEventListener("hashchange",()=>r(b(location.hash),null,{hash:!1}));
