/*
 * Aviso de horario de Navidad (Panadería El Progreso).
 * Se muestra hasta el 1 de enero incluido y desaparece solo a partir del 2 de enero.
 * Para quitarlo antes: borrar este archivo y su <script> de las páginas.
 */
(function () {
  var FIN = new Date(2027, 0, 2, 0, 0, 0); // 2 de enero de 2027, hora local
  if (new Date() >= FIN) return;
  var CLAVE = "aviso-navidad-2026-cerrado";
  try { if (sessionStorage.getItem(CLAVE)) return; } catch (e) {}

  function montar() {
    if (document.getElementById("aviso-navidad")) return;
    var css =
      "#aviso-navidad{position:fixed;z-index:60;left:max(14px,env(safe-area-inset-left,0px));bottom:calc(14px + env(safe-area-inset-bottom,0px));" +
      "width:min(380px,calc(100vw - 92px));background:#291b14;color:#fff9f0;border:1px solid rgba(201,154,99,.45);border-radius:16px;" +
      "padding:16px 44px 16px 18px;box-shadow:0 18px 40px -18px rgba(0,0,0,.6);font-family:'Manrope Variable',system-ui,sans-serif;" +
      "font-size:14px;line-height:1.45;opacity:0;transform:translateY(12px);transition:opacity .5s ease,transform .5s ease}" +
      "#aviso-navidad.on{opacity:1;transform:none}" +
      "#aviso-navidad .an-k{display:block;font-family:'DM Mono',ui-monospace,monospace;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#c99a63;margin-bottom:6px}" +
      "#aviso-navidad .an-t{display:block;font-family:'Cormorant Garamond Variable',Georgia,serif;font-size:19px;line-height:1.2;margin-bottom:6px}" +
      "#aviso-navidad .an-c{color:#dfba8c}" +
      "#aviso-navidad button{position:absolute;top:8px;right:8px;width:32px;height:32px;border:0;border-radius:50%;background:transparent;color:#f2e6d3;font-size:20px;line-height:1;cursor:pointer}" +
      "#aviso-navidad button:hover{background:rgba(255,249,240,.1)}" +
      "@media (min-width:768px){#aviso-navidad{left:auto;right:24px;bottom:24px;width:380px}}" +
      "@media (prefers-reduced-motion:reduce){#aviso-navidad{transition:none}}";
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);

    var d = document.createElement("aside");
    d.id = "aviso-navidad";
    d.setAttribute("role", "region");
    d.setAttribute("aria-label", "Horario de Navidad");
    d.innerHTML =
      '<span class="an-k">Horario de Navidad</span>' +
      '<span class="an-t">25 y 31 de diciembre y 1 de enero: abrimos de 6:00 a 14:30</span>' +
      '<span class="an-c">El 1 de enero, churros con chocolate caliente artesano.</span>' +
      '<button type="button" aria-label="Cerrar aviso">×</button>';
    d.querySelector("button").addEventListener("click", function () {
      d.classList.remove("on");
      try { sessionStorage.setItem(CLAVE, "1"); } catch (e) {}
      setTimeout(function () { d.remove(); }, 500);
    });
    document.body.appendChild(d);
    // en móvil la portada tiene el botón principal abajo: el aviso aparece al bajar un poco
    function mostrar() { d.classList.add("on"); }
    if (window.innerWidth >= 768 || window.scrollY > window.innerHeight * 0.7) setTimeout(mostrar, 1200);
    else {
      var onScroll = function () {
        if (window.scrollY > window.innerHeight * 0.7) { window.removeEventListener("scroll", onScroll); mostrar(); }
      };
      window.addEventListener("scroll", onScroll, { passive: true });
    }
  }

  // después de que la página termine de cargar, para no interferir con su arranque
  if (document.readyState === "complete") setTimeout(montar, 300);
  else window.addEventListener("load", function () { setTimeout(montar, 300); });
})();
