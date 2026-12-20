/*
 * Productos añadidos después de la web original (Panadería El Progreso):
 *  - «Donuts» pasa a llamarse «Berlinas» (con «donuts» de apoyo) y se añade la berlina glaseada.
 *  - Fritos de crema, bombas rellenas, canutillos de chocolate y tejas de almendra en el catálogo.
 * Las tarjetas nuevas usan el mismo diseño que las del catálogo y abren una ficha igual.
 */
(function () {
  var NUEVOS = [
    { id: "berlina-glaseada", nombre: "Berlina glaseada", cat: "Berlinas", tras: "Berlina de chocolate",
      texto: "Berlina casera, frita en nuestro obrador y glaseada. El donut de siempre.",
      alt: "Berlinas caseras recién fritas en la bandeja" },
    { id: "fritos-crema", nombre: "Fritos de crema", cat: "Bollería",
      texto: "Fritos rellenos de crema y rebozados en azúcar.",
      alt: "Fritos de crema rebozados en azúcar en la vitrina" },
    { id: "bombas", nombre: "Bombas rellenas", cat: "Bollería",
      texto: "Rellenas de crema, pistacho, Nutella o dulce de leche.",
      alt: "Bombas rellenas rebozadas en azúcar" },
    { id: "canutillos", nombre: "Canutillos de chocolate", cat: "Bollería",
      texto: "Hojaldre enrollado y relleno de chocolate, con azúcar glas.",
      alt: "Canutillos de hojaldre rellenos de chocolate" },
    { id: "tejas", nombre: "Tejas de almendra", cat: "Repostería",
      texto: "Finas y crujientes, con almendra laminada.",
      alt: "Tejas de almendra en su envase" },
  ];

  // Textos que cambian de «donuts» a «berlinas»
  var TEXTOS = {
    "Nuestros donuts": "Nuestras berlinas",
    "Nuestros donuts se hacen en el obrador, caseros y de elaboración propia, con todo el sabor de siempre.":
      "Nuestras berlinas, los donuts de toda la vida, se hacen en el obrador: caseras, de chocolate o glaseadas, con todo el sabor de siempre.",
    "Panes, bollería, donuts y repostería de elaboración propia. Consulta disponibilidad en tienda.":
      "Panes, bollería, berlinas (donuts) y repostería de elaboración propia. Consulta disponibilidad en tienda.",
    "Donuts caseros, hechos en nuestro obrador.":
      "Berlina casera bañada en chocolate. Los donuts de siempre, hechos en nuestro obrador.",
  };
  var IMG = "/images/productos/";

  function textoDonuts(nodo) {
    var el = nodo.parentNode;
    if (!el) return null;
    if (el.closest('[role="tab"]')) return "Berlinas";
    if (el.id === "ficha-titulo" || /font-serif/.test(el.className)) return "Berlina de chocolate";
    if (el.closest("dialog")) return "Berlinas";
    return "Berlinas · donuts";
  }

  function renombrar() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n, t, nuevo;
    while ((n = w.nextNode())) {
      if (n.parentNode && /^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)) continue;
      t = n.nodeValue.trim();
      nuevo = t === "Donuts" ? textoDonuts(n) : TEXTOS[t];
      if (nuevo && n.nodeValue !== nuevo) n.nodeValue = nuevo;
    }
    var b = document.querySelectorAll('[aria-label="Ver detalles de Donuts"]');
    for (var i = 0; i < b.length; i++) b[i].setAttribute("aria-label", "Ver detalles de Berlina de chocolate");
    var s = document.querySelector('section[aria-label="Nuestros donuts"]');
    if (s) s.setAttribute("aria-label", "Nuestras berlinas");
    // foto de la tarjeta y de la ficha de la berlina de chocolate
    var imgs = document.querySelectorAll('li img[src*="rosquillas"], dialog img[src*="rosquillas"]');
    for (var j = 0; j < imgs.length; j++) {
      var im = imgs[j];
      im.removeAttribute("srcset");
      if (im.getAttribute("src") !== IMG + "berlina-chocolate-720.webp") im.setAttribute("src", IMG + "berlina-chocolate-720.webp");
      im.setAttribute("alt", "Berlinas bañadas en chocolate en la vitrina");
    }
  }

  // ---------- tarjetas nuevas en el catálogo ----------
  var dialogo = null;
  function abrirFicha(p) {
    if (!dialogo) {
      dialogo = document.createElement("dialog");
      dialogo.className = "m-auto w-[min(980px,100vw)] max-w-none bg-transparent p-0 backdrop:bg-espresso/70 backdrop:backdrop-blur-sm max-md:mb-0 max-md:mt-auto max-md:w-full";
      dialogo.setAttribute("aria-labelledby", "pn-titulo");
      dialogo.innerHTML =
        '<div class="relative grid max-h-[92svh] overflow-y-auto rounded-t-[22px] bg-marfil text-tinta md:grid-cols-[1.05fr_1fr] md:rounded-[18px]">' +
        '<button type="button" data-cerrar class="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-marfil/90 text-tinta shadow transition-transform hover:rotate-90" aria-label="Cerrar ficha"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5"><path d="M6 6l12 12M18 6 6 18"></path></svg></button>' +
        '<div class="bg-crema p-3 md:p-4"><div class="overflow-hidden rounded-[14px]"><img data-f="img" sizes="(max-width: 767px) 100vw, 480px" decoding="async" class="aspect-square w-full bg-crema object-cover" alt=""></div></div>' +
        '<div class="flex flex-col p-6 md:p-9"><div class="flex flex-wrap items-center gap-2"><span data-f="cat" class="eyebrow text-tostado"></span></div>' +
        '<h3 id="pn-titulo" data-f="nombre" class="display mt-3 text-[2.4rem] md:text-[2.8rem]"></h3><p data-f="texto" class="mt-4 leading-relaxed text-tinta-suave"></p>' +
        '<p class="mt-7 border-y border-tinta/10 py-3 text-sm text-tinta-suave">Ingredientes, alérgenos y disponibilidad: <span class="text-tinta">pregunta en tienda</span>.</p>' +
        '<div class="mt-auto pt-8"><a href="tel:+34941251129" class="btn btn-primary w-full justify-center"><svg viewBox="0 0 24 24" fill="currentColor" class="h-4 w-4"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8Z"></path></svg> Llamar para consultar</a>' +
        '<p class="mt-3 text-center text-xs text-tinta-suave">Sin pagos online: consulta disponibilidad y recógelo en tienda.</p></div></div></div>';
      dialogo.addEventListener("click", function (e) {
        if (e.target === dialogo || e.target.closest("[data-cerrar]")) dialogo.close();
      });
      // que la rueda/scroll dentro de la ficha no mueva la página de fondo
      ["wheel", "touchmove"].forEach(function (ev) {
        dialogo.addEventListener(ev, function (e) { e.stopPropagation(); }, { passive: true });
      });
      document.body.appendChild(dialogo);
    }
    var q = function (k) { return dialogo.querySelector('[data-f="' + k + '"]'); };
    var im = q("img");
    im.src = p.grande || IMG + p.id + ".webp";
    im.srcset = p.grande ? "" : IMG + p.id + "-720.webp 720w, " + IMG + p.id + ".webp 1200w";
    im.alt = p.alt;
    q("cat").textContent = p.cat;
    q("nombre").textContent = p.nombre;
    q("texto").textContent = p.texto;
    if (!dialogo.open) dialogo.showModal();
  }

  function crearTarjeta(p) {
    var li = document.createElement("li");
    li.className = "lg:w-[calc((100%-6.25rem)/6)] pn-card";
    li.setAttribute("data-nuevo", p.id);
    li.innerHTML =
      '<button type="button" aria-label="Ver detalles de ' + p.nombre + '" class="group relative block w-full rounded-[14px] bg-white text-left shadow-[0_1px_0_rgba(41,27,20,0.06),0_18px_40px_-30px_rgba(41,27,20,0.5)] transition-[transform,box-shadow] duration-300 ease-out hover:shadow-[0_30px_60px_-28px_rgba(41,27,20,0.55)]">' +
      '<span class="block overflow-hidden rounded-t-[14px] bg-crema"><img src="' + (p.peque || IMG + p.id + "-720.webp") + '" alt="' + p.alt + '"' + (p.pos ? ' style="object-position:' + p.pos + '"' : "") + ' loading="lazy" decoding="async" width="720" height="720" class="aspect-square w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.08]"></span>' +
      '<span class="flex items-end justify-between gap-2 px-3 pb-3 pt-3 md:px-3.5"><span class="min-w-0"><span class="line-clamp-2 block min-h-[2.5em] font-serif text-[1.05rem] leading-tight text-tinta md:min-h-0 md:truncate md:text-[1.08rem]">' + p.nombre + "</span>" +
      '<span class="mt-0.5 block text-[0.8rem] text-tinta-suave">' + (p.cat === "Berlinas" ? "Berlinas · donuts" : p.cat) + "</span></span>" +
      '<span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-tinta/15 text-tinta-suave transition-all duration-300 group-hover:border-tostado group-hover:bg-tostado group-hover:text-marfil"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="h-3 w-3"><path d="M2 8h11M9 4l4 4-4 4"></path></svg></span></span></button>';
    li.querySelector("button").addEventListener("click", function () { abrirFicha(p); });
    return li;
  }

  // ---------- pestaña «Navidad» (desde el 7 de enero de 2027, cuando deja de salir el bloque de arriba) ----------
  var TRAS_REYES = new Date(2027, 0, 7, 0, 0, 0);
  var modoNavidad = false, pestana = null, clasesSel = "", clasesNo = "", reactSel = null;
  function productosNavidad() {
    return (window.EP_NAVIDAD || []).map(function (x) {
      return { id: "nav-" + x.img, nombre: x.nombre, cat: "Navidad", texto: x.texto, alt: x.alt, pos: x.pos,
        peque: "/images/navidad/" + x.img + "-600.webp", grande: "/images/navidad/" + x.img + ".webp" };
    });
  }
  function ponerPestana(lista) {
    if (pestana || new Date() < TRAS_REYES || !window.EP_NAVIDAD) return;
    var tabs = document.querySelectorAll('#productos [role="tab"]');
    var sel = document.querySelector('#productos [role="tab"][aria-selected="true"]');
    var no = document.querySelector('#productos [role="tab"][aria-selected="false"]');
    if (!sel || !no) return;
    clasesSel = sel.className; clasesNo = no.className;
    pestana = no.cloneNode(false);
    pestana.textContent = "Navidad";
    pestana.setAttribute("data-navidad", "");
    tabs[tabs.length - 1].parentNode.appendChild(pestana);
    pestana.addEventListener("click", function () {
      if (modoNavidad) return;
      modoNavidad = true;
      reactSel = document.querySelector('#productos [role="tab"][aria-selected="true"]:not([data-navidad])');
      if (reactSel) { reactSel.className = clasesNo; reactSel.setAttribute("aria-selected", "false"); }
      pestana.className = clasesSel; pestana.setAttribute("aria-selected", "true");
      lista.classList.add("pn-navidad");
      actualizar();
    });
    // al pulsar otra pestaña se vuelve al catálogo normal
    pestana.parentNode.addEventListener("click", function (e) {
      var t = e.target.closest('[role="tab"]');
      if (!t || t === pestana || !modoNavidad) return;
      modoNavidad = false;
      if (reactSel) { reactSel.className = clasesSel; reactSel.setAttribute("aria-selected", "true"); }
      pestana.className = clasesNo; pestana.setAttribute("aria-selected", "false");
      lista.classList.remove("pn-navidad");
      actualizar();
    }, true);
  }

  var tarjetas = null;
  function colocarTarjetas() {
    var lista = document.querySelector("#productos ul");
    if (!lista) return;
    ponerPestana(lista);
    if (!tarjetas) tarjetas = NUEVOS.concat(pestana ? productosNavidad() : []).map(function (p) { return { p: p, li: crearTarjeta(p) }; });
    var activa = document.querySelector('#productos [role="tab"][aria-selected="true"]:not([data-navidad])');
    var filtro = modoNavidad ? "Navidad" : activa ? activa.textContent.trim() : "Todos";
    var propias = [].filter.call(lista.children, function (li) { return !li.hasAttribute("data-nuevo"); });
    tarjetas.forEach(function (t) {
      var ver = t.p.cat === "Navidad" ? filtro === "Navidad" : filtro === "Todos" || filtro === t.p.cat;
      if (!ver) { if (t.li.parentNode) t.li.remove(); return; }
      var ancla = null;
      if (t.p.tras) {
        propias.forEach(function (li) { if (li.textContent.indexOf(t.p.tras) !== -1) ancla = li; });
      }
      var antes = ancla ? ancla.nextSibling : null;
      if (ancla) {
        if (t.li.previousSibling !== ancla) lista.insertBefore(t.li, antes);
      } else if (t.li.parentNode !== lista || (t.li.nextSibling && !t.li.nextSibling.hasAttribute("data-nuevo"))) {
        lista.appendChild(t.li);
      }
    });
  }

  var pendiente = false;
  function actualizar() {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(function () {
      pendiente = false;
      renombrar();
      if (location.pathname.replace(/\/+$/, "/") === "/productos/") colocarTarjetas();
    });
  }

  var st = document.createElement("style");
  st.textContent = ".pn-card{animation:pnIn .6s cubic-bezier(.22,1,.36,1) both}@keyframes pnIn{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}" +
    "ul.pn-navidad>li:not([data-nuevo]){display:none!important}";
  document.head.appendChild(st);

  function iniciar() {
    actualizar();
    new MutationObserver(actualizar).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["aria-selected"] });
  }
  if (document.readyState === "complete") setTimeout(iniciar, 50);
  else window.addEventListener("load", function () { setTimeout(iniciar, 50); });
})();
