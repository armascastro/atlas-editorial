(function () {
  const ITEMS = [
    { label: "Inicio", href: "/", color: "var(--darkgray)", icon: "home", match: (p) => p === "/" || p === "/index" || p === "/index.html" },
    { label: "Iniciativas editoriales", href: "/iniciativas-editoriales/", color: "var(--pastel-lavender)", icon: "book", match: (p) => p.startsWith("/iniciativas-editoriales") },
    { label: "Actores del ecosistema", href: "/actores-del-ecosistema/", color: "var(--pastel-mustard)", icon: "nodes", match: (p) => p.startsWith("/actores-del-ecosistema") },
    { sep: true },
    { label: "Colectivos fanzineros", href: "/tags/categoria/colectivo-fanzinero-grafica-y-autoedicion", color: "var(--pastel-lavender)", icon: "tag", match: (p) => p.includes("/tags/categoria/colectivo-fanzinero-grafica-y-autoedicion") },
    { label: "Microeditoriales", href: "/tags/categoria/microeditorial-sello-de-nicho", color: "var(--pastel-peach)", icon: "tag", match: (p) => p.includes("/tags/categoria/microeditorial-sello-de-nicho") },
    { label: "Autopublicación", href: "/tags/categoria/autopublicacion-proyecto-de-autorx", color: "var(--pastel-peach)", icon: "tag", match: (p) => p.includes("/tags/categoria/autopublicacion-proyecto-de-autorx") },
    { label: "Talleres gráficos", href: "/tags/categoria/taller-estudio-grafico", color: "var(--pastel-sage)", icon: "tag", match: (p) => p.includes("/tags/categoria/taller-estudio-grafico") },
    { label: "Editoriales consolidadas", href: "/tags/categoria/editorial-independiente-consolidada", color: "var(--pastel-pink)", icon: "tag", match: (p) => p.includes("/tags/categoria/editorial-independiente-consolidada") },
    { label: "Ferias", href: "/tags/categoria/feria", color: "var(--pastel-mustard)", icon: "tag", match: (p) => p.includes("/tags/categoria/feria") },
    { label: "Librerías", href: "/tags/categoria/libreria", color: "var(--pastel-blue)", icon: "tag", match: (p) => p.includes("/tags/categoria/libreria") },
    { sep: true },
    { label: "Metodología", href: "/metodologia/", color: "var(--pastel-sage)", icon: "book", match: (p) => p.startsWith("/metodologia") },
  ];

  const ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
    nodes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="12" cy="18" r="3"/><path d="M8.5 7.5 11 15.5"/><path d="M15.5 7.5 13 15.5"/></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2H2v10l9.29 9.29a1 1 0 0 0 1.41 0l8.59-8.59a1 1 0 0 0 0-1.41Z"/><circle cx="7" cy="7" r="1.5"/></svg>',
    chev: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  };

  function getActiveItem(pathname) {
    return ITEMS.find((it) => !it.sep && it.match(pathname)) || ITEMS[0];
  }

  function renderSwitcher() {
    const sidebar = document.querySelector(".page > #quartz-body > .sidebar.left");
    const explorer = sidebar ? sidebar.querySelector(".explorer") : null;
    if (!sidebar || !explorer) return;

    const existing = sidebar.querySelector(".ns-scope");
    if (existing) existing.remove();

    const pathname = window.location.pathname || "/";
    const active = getActiveItem(pathname);

    const scope = document.createElement("div");
    scope.className = "ns-scope";

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "ns-trigger";
    trigger.setAttribute("aria-expanded", "false");
    trigger.style.setProperty("--ns-topic", active.color);
    trigger.innerHTML = `
      <span class="ns-chip ns-trigger-chip">${ICONS[active.icon]}</span>
      <span class="ns-name">${active.label}</span>
      <span class="ns-chev">${ICONS.chev}</span>
    `;

    const menu = document.createElement("div");
    menu.className = "ns-menu";
    menu.setAttribute("role", "menu");

    for (const item of ITEMS) {
      if (item.sep) {
        const sep = document.createElement("div");
        sep.className = "ns-sep";
        menu.appendChild(sep);
        continue;
      }
      const isActive = item === active;
      const opt = document.createElement("a");
      opt.className = "ns-opt" + (isActive ? " is-active" : "");
      opt.href = item.href;
      opt.style.setProperty("--ns-topic", item.color);
      opt.innerHTML = `
        <span class="ns-chip">${ICONS[item.icon]}</span>
        <span class="ns-opt-name">${item.label}</span>
        <span class="ns-check">✓</span>
      `;
      opt.addEventListener("click", () => {
        scope.classList.remove("open");
        trigger.setAttribute("aria-expanded", "false");
      });
      menu.appendChild(opt);
    }

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = scope.classList.toggle("open");
      trigger.setAttribute("aria-expanded", String(open));
    });

    scope.appendChild(trigger);
    scope.appendChild(menu);
    sidebar.insertBefore(scope, explorer);
  }

  document.addEventListener("click", (e) => {
    const scope = document.querySelector(".ns-scope.open");
    if (scope && !scope.contains(e.target)) {
      scope.classList.remove("open");
      const btn = scope.querySelector(".ns-trigger");
      if (btn) btn.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const scope = document.querySelector(".ns-scope.open");
      if (scope) {
        scope.classList.remove("open");
        const btn = scope.querySelector(".ns-trigger");
        if (btn) btn.setAttribute("aria-expanded", "false");
      }
    }
  });

  function renderColophon() {
    const footer = document.querySelector("footer");
    if (!footer || footer.querySelector(".atlas-colophon")) return;
    const colophon = document.createElement("div");
    colophon.className = "atlas-colophon";
    colophon.innerHTML = `
      <p class="atlas-colophon-title">Colofón</p>
      <p>
        Desarrollado por
        <a href="https://www.instagram.com/rogmyarmas/" target="_blank" rel="noopener noreferrer">Rogmy Armas</a>
        con asesoría, inspiración y apoyo moral de
        <a href="https://kellogg.nd.edu/eduardo-febres" target="_blank" rel="noopener noreferrer">Eduardo Febres</a>,
        adaptando libremente la metodología desarrollada para
        <a href="https://morel.la" target="_blank" rel="noopener noreferrer">morel.la</a>.
      </p>
      <p>
        ¿Quieres construir un directorio, archivo o mapa interactivo como este? En
        <a href="https://refractaservicio.github.io/" target="_blank" rel="noopener noreferrer">refracta</a>
        diseñamos y desarrollamos proyectos de humanidades digitales a medida.
      </p>
    `;
    const ul = footer.querySelector("ul");
    if (ul) {
      footer.insertBefore(colophon, ul);
    } else {
      footer.prepend(colophon);
    }
  }

  document.addEventListener("nav", () => {
    renderSwitcher();
    renderColophon();
  });
  if (document.readyState !== "loading") {
    renderSwitcher();
    renderColophon();
  } else {
    document.addEventListener("DOMContentLoaded", () => {
      renderSwitcher();
      renderColophon();
    });
  }
})();
