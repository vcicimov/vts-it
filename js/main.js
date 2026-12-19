(function(){var bar=document.querySelector(".bar"),btn=document.querySelector(".menu-btn");
if(bar&&btn){var set=function(o){bar.classList.toggle("open",o);btn.setAttribute("aria-expanded",o);btn.setAttribute("aria-label",o?"Menü schließen":"Menü öffnen")};
var items=bar.querySelectorAll(".nav-item");
var closeSubs=function(ex){items.forEach(function(it){if(it!==ex){it.classList.remove("sub-open");var t=it.querySelector(".sub-toggle");if(t)t.setAttribute("aria-expanded","false")}})};
items.forEach(function(it){var t=it.querySelector(".sub-toggle");if(!t)return;
t.addEventListener("click",function(e){e.stopPropagation();var o=!it.classList.contains("sub-open");closeSubs(it);it.classList.toggle("sub-open",o);t.setAttribute("aria-expanded",o)})});
btn.addEventListener("click",function(){closeSubs();set(!bar.classList.contains("open"))});
bar.querySelectorAll("nav a").forEach(function(a){a.addEventListener("click",function(){set(false);closeSubs()})});
document.addEventListener("click",function(e){if(!bar.contains(e.target))closeSubs()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){set(false);closeSubs()}})}
var els=document.querySelectorAll(".svc,.box,.facts,.map,section h2,section .lead,section form,.imp p,#ueber-uns p,.ab-person");
if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion:reduce)").matches){document.documentElement.classList.remove("js");return}
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;var el=en.target;el.classList.add("in");io.unobserve(el);
el.addEventListener("transitionend",function(e){if(e.target!==el)return;el.classList.remove("reveal","in");el.style.transitionDelay=""},{once:true})})},{threshold:.12,rootMargin:"0px 0px -40px 0px"});
els.forEach(function(el){el.classList.add("reveal");el.style.transitionDelay=(Array.prototype.indexOf.call(el.parentNode.children,el)%4)*80+"ms";io.observe(el)})})();
(function(){var b=document.getElementById("cb"),k="vts-hinweis";try{if(localStorage.getItem(k))b.hidden=true}catch(e){}
document.getElementById("cok").onclick=function(){b.hidden=true;try{localStorage.setItem(k,"1")}catch(e){}}})();
document.getElementById("f").addEventListener("submit",function(ev){ev.preventDefault();var d=new FormData(ev.target);
var body="Name: "+d.get("n")+"\nE-Mail: "+d.get("e")+"\n\n"+d.get("m");
location.href="mailto:info@example.de?subject="+encodeURIComponent("Anfrage über die Website")+"&body="+encodeURIComponent(body);});

document.querySelectorAll(".svc").forEach(function (d) {
  d.addEventListener("toggle", function () {
    if (!d.open) return;
    document.querySelectorAll(".svc[open]").forEach(function (o) {
      if (o !== d) o.open = false;
    });
  });
});

(function () {
  var dlg = document.getElementById("svc-dialog");
  var box = document.getElementById("svc-content");
  var dlgBox = dlg && dlg.querySelector(".dlg-box");
  if (!dlg || !dlg.showModal) return;

  document.querySelectorAll(".svc").forEach(function (card) {
    card.addEventListener("click", function () {
      var d = card.querySelector(".detail");
      box.innerHTML = d.innerHTML;
      dlg.setAttribute("aria-label", card.querySelector("h3").textContent);
      dlgBox.scrollTop = 0;
      dlg.showModal();
      dlgBox.scrollTop = 0;
    });
  });

  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  dlg.querySelector(".dlg-close").addEventListener("click", function () { dlg.close(); });
  dlg.querySelector(".dlg-cta").addEventListener("click", function () { dlg.close(); });
})();

document.querySelectorAll(".map").forEach(function (m) {
  var btn = m.querySelector("button");
  if (!btn) return;
  btn.addEventListener("click", function () {
    var f = document.createElement("iframe");
    f.src = m.dataset.src;
    f.title = "Karte: Standort von VTS IT-Solutions";
    f.loading = "lazy";
    f.referrerPolicy = "no-referrer-when-downgrade";
    f.allowFullscreen = true;
    m.innerHTML = "";
    m.appendChild(f);
  });
});

document.querySelectorAll('[data-modal-target]').forEach(function (link) {
  link.addEventListener('click', function (event) {
    event.preventDefault();
    var service = document.querySelector(link.dataset.modalTarget);
    var button = service && service.querySelector('.more-btn');
    if (button) button.click();
  });
});