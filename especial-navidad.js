/*
 * Bloque «Especial Navidad» (Panadería El Progreso).
 * Se añade en Productos (antes del catálogo) y en el inicio (después de los productos destacados).
 * Desde el 7 de enero de 2027 (después de Reyes) el bloque deja de salir; sus productos pasan
 * a la pestaña «Navidad» del catálogo (eso lo hace productos-nuevos.js).
 */
(function () {
  var TRAS_REYES = new Date(2027, 0, 7, 0, 0, 0);
  var PRODUCTOS = [
    {
      img: "racimo",
      nombre: "Racimo de uvas",
      texto: "Bollos tiernos con nata, azúcar glas y fideos de colores, unidos en forma de racimo.",
      alt: "Racimo de uvas: bollos con nata, azúcar glas y fideos de colores",
    },
    {
      img: "roscon",
      pos: "50% 80%",
      nombre: "Roscón de Reyes",
      texto: "Relleno de nata, con fruta escarchada y azúcar glas.",
      alt: "Porciones de roscón de Reyes relleno de nata con fruta escarchada",
    },
    {
      img: "trenza",
      pos: "50% 85%",
      nombre: "Trenza de Navidad",
      texto: "Hojaldre trenzado con nueces, pasas y glaseado.",
      alt: "Trenza de Navidad de hojaldre con nueces, pasas y glaseado",
    },
    {
      img: "panettone",
      nombre: "Panettone de chocolate",
      texto: "Panettone de chocolate, listo para regalar.",
      alt: "Panettone de chocolate envuelto con lazo rojo",
    },
    {
      img: "turrones",
      nombre: "Turrones",
      texto: "Con pistacho o con nueces, cortados en barritas.",
      alt: "Barras de turrón cubiertas de pistacho y de nueces",
    },
  ];
  window.EP_NAVIDAD = PRODUCTOS;
  if (new Date() >= TRAS_REYES) return;

  var VIDEOS = [
    { v: "turrones", t: "Turrones" },
    { v: "canutillos", t: "Canutillos de chocolate" },
    { v: "tejas", t: "Tejas de almendra" },
  ];

  var CSS =
    ".en-sec{scroll-margin-top:96px;background:#f2e6d3;color:#2b1d15;padding:72px 24px 80px}" +
    ".en-in{max-width:1180px;margin:0 auto}" +
    ".en-k{display:block;font-family:'DM Mono',ui-monospace,monospace;font-size:12px;letter-spacing:.32em;text-transform:uppercase;color:#825438}" +
    ".en-h{font-family:'Cormorant Garamond Variable',Georgia,serif;font-weight:500;font-size:clamp(2.2rem,5vw,3.6rem);line-height:1.05;margin:14px 0 12px}" +
    ".en-p{font-family:'Manrope Variable',system-ui,sans-serif;font-size:16px;line-height:1.6;color:#6b5546;max-width:34rem;margin:0}" +
    ".en-g{display:grid;gap:20px;margin-top:40px;grid-template-columns:1fr}" +
    "@media (min-width:640px){.en-g{grid-template-columns:repeat(2,1fr)}}" +
    "@media (min-width:1024px){.en-g{display:flex;flex-wrap:wrap;justify-content:center;gap:28px}.en-g>.en-c{width:calc((100% - 56px)/3)}.en-sec{padding:104px 48px 112px}}" +
    ".en-c{background:#fff9f0;border-radius:20px;overflow:hidden;box-shadow:0 18px 40px -28px rgba(41,27,20,.45);display:flex;flex-direction:column}" +
    ".en-c img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;background:#e8d9c2}" +
    ".en-b{padding:20px 22px 24px}" +
    ".en-n{font-family:'Cormorant Garamond Variable',Georgia,serif;font-weight:500;font-size:26px;line-height:1.1;margin:0 0 8px}" +
    ".en-t{font-family:'Manrope Variable',system-ui,sans-serif;font-size:15px;line-height:1.55;color:#6b5546;margin:0}" +
    ".en-v{display:flex;gap:16px;margin-top:36px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin-left:-24px;margin-right:-24px;padding:0 24px}" +
    ".en-v::-webkit-scrollbar{display:none}" +
    ".en-vf{position:relative;flex:0 0 72%;margin:0;scroll-snap-align:start;border-radius:20px;overflow:hidden;background:#291b14;box-shadow:0 18px 40px -28px rgba(41,27,20,.45)}" +
    ".en-vf video{display:block;width:100%;aspect-ratio:4/5;object-fit:cover}" +
    ".en-vf figcaption{position:absolute;left:0;right:0;bottom:0;padding:40px 18px 16px;background:linear-gradient(0deg,rgba(23,14,9,.8),transparent);color:#fff9f0;font-family:'Cormorant Garamond Variable',Georgia,serif;font-size:22px;line-height:1.1}" +
    "@media (min-width:640px){.en-vf{flex-basis:calc((100% - 32px)/3)}.en-v{overflow:visible;margin:36px 0 0;padding:0}}" +
    ".en-f{margin-top:32px;display:flex;flex-wrap:wrap;align-items:center;gap:14px 22px;font-family:'Manrope Variable',system-ui,sans-serif;font-size:15px;color:#6b5546}" +
    ".en-btn{display:inline-flex;align-items:center;gap:10px;min-height:48px;padding:0 26px;border-radius:999px;background:#291b14;color:#fff9f0;text-decoration:none;font-family:'Manrope Variable',system-ui,sans-serif;font-weight:600;font-size:12px;letter-spacing:.16em;text-transform:uppercase}" +
    ".en-btn:hover{background:#825438}" +
    ".en-f a.en-tel{color:#825438;text-decoration:underline;text-underline-offset:3px}";

  function seccion(enInicio) {
    var s = document.createElement("section");
    s.className = "en-sec";
    s.id = "navidad";
    s.setAttribute("aria-label", "Especial Navidad");
    var tarjetas = PRODUCTOS.map(function (p) {
      return (
        '<article class="en-c"><img src="/images/navidad/' + p.img + '-600.webp" srcset="/images/navidad/' + p.img + "-600.webp 600w, /images/navidad/" +
        p.img + '.webp 1000w" sizes="(min-width:1024px) 360px, (min-width:640px) 50vw, 100vw" alt="' + p.alt + '"' + (p.pos ? ' style="object-position:' + p.pos + '"' : "") +
        ' loading="lazy" decoding="async" width="600" height="450"><div class="en-b"><h3 class="en-n">' + p.nombre + '</h3><p class="en-t">' + p.texto +
        "</p></div></article>"
      );
    }).join("");
    s.innerHTML =
      '<div class="en-in"><span class="en-k">Especial Navidad</span><h2 class="en-h">Dulces de Navidad</h2>' +
      '<p class="en-p">Nuestros dulces para estas fiestas. Pregunta en tienda por la disponibilidad de cada día.</p>' +
      '<div class="en-v">' + VIDEOS.map(function (x) {
        return '<figure class="en-vf"><video muted loop playsinline preload="none" poster="/video/navidad/' + x.v + '.jpg" aria-label="Vídeo: ' + x.t +
          '"><source src="/video/navidad/' + x.v + '.mp4" type="video/mp4"></video><figcaption>' + x.t + "</figcaption></figure>";
      }).join("") + "</div>" +
      '<div class="en-g">' + tarjetas + "</div>" +
      '<div class="en-f">' +
      (enInicio ? '<a class="en-btn" href="/productos/#navidad">Ver productos <span aria-hidden="true">→</span></a>' : "") +
      '<span>¿Quieres reservar? Llámanos al <a class="en-tel" href="tel:+34941251129">941 25 11 29</a></span></div></div>';
    return s;
  }

  function montar() {
    if (document.getElementById("navidad")) return;
    var ruta = location.pathname.replace(/\/+$/, "/");
    var ref = null, enInicio = false;
    if (ruta === "/productos/") ref = document.getElementById("productos");
    else if (ruta === "/") { ref = document.querySelector('section[aria-label="La voz de nuestros clientes"]'); enInicio = true; }
    if (!ref || !ref.parentNode) return;
    var st = document.createElement("style");
    st.textContent = CSS;
    document.head.appendChild(st);
    ref.parentNode.insertBefore(seccion(enInicio), ref);
    activarVideos();
    // las animaciones con scroll recalculan sus posiciones al cambiar el tamaño
    window.dispatchEvent(new Event("resize"));
    if (location.hash === "#navidad") {
      var n = document.getElementById("navidad");
      setTimeout(function () { n.scrollIntoView({ block: "start" }); }, 150);
    }
  }

  // los vídeos solo se cargan y reproducen cuando se ven en pantalla
  function activarVideos() {
    var vids = document.querySelectorAll("#navidad video");
    var quieto = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (quieto || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
        else v.pause();
      });
    }, { threshold: 0.35 });
    for (var i = 0; i < vids.length; i++) io.observe(vids[i]);
  }

  if (document.readyState === "complete") setTimeout(montar, 50);
  else window.addEventListener("load", function () { setTimeout(montar, 50); });
})();
