---
title: "Mapa Editoriales Independientes Colombia"
---

<div class="atlas-hero">
  <div class="atlas-hero-grid">
    <div class="atlas-hero-copy">
      <div class="atlas-hero-eyebrow">DIRECTORIO COLABORATIVO · COLOMBIA</div>
      <h1 class="atlas-hero-title">
        267 registros del<br />
        <span class="hero-muted">ecosistema editorial</span>
        <span class="hero-accent">independiente.</span>
      </h1>
      <p class="atlas-hero-desc">
        Red de consulta pública con <a href="/iniciativas-editoriales/"><strong>224 iniciativas editoriales</strong></a> y <a href="/actores-del-ecosistema/"><strong>43 actores del ecosistema</strong></a> (ferias, librerías, distribuidoras, talleres gráficos y espacios culturales) en Colombia.
      </p>
      <div class="hero-actions">
        <a class="hero-btn hero-btn--primary" href="https://forms.gle/1WhD71CgTba1sN5bA" target="_blank" rel="noopener noreferrer">Registrar proyecto</a>
        <a class="hero-btn hero-btn--secondary" href="/iniciativas-editoriales/">Explorar directorio</a>
      </div>
    </div>
    <div class="atlas-hero-graph" id="atlas-hero-graph" aria-label="Grafo curado del ecosistema editorial"></div>
  </div>
  <div class="atlas-hero-hint">
    clic en los nodos · pulsa <kbd>Tab</kbd> para recorrer · o <kbd>/</kbd> para buscar
  </div>
</div>

<div class="atlas-section-head">
  <h2>Categorías principales</h2>
</div>

<div class="bento-grid">
  <a class="bento-card" href="/tags/categoria/colectivo-fanzinero-grafica-y-autoedicion">
    <div>
      <div class="bento-card-title">Colectivo fanzinero, gráfica y autoedición</div>
      <div class="bento-card-count">88 registros</div>
    </div>
    <div class="bento-bar-track"><div class="bento-bar-fill" style="width: 33%; background: var(--pastel-lavender);"></div></div>
  </a>
  <a class="bento-card" href="/tags/categoria/microeditorial-sello-de-nicho">
    <div>
      <div class="bento-card-title">Microeditorial / Sello de nicho</div>
      <div class="bento-card-count">86 registros</div>
    </div>
    <div class="bento-bar-track"><div class="bento-bar-fill" style="width: 32%; background: var(--pastel-peach);"></div></div>
  </a>
  <a class="bento-card" href="/tags/categoria/autopublicacion-proyecto-de-autorx">
    <div>
      <div class="bento-card-title">Autopublicación / Proyecto de autorx</div>
      <div class="bento-card-count">19 registros</div>
    </div>
    <div class="bento-bar-track"><div class="bento-bar-fill" style="width: 7%; background: var(--pastel-peach);"></div></div>
  </a>
  <a class="bento-card" href="/tags/categoria/taller-estudio-grafico">
    <div>
      <div class="bento-card-title">Taller / Estudio gráfico</div>
      <div class="bento-card-count">19 registros</div>
    </div>
    <div class="bento-bar-track"><div class="bento-bar-fill" style="width: 7%; background: var(--pastel-sage);"></div></div>
  </a>
  <a class="bento-card" href="/tags/categoria/editorial-independiente-consolidada">
    <div>
      <div class="bento-card-title">Editorial independiente consolidada</div>
      <div class="bento-card-count">13 registros</div>
    </div>
    <div class="bento-bar-track"><div class="bento-bar-fill" style="width: 5%; background: var(--pastel-pink);"></div></div>
  </a>
  <a class="bento-card" href="/tags/categoria/editorial-artesanal-cartonera-o-comunitaria">
    <div>
      <div class="bento-card-title">Editorial artesanal, cartonera o comunitaria</div>
      <div class="bento-card-count">9 registros</div>
    </div>
    <div class="bento-bar-track"><div class="bento-bar-fill" style="width: 3.4%; background: var(--pastel-pink);"></div></div>
  </a>
  <a class="bento-card" href="/tags/categoria/feria">
    <div>
      <div class="bento-card-title">Feria</div>
      <div class="bento-card-count">9 registros</div>
    </div>
    <div class="bento-bar-track"><div class="bento-bar-fill" style="width: 3.4%; background: var(--pastel-mustard);"></div></div>
  </a>
  <a class="bento-card" href="/tags/categoria/libreria">
    <div>
      <div class="bento-card-title">Librería</div>
      <div class="bento-card-count">3 registros</div>
    </div>
    <div class="bento-bar-track"><div class="bento-bar-fill" style="width: 1.5%; background: var(--pastel-blue);"></div></div>
  </a>
</div>

<div class="atlas-section-head">
  <h2>Ciudades principales</h2>
</div>

<div class="city-grid">
  <a class="city-card" href="/tags/ciudad/bogota">Bogotá <span>174</span></a>
  <a class="city-card" href="/tags/ciudad/cali">Cali <span>18</span></a>
  <a class="city-card" href="/tags/ciudad/medellin">Medellín <span>7</span></a>
  <a class="city-card" href="/tags/ciudad/manizales">Manizales <span>2</span></a>
  <a class="city-card" href="/tags/ciudad/soacha">Soacha <span>2</span></a>
</div>

<div class="atlas-section-head">
  <h2>Descubrir en el Atlas</h2>
  <button id="atlas-discover-refresh" class="discover-btn" type="button">↻ Descubrir otros</button>
</div>

<div id="atlas-discover-grid" class="discover-grid"></div>

<script>
  (function () {
    let cachedEntries = null;

    async function loadEntries() {
      if (cachedEntries) return cachedEntries;
      try {
        const res = await fetch("/static/contentIndex.json");
        if (!res.ok) return [];
        const data = await res.json();
        cachedEntries = Object.entries(data)
          .filter(([slug]) =>
            (slug.startsWith("iniciativas-editoriales/") || slug.startsWith("actores-del-ecosistema/")) &&
            !slug.endsWith("/index") &&
            slug !== "index"
          )
          .map(([slug, item]) => ({
            slug,
            title: item.title || slug.split("/").pop(),
            tags: Array.isArray(item.tags) ? item.tags : [],
          }));
        return cachedEntries;
      } catch {
        return [];
      }
    }

    function formatTag(tags, prefix) {
      const found = tags.find((t) => t.startsWith(prefix));
      if (!found) return "";
      return found.replace(prefix, "").replace(/-/g, " ");
    }

    async function renderRandom() {
      const grid = document.getElementById("atlas-discover-grid");
      if (!grid) return;
      const entries = await loadEntries();
      if (!entries.length) return;

      const shuffled = [...entries].sort(() => Math.random() - 0.5).slice(0, 4);
      grid.innerHTML = shuffled
        .map((entry) => {
          const cat = formatTag(entry.tags, "categoria/");
          const city = formatTag(entry.tags, "ciudad/");
          const meta = [cat, city].filter(Boolean).join(" · ");
          return `<a class="discover-card" href="/${entry.slug}">
            <div class="discover-card-title">${entry.title}</div>
            <div class="discover-card-meta">${meta || "Ficha del Atlas"}</div>
          </a>`;
        })
        .join("");
    }

    document.addEventListener("nav", () => {
      renderRandom();
      const btn = document.getElementById("atlas-discover-refresh");
      if (btn && !btn.dataset.bound) {
        btn.dataset.bound = "1";
        btn.addEventListener("click", renderRandom);
      }
      if (document.body.dataset.slug === "index") {
        const graphSlot = document.getElementById("atlas-home-graph");
        const sidebarGraph = document.querySelector(".sidebar.right .graph");
        if (graphSlot && sidebarGraph && !graphSlot.contains(sidebarGraph)) {
          graphSlot.appendChild(sidebarGraph);
        }
      }
    });
  })();
</script>

<section class="atlas-bottom-split">
  <div class="atlas-graph-slot" id="atlas-home-graph">
    <div class="atlas-graph-slot-head">
      <span class="atlas-eyebrow">Red de conexiones</span>
      <h3>Grafo del ecosistema</h3>
    </div>
  </div>

  <div class="atlas-participate-card">
    <span class="atlas-eyebrow">Participa</span>
    <h3>¿Tu proyecto hace parte del ecosistema?</h3>
    <p>
      Puedes sugerir una nueva editorial, taller, feria o librería, o actualizar los datos de una ficha existente en el directorio.
    </p>
    <a class="hero-btn hero-btn--primary" href="https://forms.gle/1WhD71CgTba1sN5bA" target="_blank" rel="noopener noreferrer">
      Registrar o actualizar
    </a>
  </div>
</section>
