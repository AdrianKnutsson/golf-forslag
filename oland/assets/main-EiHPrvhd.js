(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))f(t);new MutationObserver(t=>{for(const s of t)if(s.type==="childList")for(const c of s.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&f(c)}).observe(document,{childList:!0,subtree:!0});function i(t){const s={};return t.integrity&&(s.integrity=t.integrity),t.referrerPolicy&&(s.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?s.credentials="include":t.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function f(t){if(t.ep)return;t.ep=!0;const s=i(t);fetch(t.href,s)}})();const h={adress:"Rolighed 5, 9460 Brovst",telefon:"+45 9823 6623",mail:"kontoret@oeland-golfklub.dk",oppettider:["Marts, oktober og november: man., ons. og fre. kl. 09:30–11:30","April til september: alle hverdage kl. 09:00–12:00"],gammalSajt:"https://oeland-golfklub.dk/"},b="Forslag fra Adrian Knutsson, ikke klubbens officielle side",g=[{href:"/golf-forslag/oland/banen/",tekst:"Banen"},{href:"/golf-forslag/oland/baneguide/",tekst:"Baneguide"},{href:"/golf-forslag/oland/gaester/",tekst:"Gæster"},{href:"/golf-forslag/oland/golfskolen/",tekst:"Golfskole"},{href:"/golf-forslag/oland/medlemskab/",tekst:"Medlemskab"},{href:"/golf-forslag/oland/klubben/",tekst:"Klubben"},{href:"/golf-forslag/oland/kalender/",tekst:"Kalender"},{href:"/golf-forslag/oland/kontakt/",tekst:"Kontakt"}],v=[{href:"/",tekst:"Forside"},{href:"/golf-forslag/oland/banen/",tekst:"Banen og pay & play"},{href:"/golf-forslag/oland/baneguide/",tekst:"Baneguide med hullvideoer"},{href:"/golf-forslag/oland/gaester/",tekst:"Gæster, greenfee og arrangementer"},{href:"/golf-forslag/oland/golfskolen/",tekst:"Golfskole og golflektioner"},{href:"/golf-forslag/oland/medlemskab/",tekst:"Medlemskab og priser"},{href:"/golf-forslag/oland/booking/",tekst:"Booking og betaling"},{href:"/golf-forslag/oland/klubben/",tekst:"Klubben, bestyrelse og frivillige"},{href:"/golf-forslag/oland/klubber/",tekst:"Klubber i klubben"},{href:"/golf-forslag/oland/kalender/",tekst:"Kalender og matchplan"},{href:"/golf-forslag/oland/nyheder/",tekst:"Nyheder"},{href:"/golf-forslag/oland/sponsorer/",tekst:"Sponsorer"},{href:"/golf-forslag/oland/kontakt/",tekst:"Kontakt og åbningstider"},{href:"/golf-forslag/oland/privatlivspolitik/",tekst:"Privatlivspolitik"}],n={klubb:h,forslag:b,nav:g,alleSider:v},u=location.pathname.replace(/index\.html$/,""),p=e=>e===u||e!=="/"&&u.startsWith(e)?' aria-current="page"':"",a=e=>e.replace(/[&<>"]/g,r=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[r]),y=n.nav.map(e=>`<li><a href="${e.href}"${p(e.href)}>${a(e.tekst)}</a></li>`).join(""),$=n.alleSider.map(e=>`<li><a href="${e.href}"${p(e.href)}>${a(e.tekst)}</a></li>`).join(""),S=`
<div class="forslag-band" role="note">${a(n.forslag)}</div>
<header class="site-head" id="sidhuvud">
  <div class="wrap">
    <a class="logo" href="/golf-forslag/oland/"><span class="logo-merke" aria-hidden="true"></span>Øland Golfklub</a>
    <ul class="hovedlank" aria-label="Hovedmenu">${y}</ul>
    <button class="meny-knapp" type="button" aria-expanded="false" aria-controls="meny-panel"><span class="streck" aria-hidden="true"></span><span class="meny-text">Menu</span></button>
  </div>
</header>
<div class="meny-panel" id="meny-panel" hidden>
  <nav aria-label="Alle sider">
    <ul class="kol">${$}</ul>
    <p class="forslag-rad">${a(n.forslag)}. Klubbens officielle sajt: <a href="${n.klubb.gammalSajt}">oeland-golfklub.dk</a></p>
  </nav>
</div>`,o=n.klubb,L=`
<footer class="site-foot">
  <div class="wrap fot">
    <div>
      <h2>Øland Golfklub</h2>
      <p>${a(o.adress)}</p>
      <p><a href="tel:+4598236623">${a(o.telefon)}</a><br><a href="mailto:${o.mail}">${a(o.mail)}</a></p>
      <p>${o.oppettider.map(a).join("<br>")}</p>
    </div>
    <nav aria-label="Sidor i footern">
      <h2>Sider</h2>
      <ul>${n.alleSider.map(e=>`<li><a href="${e.href}">${a(e.tekst)}</a></li>`).join("")}</ul>
    </nav>
    <div>
      <h2>Om denne side</h2>
      <p>${a(n.forslag)}. Billeder, film og tekst fra klubbens egen sajt er ikke klubbens godkendte nye sajt; de skal stemmes af med klubben før publicering.</p>
      <p><a href="${o.gammalSajt}">Klubbens nuværende hjemmeside</a></p>
    </div>
  </div>
</footer>`;document.body.insertAdjacentHTML("afterbegin",S);document.body.insertAdjacentHTML("beforeend",L);document.documentElement.classList.add("js");const l=document.querySelector(".meny-knapp"),d=document.getElementById("meny-panel"),k=e=>{d.hidden=!1,requestAnimationFrame(()=>d.classList.toggle("is-open",e)),l.setAttribute("aria-expanded",String(e)),l.querySelector(".meny-text").textContent=e?"Luk":"Menu",e||setTimeout(()=>{d.classList.contains("is-open")||(d.hidden=!0)},260)};l.addEventListener("click",()=>{var r;const e=l.getAttribute("aria-expanded")!=="true";k(e),e&&((r=d.querySelector("a"))==null||r.focus({preventScroll:!0}))});document.addEventListener("keydown",e=>{e.key==="Escape"&&l.getAttribute("aria-expanded")==="true"&&(k(!1),l.focus())});const j=document.querySelector(".site-head"),m=()=>j.classList.toggle("is-scrolled",window.scrollY>40);m();window.addEventListener("scroll",m,{passive:!0});const A=matchMedia("(prefers-reduced-motion: reduce)");if(!A.matches&&"IntersectionObserver"in window){const e=new IntersectionObserver(r=>{for(const i of r)i.isIntersecting&&(i.target.classList.add("is-in"),e.unobserve(i.target))},{rootMargin:"0px 0px -8% 0px",threshold:.08});document.querySelectorAll("[data-reveal]").forEach(r=>e.observe(r))}else document.querySelectorAll("[data-reveal]").forEach(e=>e.classList.add("is-in"));
