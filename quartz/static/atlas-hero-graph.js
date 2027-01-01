(function () {
  let rafId = null;
  let slashHandler = null;

  const NODES_DEF = [
    // 4 Hubs
    { id: "ini", label: "Iniciativas editoriales", hub: true, r: 30, color: "var(--pastel-pink)", url: "/iniciativas-editoriales/" },
    { id: "act", label: "Actores del ecosistema", hub: true, r: 26, color: "var(--pastel-blue)", url: "/actores-del-ecosistema/" },
    { id: "fer", label: "Ferias", hub: true, r: 24, color: "var(--pastel-mustard)", url: "/tags/categoria/feria" },
    { id: "met", label: "Metodología", hub: true, r: 22, color: "var(--pastel-sage)", url: "/metodologia/" },
    // 6 Satélites de Iniciativas editoriales
    { id: "fan", label: "Fanzines y autoedición", hub: false, r: 9, parent: "ini", url: "/tags/categoria/colectivo-fanzinero-grafica-y-autoedicion" },
    { id: "mic", label: "Microeditoriales", hub: false, r: 9, parent: "ini", url: "/tags/categoria/microeditorial-sello-de-nicho" },
    { id: "aut", label: "Autopublicación", hub: false, r: 8, parent: "ini", url: "/tags/categoria/autopublicacion-proyecto-de-autorx" },
    { id: "con", label: "Editoriales consolidadas", hub: false, r: 8, parent: "ini", url: "/tags/categoria/editorial-independiente-consolidada" },
    { id: "art", label: "Artesanal y cartonera", hub: false, r: 8, parent: "ini", url: "/tags/categoria/editorial-artesanal-cartonera-o-comunitaria" },
    { id: "per", label: "Publicación periódica", hub: false, r: 8, parent: "ini", url: "/tags/categoria/publicacion-periodica-independiente" },
    // 5 Satélites de Actores del ecosistema
    { id: "tal", label: "Talleres gráficos", hub: false, r: 9, parent: "act", url: "/tags/categoria/taller-estudio-grafico" },
    { id: "lib", label: "Librerías", hub: false, r: 8, parent: "act", url: "/tags/categoria/libreria" },
    { id: "dis", label: "Distribuidoras", hub: false, r: 8, parent: "act", url: "/tags/categoria/distribuidora" },
    { id: "esp", label: "Espacios culturales", hub: false, r: 8, parent: "act", url: "/tags/categoria/espacio-cultural" },
    { id: "gre", label: "Gremios y redes", hub: false, r: 8, parent: "act", url: "/tags/categoria/gremio-red" },
    // 4 Satélites de Ferias
    { id: "vue", label: "La Vuelta", hub: false, r: 8, parent: "fer", url: "/actores-del-ecosistema/La-Vuelta-2026" },
    { id: "artbo", label: "ARTBO Editorial", hub: false, r: 8, parent: "fer", url: "/actores-del-ecosistema/ARTBO-Encuentro-Editorial-2026" },
    { id: "pap", label: "Papel Caliente", hub: false, r: 8, parent: "fer", url: "/actores-del-ecosistema/Papel-Caliente-2026" },
    { id: "fmet", label: "Festival Meteorito", hub: false, r: 8, parent: "fer", url: "/actores-del-ecosistema/Festival-Meteorito-2025" },
    // 4 Satélites de Metodología
    { id: "mar", label: "Marco conceptual", hub: false, r: 8, parent: "met", url: "/metodologia/1-marco-conceptual/" },
    { id: "obt", label: "Obtención de datos", hub: false, r: 8, parent: "met", url: "/metodologia/2-obtencion-de-datos/" },
    { id: "tax", label: "Taxonomía", hub: false, r: 8, parent: "met", url: "/metodologia/3-taxonomia-y-variables/" },
    { id: "arq", label: "Arquitectura técnica", hub: false, r: 8, parent: "met", url: "/metodologia/4-arquitectura-tecnica/" },
  ];

  const EDGES_DEF = [
    // Columna vertebral entre hubs
    ["ini", "act"],
    ["ini", "fer"],
    ["act", "fer"],
    ["ini", "met"],
    ["act", "met"],
    // Radiales
    ...NODES_DEF.filter((n) => !n.hub).map((n) => [n.parent, n.id]),
    // Puentes transversales
    ["fan", "tal"],
    ["fan", "pap"],
    ["fan", "fmet"],
    ["art", "tal"],
    ["mic", "lib"],
    ["mic", "vue"],
    ["con", "dis"],
    ["con", "gre"],
    ["con", "artbo"],
    ["dis", "lib"],
    ["esp", "fer"],
    ["tax", "ini"],
    ["tax", "act"],
    ["obt", "fer"],
  ];

  function navigateTo(url) {
    if (typeof window.spaNavigate === "function") {
      window.spaNavigate(new URL(url, window.location.origin));
    } else {
      window.location.href = url;
    }
  }

  function cleanup() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (slashHandler) {
      document.removeEventListener("keydown", slashHandler);
      slashHandler = null;
    }
  }

  function initHeroGraph() {
    cleanup();
    if (document.body.dataset.slug !== "index") return;
    const container = document.getElementById("atlas-hero-graph");
    if (!container) return;

    slashHandler = (e) => {
      if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const tag = (e.target && e.target.tagName) || "";
        if (tag === "INPUT" || tag === "TEXTAREA" || (e.target && e.target.isContentEditable)) return;
        const searchBtn = document.querySelector(".search-button");
        if (searchBtn) {
          e.preventDefault();
          searchBtn.click();
        }
      }
    };
    document.addEventListener("keydown", slashHandler);

    const W = container.clientWidth || 460;
    const H = container.clientHeight || 360;
    const PAD = 38;

    const hubPos = {
      ini: { x: W * 0.30, y: H * 0.34 },
      act: { x: W * 0.70, y: H * 0.36 },
      fer: { x: W * 0.34, y: H * 0.70 },
      met: { x: W * 0.70, y: H * 0.72 },
    };

    const nodes = NODES_DEF.map((d, i) => {
      const base = d.hub ? hubPos[d.id] : hubPos[d.parent];
      const angle = (i * 2.39996) % (Math.PI * 2);
      const dist = d.hub ? 0 : 48 + (i % 3) * 14;
      return {
        ...d,
        x: Math.max(PAD, Math.min(W - PAD, base.x + Math.cos(angle) * dist)),
        y: Math.max(PAD, Math.min(H - PAD, base.y + Math.sin(angle) * dist)),
        vx: 0,
        vy: 0,
      };
    });

    const nodeById = Object.fromEntries(nodes.map((n) => [n.id, n]));
    const adj = new Map(nodes.map((n) => [n.id, new Set([n.id])]));
    const edges = EDGES_DEF.map(([a, b]) => {
      adj.get(a).add(b);
      adj.get(b).add(a);
      return { source: nodeById[a], target: nodeById[b] };
    });

    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

    const edgeLayer = document.createElementNS(NS, "g");
    const nodeLayer = document.createElementNS(NS, "g");
    svg.appendChild(edgeLayer);
    svg.appendChild(nodeLayer);

    const edgeEls = edges.map((e) => {
      const line = document.createElementNS(NS, "line");
      line.setAttribute("stroke", "var(--gray)");
      line.setAttribute("stroke-width", e.source.hub && e.target.hub ? "1.5" : "1");
      line.setAttribute("stroke-opacity", "0.75");
      edgeLayer.appendChild(line);
      return { ...e, el: line };
    });

    let activeId = null;
    let dragNode = null;
    let dragMoved = false;
    let dragStart = { x: 0, y: 0 };

    function setHighlight(id) {
      activeId = id;
      const neighbors = id ? adj.get(id) : null;
      nodeEls.forEach(({ node, g, text }) => {
        const isLit = !neighbors || neighbors.has(node.id);
        g.style.opacity = isLit ? "1" : "0.25";
        if (!node.hub) {
          text.style.opacity = node.id === id ? "1" : "0";
        }
      });
      edgeEls.forEach(({ source, target, el }) => {
        const isLit = !id || source.id === id || target.id === id;
        el.style.opacity = isLit ? (id ? "0.95" : "0.75") : "0.18";
        el.setAttribute("stroke", id && isLit ? "var(--secondary)" : "var(--gray)");
      });
    }

    const nodeEls = nodes.map((node) => {
      const g = document.createElementNS(NS, "g");
      g.style.cursor = "pointer";
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "link");
      g.setAttribute("aria-label", node.label);

      if (node.hub) {
        const halo = document.createElementNS(NS, "circle");
        halo.setAttribute("r", String(node.r + 6));
        halo.setAttribute("fill", node.color);
        halo.setAttribute("fill-opacity", "0.16");
        g.appendChild(halo);
      }

      const circle = document.createElementNS(NS, "circle");
      circle.setAttribute("r", String(node.r));
      circle.setAttribute("fill", node.hub ? node.color : "var(--lightgray)");
      circle.setAttribute("stroke", node.hub ? node.color : "var(--darkgray)");
      circle.setAttribute("stroke-width", node.hub ? "1.5" : "1.25");
      g.appendChild(circle);

      const text = document.createElementNS(NS, "text");
      text.textContent = node.label;
      text.setAttribute("text-anchor", "middle");
      text.setAttribute("y", String(node.r + 14));
      text.setAttribute("font-size", node.hub ? "11" : "10");
      text.setAttribute("font-weight", node.hub ? "600" : "500");
      text.setAttribute("fill", "var(--dark)");
      text.style.pointerEvents = "none";
      if (!node.hub) {
        text.style.opacity = "0";
        text.style.transition = "opacity 120ms ease";
      }
      g.appendChild(text);

      g.addEventListener("pointerenter", () => setHighlight(node.id));
      g.addEventListener("pointerleave", () => {
        if (!dragNode) setHighlight(null);
      });
      g.addEventListener("focus", () => setHighlight(node.id));
      g.addEventListener("blur", () => setHighlight(null));
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          navigateTo(node.url);
        }
      });

      g.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        dragNode = node;
        dragMoved = false;
        dragStart = { x: e.clientX, y: e.clientY };
        g.setPointerCapture(e.pointerId);
      });

      g.addEventListener("pointermove", (e) => {
        if (dragNode !== node) return;
        const dx = e.clientX - dragStart.x;
        const dy = e.clientY - dragStart.y;
        if (Math.hypot(dx, dy) > 5) dragMoved = true;
        const rect = svg.getBoundingClientRect();
        node.x = Math.max(PAD, Math.min(W - PAD, ((e.clientX - rect.left) / rect.width) * W));
        node.y = Math.max(PAD, Math.min(H - PAD, ((e.clientY - rect.top) / rect.height) * H));
        node.vx = 0;
        node.vy = 0;
      });

      g.addEventListener("pointerup", () => {
        if (dragNode === node) {
          if (!dragMoved) navigateTo(node.url);
          dragNode = null;
        }
      });

      nodeLayer.appendChild(g);
      return { node, g, text };
    });

    container.innerHTML = "";
    container.appendChild(svg);

    function tick() {
      // Repulsion
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          let dx = b.x - a.x;
          let dy = b.y - a.y;
          let dist = Math.hypot(dx, dy) || 0.1;
          const minDist = (a.hub || b.hub) ? 72 : 42;
          if (dist < minDist * 1.8) {
            const force = ((a.hub && b.hub) ? 420 : 180) / (dist * dist);
            const fx = (dx / dist) * force;
            const fy = (dy / dist) * force;
            if (a !== dragNode) { a.vx -= fx; a.vy -= fy; }
            if (b !== dragNode) { b.vx += fx; b.vy += fy; }
          }
        }
      }

      // Springs
      for (const { source, target } of edges) {
        const dx = target.x - source.x;
        const dy = target.y - source.y;
        const dist = Math.hypot(dx, dy) || 0.1;
        const rest = (source.hub && target.hub) ? 135 : 62;
        const force = (dist - rest) * 0.015;
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;
        if (source !== dragNode) { source.vx += fx; source.vy += fy; }
        if (target !== dragNode) { target.vx -= fx; target.vy -= fy; }
      }

      // Centering & bounds
      for (const n of nodes) {
        if (n === dragNode) continue;
        n.vx += (W / 2 - n.x) * 0.0025;
        n.vy += (H / 2 - n.y) * 0.0025;
        n.vx *= 0.84;
        n.vy *= 0.84;
        n.x = Math.max(PAD, Math.min(W - PAD, n.x + n.vx));
        n.y = Math.max(PAD, Math.min(H - PAD, n.y + n.vy));
      }

      for (const { source, target, el } of edgeEls) {
        el.setAttribute("x1", source.x.toFixed(1));
        el.setAttribute("y1", source.y.toFixed(1));
        el.setAttribute("x2", target.x.toFixed(1));
        el.setAttribute("y2", target.y.toFixed(1));
      }

      for (const { node, g } of nodeEls) {
        g.setAttribute("transform", `translate(${node.x.toFixed(1)},${node.y.toFixed(1)})`);
      }

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
  }

  document.addEventListener("nav", initHeroGraph);
  if (document.readyState !== "loading") {
    initHeroGraph();
  } else {
    document.addEventListener("DOMContentLoaded", initHeroGraph);
  }
})();
