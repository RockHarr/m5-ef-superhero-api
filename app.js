/**
 * =========================================================
 * Evaluación — Fetch + Clases (Users)
 * Requisitos clave:
 * - Consumir API con fetch + async/await
 * - Guardar datos en una clase (this.users)
 * - 6 métodos invocados por botones
 * - try/catch + mensajes claros
 * - Salida por consola y/o contenedor
 * Créditos: Rockwell Harrison Hernández
 * =========================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  /* -------------------------------------------------------
     Configuración: API Key de SuperHero API
     Obtén tu key gratis en: https://superheroapi.com/
     IMPORTANTE: Reemplaza 'TU_API_KEY' con tu key real
  -------------------------------------------------------- */
  const SUPERHERO_API_KEY = "e2b760e166d2fcd63d55c1210e22ce54"; // ⚠️ Reemplaza con tu API key
  const USE_NATIVE_PROMPT = false;

  /* -------------------------------------------------------
     Configuración: Usuarios para Autenticación
     Sistema simple para demostración en clase
  -------------------------------------------------------- */
  const USERS = [
    { username: "profesor", password: "123456", name: "Profesor" },
    { username: "alumno", password: "123456", name: "Alumno" },
    { username: "admin", password: "admin123", name: "Administrador" },
  ];

  /* -------------------------------------------------------
     Helpers DOM
  -------------------------------------------------------- */
  const $ = (sel, root = document) => root.querySelector(sel);

  const ui = {
    // HUD
    statusPill: $("#statusPill"),
    sourcePill: $("#sourcePill"),
    countPill: $("#countPill"),

    // Auth + Lock
    authLogin: $("#authLogin"),
    authUser: $("#authUser"),
    authUsername: $("#authUsername"),
    authPassword: $("#authPassword"),
    authUserName: $("#authUserName"),
    btnLogin: $("#btnLogin"),
    btnLogout: $("#btnLogout"),
    appLock: $("#appLock"),

    // Search + Load More
    searchInput: $("#searchInput"),
    btnSearch: $("#btnSearch"),
    btnLoadMore: $("#btnLoadMore"),

    // Loader / error / output
    loader: $("#loader"),
    loaderText: $("#loaderText"),
    errorBox: $("#errorBox"),
    errorMsg: $("#errorMsg"),
    output: $("#output"),

    // Top actions
    btnInit: $("#btnInit"),
    btnRetry: $("#btnRetry"),
    btnResetUI: $("#btnResetUI"),

    // Method buttons
    btnListNames: $("#btnListNames"),
    btnBasicByName: $("#btnBasicByName"),
    btnAddressByName: $("#btnAddressByName"),
    btnAdvancedByName: $("#btnAdvancedByName"),
    btnCompanies: $("#btnCompanies"),
    btnSortedNames: $("#btnSortedNames"),

    // Output actions
    btnCopy: $("#btnCopy"),
    btnClear: $("#btnClear"),

    // Modal
    modal: $("#modal"),
    modalClose: $("#modalClose"),
    modalCancel: $("#modalCancel"),
    modalOk: $("#modalOk"),
    modalName: $("#modalName"),
    modalErr: $("#modalErr"),
    autocompleteList: $("#autocompleteList"),
    welcome: $("#welcome"),
  };

  /* -------------------------------------------------------
     Estado UI (HUD + render)
  -------------------------------------------------------- */
  const setStatus = (text) => (ui.statusPill.textContent = text);
  const setSource = (text) =>
    (ui.sourcePill.textContent = `Fuente: ${text ?? "—"}`);
  const setCount = (n) =>
    (ui.countPill.textContent = `Superhéroes: ${Number.isFinite(n) ? n : "—"}`);

  const showLoader = (label) => {
    ui.loader.hidden = false;
    ui.loaderText.textContent = label;
  };
  const hideLoader = () => {
    ui.loader.hidden = true;
  };

  const showError = (msg) => {
    ui.errorBox.hidden = false;
    ui.errorMsg.textContent = msg;
    ui.btnRetry.hidden = false;
  };
  const hideError = () => {
    ui.errorBox.hidden = true;
    ui.errorMsg.textContent = "—";
    ui.btnRetry.hidden = true;
  };

  const print = (data, { title = "" } = {}) => {
    const payload =
      typeof data === "string" ? data : JSON.stringify(data, null, 2);

    ui.output.textContent = (title ? `${title}\n\n` : "") + payload;

    if (ui.welcome) ui.welcome.hidden = true;

    // Auto-enable/disable buttons based on content
    const hasContent = (ui.output.textContent || "").trim().length > 0;
    ui.btnCopy.disabled = !hasContent;
    ui.btnClear.disabled = !hasContent;

    // También lo dejamos visible en consola (como pide el enunciado)
    if (Array.isArray(data) && data.length && typeof data[0] === "object") {
      console.table(data);
    } else {
      console.log(data);
    }
  };

  // Renderizar HTML enriquecido en el output
  const printHTML = (htmlString, { title = "", consoleData = null } = {}) => {
    ui.output.textContent = "";
    if (ui.welcome) ui.welcome.hidden = true;

    // We'll enable buttons after appending, if there's text content or HTML structure
    // But since we are appending, let's just enable ensuring it's not empty string
    const willHaveContent = title || htmlString;
    ui.btnCopy.disabled = !willHaveContent;
    ui.btnClear.disabled = !willHaveContent;

    if (title) {
      const h = document.createElement("div");
      h.style.cssText =
        "font-weight:900;font-size:14px;margin-bottom:14px;font-family:var(--mono);color:var(--primary);letter-spacing:0.3px;";
      h.textContent = title;
      ui.output.appendChild(h);
    }
    const container = document.createElement("div");
    container.innerHTML = htmlString;
    ui.output.appendChild(container);

    if (consoleData) {
      if (
        Array.isArray(consoleData) &&
        consoleData.length &&
        typeof consoleData[0] === "object"
      ) {
        console.table(consoleData);
      } else {
        console.log(consoleData);
      }
    }
  };

  /* -------------------------------------------------------
     Visual Renderers
  -------------------------------------------------------- */
  const statColors = {
    intelligence: "#76a7ff",
    strength: "#ff6a7a",
    speed: "#ffd666",
    durability: "#61e6b3",
    power: "#d6a15e",
    combat: "#c084fc",
  };

  function getAlignmentClass(alignment) {
    if (alignment === "good") return "heroCard__badge--good";
    if (alignment === "bad") return "heroCard__badge--bad";
    return "heroCard__badge--neutral";
  }

  function renderHeroCard(
    hero,
    { showStats = false, showBio = false, showAppearance = false } = {},
  ) {
    const { name, image, biography, powerstats, appearance, work } = hero;
    const pub = biography?.publisher || "—";
    const align = biography?.alignment || "neutral";

    let statsHTML = "";
    if (showStats && powerstats) {
      const statEntries = Object.entries(powerstats).filter(
        ([, v]) => v !== "null",
      );
      statsHTML = `<div class="heroCard__stats">${statEntries
        .map(([key, val]) => {
          const num = parseInt(val) || 0;
          // Ensure key matches our color map (API keys might vary in casing)
          const lowerKey = key.toLowerCase();
          const color = statColors[lowerKey] || "var(--primary)";

          return `<div class="heroCard__stat">
          <span class="heroCard__statLabel">${escapeHTML(key)}</span>
          <div class="heroCard__statBar">
            <div class="heroCard__statFill" style="width: ${num}%; background-color: ${color};"></div>
          </div>
          <span class="heroCard__statVal">${val}</span>
        </div>`;
        })
        .join("")}</div>`;
    }

    let infoHTML = "";
    if (showBio && biography) {
      const rows = [
        ["Nombre real", biography["full-name"] || "—"],
        ["Alter Egos", biography["alter-egos"] || "—"],
        ["Lugar de nacimiento", biography["place-of-birth"] || "—"],
        ["Primera aparición", biography["first-appearance"] || "—"],
      ];
      infoHTML += `<div class="heroCard__info">${rows
        .map(
          ([label, val]) =>
            `<div class="heroCard__row"><span class="heroCard__rowLabel">${label}</span><span class="heroCard__rowVal">${escapeHTML(val)}</span></div>`,
        )
        .join("")}</div>`;
    }

    if (showAppearance && appearance) {
      const rows = [
        ["Género", appearance.gender || "—"],
        ["Raza", appearance.race || "—"],
        ["Altura", (appearance.height || []).join(" / ") || "—"],
        ["Peso", (appearance.weight || []).join(" / ") || "—"],
        ["Color de ojos", appearance["eye-color"] || "—"],
        ["Color de pelo", appearance["hair-color"] || "—"],
      ];
      infoHTML += `<div class="heroCard__info">${rows
        .map(
          ([label, val]) =>
            `<div class="heroCard__row"><span class="heroCard__rowLabel">${label}</span><span class="heroCard__rowVal">${escapeHTML(val)}</span></div>`,
        )
        .join("")}</div>`;
    }

    if (showStats && work) {
      const rows = [
        ["Ocupación", work.occupation || "—"],
        ["Base", work.base || "—"],
      ];
      infoHTML += `<div class="heroCard__info" style="margin-top:12px">${rows
        .map(
          ([label, val]) =>
            `<div class="heroCard__row"><span class="heroCard__rowLabel">${label}</span><span class="heroCard__rowVal">${escapeHTML(val)}</span></div>`,
        )
        .join("")}</div>`;
    }

    return `<div class="heroCard">
      <img class="heroCard__img" src="${image?.url || ""}" alt="${escapeHTML(name)}" loading="lazy" onerror="this.style.display='none'">
      <div class="heroCard__body">
        <h4 class="heroCard__name">${escapeHTML(name)}</h4>
        <p class="heroCard__sub">ID: ${hero.id}</p>
        <div class="heroCard__badges">
          <span class="heroCard__badge heroCard__badge--publisher">${escapeHTML(pub)}</span>
          <span class="heroCard__badge ${getAlignmentClass(align)}">${align}</span>
        </div>
        ${statsHTML}
        ${infoHTML}
      </div>
    </div>`;
  }

  function renderHeroGrid(heroes, { clickable = false } = {}) {
    return `<div class="heroGrid">${heroes
      .map(
        (h) =>
          `<div class="heroMini ${clickable ? "heroMini--clickable" : ""}" ${clickable ? `data-hero-id="${h.id}"` : ""}>
        <img class="heroMini__img" src="${h.image?.url || ""}" alt="${escapeHTML(h.name)}" loading="lazy" onerror="this.style.display='none'">
        <span class="heroMini__name">${escapeHTML(h.name)}</span>
      </div>`,
      )
      .join("")}</div>`;
  }

  // Show a hero detail card with a "back" button
  let _lastListHTML = null;
  let _lastListTitle = null;
  let _lastListConsoleData = null;

  function showHeroDetail(hero) {
    const cardHTML = renderHeroCard(hero, {
      showStats: true,
      showBio: true,
      showAppearance: true,
    });
    const backHTML = `<button class="backBtn" id="backToList">← Volver a la lista</button>`;
    printHTML(backHTML + cardHTML, {
      title: `🦸 ${hero.name}`,
      consoleData: hero,
    });
    // Wire up back button
    const backBtn = document.getElementById("backToList");
    if (backBtn && _lastListHTML) {
      backBtn.addEventListener("click", () => {
        printHTML(_lastListHTML, {
          title: _lastListTitle,
          consoleData: _lastListConsoleData,
        });
        wireClickableElements();
      });
    }
  }

  // Wire click events on clickable mini-cards and table rows
  function wireClickableElements() {
    ui.output.querySelectorAll(".heroMini--clickable").forEach((el) => {
      el.addEventListener("click", () => {
        const heroId = el.dataset.heroId;
        const hero = svc.heroes.find((h) => String(h.id) === heroId);
        if (hero) showHeroDetail(hero);
      });
    });
    ui.output.querySelectorAll("tr[data-clickable]").forEach((el) => {
      el.addEventListener("click", () => {
        const heroId = el.dataset.heroId;
        const hero = svc.heroes.find((h) => String(h.id) === heroId);
        if (hero) showHeroDetail(hero);
      });
    });
  }

  function renderPublisherTable(list, { showFilters = false } = {}) {
    function pubClass(pub) {
      if (/marvel/i.test(pub)) return "badge--marvel";
      if (/dc/i.test(pub)) return "badge--dc";
      return "badge--other";
    }
    function alignClass(a) {
      if (a === "good") return "badge--good";
      if (a === "bad") return "badge--bad";
      return "badge--neutral";
    }
    return `<table class="heroTable">
      <thead><tr><th>#</th><th>Nombre</th><th>Publisher</th><th>Alineación</th></tr></thead>
      <tbody>${list
        .map(
          (h, i) => `<tr data-clickable data-hero-id="${h.id || ""}">
        <td>${i + 1}</td>
        <td>${escapeHTML(h.name)}</td>
        <td class="${pubClass(h.publisher)}">${escapeHTML(h.publisher)}</td>
        <td class="${alignClass(h.alignment)}">${h.alignment}</td>
      </tr>`,
        )
        .join("")}</tbody>
    </table>`;
  }

  // Render publisher table with filters + pagination
  function renderFilteredPublishers() {
    const allList = svc.listarPublishersYAlineacion();
    // Enrich with hero id
    const enriched = allList.map((item) => {
      const hero = svc.heroes.find((h) => h.name === item.name);
      return { ...item, id: hero?.id || "" };
    });

    let pubFilter = "all";
    let alignFilter = "all";
    let page = 0;
    const perPage = 20;

    function render() {
      let filtered = enriched;
      if (pubFilter !== "all") {
        if (pubFilter === "marvel")
          filtered = filtered.filter((h) => /marvel/i.test(h.publisher));
        else if (pubFilter === "dc")
          filtered = filtered.filter((h) => /dc/i.test(h.publisher));
        else filtered = filtered.filter((h) => !/marvel|dc/i.test(h.publisher));
      }
      if (alignFilter !== "all") {
        filtered = filtered.filter((h) => h.alignment === alignFilter);
      }

      const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
      if (page >= totalPages) page = totalPages - 1;
      const sliced = filtered.slice(page * perPage, (page + 1) * perPage);

      // Build chips
      const pubChips = ["all", "marvel", "dc", "otros"]
        .map(
          (v) =>
            `<button class="filterChip ${pubFilter === v ? "filterChip--active" : ""}" data-pub="${v}">${v === "all" ? "Todos" : v.charAt(0).toUpperCase() + v.slice(1)}</button>`,
        )
        .join("");
      const alignChips = ["all", "good", "bad", "neutral"]
        .map(
          (v) =>
            `<button class="filterChip ${alignFilter === v ? "filterChip--active" : ""}" data-align="${v}">${v === "all" ? "Todos" : v}</button>`,
        )
        .join("");

      const filtersHTML = `<div class="filterBar">
        <span style="font-size:11px;color:var(--muted);font-family:var(--mono);margin-right:4px">Publisher:</span>${pubChips}
      </div>
      <div class="filterBar">
        <span style="font-size:11px;color:var(--muted);font-family:var(--mono);margin-right:4px">Alineación:</span>${alignChips}
      </div>`;

      const paginationHTML =
        totalPages > 1
          ? `<div class="pagination">
        <button class="pagination__btn" id="prevPage" ${page === 0 ? "disabled" : ""}>← Anterior</button>
        <span>Pág ${page + 1} de ${totalPages} (${filtered.length} héroes)</span>
        <button class="pagination__btn" id="nextPage" ${page >= totalPages - 1 ? "disabled" : ""}>Siguiente →</button>
      </div>`
          : `<div class="pagination"><span>${filtered.length} héroes</span></div>`;

      const tableHTML = renderPublisherTable(sliced);

      printHTML(filtersHTML + tableHTML + paginationHTML, {
        title: `5) Publishers + Alineación`,
        consoleData: filtered,
      });

      // Wire filters
      ui.output.querySelectorAll(".filterChip[data-pub]").forEach((el) => {
        el.addEventListener("click", () => {
          pubFilter = el.dataset.pub;
          page = 0;
          render();
        });
      });
      ui.output.querySelectorAll(".filterChip[data-align]").forEach((el) => {
        el.addEventListener("click", () => {
          alignFilter = el.dataset.align;
          page = 0;
          render();
        });
      });
      const prevBtn = document.getElementById("prevPage");
      const nextBtn = document.getElementById("nextPage");
      if (prevBtn)
        prevBtn.addEventListener("click", () => {
          page--;
          render();
        });
      if (nextBtn)
        nextBtn.addEventListener("click", () => {
          page++;
          render();
        });

      // Wire clickable rows
      wireClickableElements();
    }

    render();
  }

  /* -------------------------------------------------------
     Toasts in-house (alerts “chulos” sin librerías)
  -------------------------------------------------------- */
  function escapeHTML(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function toast({
    title = "Aviso",
    message = "",
    type = "info",
    timeout = 4000,
  }) {
    const wrap = document.getElementById("toasts");
    if (!wrap) return;

    const el = document.createElement("div");
    el.className = `toast toast--${type}`;
    el.setAttribute("role", "status");

    el.innerHTML = `
      <div class="toast__row">
        <div>
          <p class="toast__title">${escapeHTML(title)}</p>
          <p class="toast__msg">${escapeHTML(message)}</p>
        </div>
        <button class="toast__btn" type="button" aria-label="Cerrar alerta">Cerrar</button>
      </div>
    `;

    const close = () => {
      el.style.animation = "toastOut .16s ease forwards";
      window.setTimeout(() => el.remove(), 160);
    };

    el.querySelector(".toast__btn").addEventListener("click", close);
    wrap.appendChild(el);
    window.setTimeout(close, timeout);
  }

  /* -------------------------------------------------------
     Modal (pedir nombre exacto)
     - Devuelve Promise<string|null>
     - Accesible: focus + escape + click fuera
  -------------------------------------------------------- */
  function openModalAskName() {
    return new Promise((resolve) => {
      // reset visual
      ui.modalErr.textContent = "";
      ui.modalName.value = "";
      ui.autocompleteList.innerHTML = "";
      ui.autocompleteList.hidden = true;
      ui.modal.hidden = false;

      // foco inicial
      window.setTimeout(() => ui.modalName.focus(), 0);

      let done = false;
      const finish = (val) => {
        if (done) return;
        done = true;

        // limpiar handlers
        document.removeEventListener("keydown", onKey);
        ui.modalClose.removeEventListener("click", onCancel);
        ui.modalCancel.removeEventListener("click", onCancel);
        ui.modalOk.removeEventListener("click", onOk);
        ui.modal.removeEventListener("click", onBackdrop);
        ui.modalName.removeEventListener("input", onInput);
        ui.autocompleteList.hidden = true;

        ui.modal.hidden = true;
        resolve(val);
      };

      const onCancel = () => finish(null);

      const onOk = () => {
        const name = ui.modalName.value.trim();
        if (!name) {
          ui.modalErr.textContent = "Ingresa un nombre (no vacío).";
          ui.modalName.focus();
          return;
        }
        finish(name);
      };

      const onKey = (e) => {
        if (e.key === "Escape") finish(null);
        if (e.key === "Enter") onOk();
      };

      const onBackdrop = (e) => {
        const target = e.target;
        if (
          target &&
          target.getAttribute &&
          target.getAttribute("data-close") === "true"
        )
          finish(null);
      };

      // ---- Autocomplete ----
      const onInput = () => {
        const query = ui.modalName.value.trim().toLowerCase();
        if (query.length < 2 || !svc.ready) {
          ui.autocompleteList.hidden = true;
          return;
        }
        const matches = svc.heroes
          .filter((h) => h.name.toLowerCase().includes(query))
          .slice(0, 8);

        if (matches.length === 0) {
          ui.autocompleteList.hidden = true;
          return;
        }

        ui.autocompleteList.innerHTML = matches
          .map(
            (h) =>
              `<div class="autocomplete__item" data-name="${escapeHTML(h.name)}">${escapeHTML(h.name)}</div>`,
          )
          .join("");
        ui.autocompleteList.hidden = false;

        // Click en sugerencia
        ui.autocompleteList
          .querySelectorAll(".autocomplete__item")
          .forEach((el) => {
            el.addEventListener("click", () => {
              ui.modalName.value = el.dataset.name;
              ui.autocompleteList.hidden = true;
              finish(el.dataset.name);
            });
          });
      };

      ui.modalName.addEventListener("input", onInput);
      ui.modalClose.addEventListener("click", onCancel);
      ui.modalCancel.addEventListener("click", onCancel);
      ui.modalOk.addEventListener("click", onOk);
      ui.modal.addEventListener("click", onBackdrop);
      document.addEventListener("keydown", onKey);
    });
  }

  async function askName({ title = "Ingresa el nombre exacto" } = {}) {
    if (USE_NATIVE_PROMPT) {
      const v = prompt(title);
      return v ? v.trim() : null;
    }
    return openModalAskName();
  }

  /* -------------------------------------------------------
     Clase requerida: guarda array y expone métodos
  -------------------------------------------------------- */
  class SuperHeroService {
    constructor() {
      this.heroes = []; // ✅ aquí se guarda el array de superhéroes
      this.ready = false;
      this.lastSource = "—"; // API / CACHE
      this.currentPage = 0; // Paginación: página actual (lotes de 20)
      this.pageSize = 20;
    }

    // Método privado para fetch con proxy CORS
    async _fetchHero(url) {
      const res = await fetch(
        `https://corsproxy.io/?${encodeURIComponent(url)}`,
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data.response === "error") throw new Error(data.error);
      return data;
    }

    async init() {
      // Carga primer lote de superhéroes (IDs 1-20)
      try {
        this.ready = false;
        this.currentPage = 0;

        // Validar API Key
        if (SUPERHERO_API_KEY === "TU_API_KEY") {
          throw new Error(
            "⚠️ Necesitas configurar tu API Key. Ve a https://superheroapi.com/ para obtener una gratis.",
          );
        }

        const heroIds = Array.from({ length: this.pageSize }, (_, i) => i + 1);
        const promises = heroIds.map((id) =>
          this._fetchHero(
            `https://superheroapi.com/api/${SUPERHERO_API_KEY}/${id}`,
          ),
        );

        const data = await Promise.all(promises);

        if (!Array.isArray(data))
          throw new Error("La API no devolvió un array.");
        if (data.length === 0)
          throw new Error("La API devolvió un array vacío.");

        this.heroes = data;
        this.ready = true;
        this.lastSource = "API";
        this.currentPage = 1;
        return data;
      } catch (err) {
        this.ready = false;
        throw err;
      }
    }

    // Cargar siguiente lote de 20 héroes
    async loadMore() {
      this.ensureReady();
      const startId = this.currentPage * this.pageSize + 1;
      const endId = startId + this.pageSize - 1;

      // La API tiene ~731 héroes
      if (startId > 731) {
        throw new Error(
          "No hay más superhéroes por cargar. Has llegado al final.",
        );
      }

      const heroIds = Array.from(
        { length: this.pageSize },
        (_, i) => startId + i,
      ).filter((id) => id <= 731);

      const results = await Promise.allSettled(
        heroIds.map((id) =>
          this._fetchHero(
            `https://superheroapi.com/api/${SUPERHERO_API_KEY}/${id}`,
          ),
        ),
      );

      const newHeroes = results
        .filter((r) => r.status === "fulfilled")
        .map((r) => r.value);

      if (newHeroes.length === 0) {
        throw new Error("No se pudieron cargar más superhéroes.");
      }

      // Agregar sin duplicar (por ID)
      const existingIds = new Set(this.heroes.map((h) => h.id));
      const unique = newHeroes.filter((h) => !existingIds.has(h.id));
      this.heroes.push(...unique);
      this.currentPage++;
      this.lastSource = `API (IDs ${startId}-${endId})`;
      return unique;
    }

    // Buscar héroes por nombre usando el endpoint /search/
    async searchByName(query) {
      if (!query || query.trim().length < 2) {
        throw new Error("Ingresa al menos 2 caracteres para buscar.");
      }

      const url = `https://superheroapi.com/api/${SUPERHERO_API_KEY}/search/${encodeURIComponent(query.trim())}`;
      const res = await fetch(
        `https://corsproxy.io/?${encodeURIComponent(url)}`,
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      if (data.response === "error") {
        throw new Error(`No se encontraron resultados para "${query}".`);
      }

      const results = data.results || [];

      // Agregar resultados nuevos al array (sin duplicar)
      const existingIds = new Set(this.heroes.map((h) => h.id));
      const newHeroes = results.filter((h) => !existingIds.has(h.id));
      this.heroes.push(...newHeroes);
      this.ready = true;
      this.lastSource = `Búsqueda: "${query}"`;

      return results; // Devolvemos todos los resultados de la búsqueda
    }

    ensureReady() {
      if (!this.ready || this.heroes.length === 0) {
        throw new Error(
          `Aún no hay superhéroes cargados. Presiona "Cargar superhéroes (fetch)".`,
        );
      }
    }

    findByExactName(name) {
      // match exacto por requisito del enunciado
      return this.heroes.find((h) => h.name === name) || null;
    }

    // 1) Listar nombres
    listarNombres() {
      this.ensureReady();
      return this.heroes.map((h) => h.name);
    }

    // 2) Mostrar nombre real + alias por nombre
    infoBasicaPorNombre(name) {
      this.ensureReady();
      const hero = this.findByExactName(name);
      if (!hero) return null;

      const { biography, image } = hero;
      return {
        fullName: biography["full-name"],
        alterEgos: biography["alter-egos"],
        imageUrl: image.url,
      };
    }

    // 3) Mostrar apariencia completa por nombre
    aparienciaPorNombre(name) {
      this.ensureReady();
      const hero = this.findByExactName(name);
      if (!hero) return null;

      const { appearance, image } = hero;
      return {
        gender: appearance.gender,
        race: appearance.race,
        height: appearance.height.join(" / "),
        weight: appearance.weight.join(" / "),
        eyeColor: appearance["eye-color"],
        hairColor: appearance["hair-color"],
        imageUrl: image.url,
      };
    }

    // 4) Mostrar powerstats + trabajo + imagen por nombre
    infoAvanzadaPorNombre(name) {
      this.ensureReady();
      const hero = this.findByExactName(name);
      if (!hero) return null;

      const { powerstats, work, image } = hero;
      return {
        powerstats: {
          intelligence: powerstats.intelligence,
          strength: powerstats.strength,
          speed: powerstats.speed,
          durability: powerstats.durability,
          power: powerstats.power,
          combat: powerstats.combat,
        },
        work: {
          occupation: work.occupation,
          base: work.base,
        },
        imageUrl: image.url,
      };
    }

    // 5) Listar publishers y alineación
    listarPublishersYAlineacion() {
      this.ensureReady();
      return this.heroes.map((h) => ({
        name: h.name,
        publisher: h.biography.publisher ?? "—",
        alignment: h.biography.alignment ?? "—",
      }));
    }

    // 6) Listar nombres ordenados alfabéticamente (sin mutar el array original)
    listarNombresOrdenados() {
      this.ensureReady();
      return [...this.heroes]
        .map((h) => h.name)
        .sort((a, b) => a.localeCompare(b));
    }
  }

  const svc = new SuperHeroService();

  /* -------------------------------------------------------
     “Habilitar / deshabilitar” botones según carga
  -------------------------------------------------------- */
  const methodButtons = [
    ui.btnListNames,
    ui.btnBasicByName,
    ui.btnAddressByName,
    ui.btnAdvancedByName,
    ui.btnCompanies,
    ui.btnSortedNames,
  ];

  const setMethodsEnabled = (enabled) => {
    methodButtons.forEach((b) => (b.disabled = !enabled));
  };

  /* -------------------------------------------------------
     Acciones UI
  -------------------------------------------------------- */
  /* -------------------------------------------------------
     Acciones UI
  -------------------------------------------------------- */

  // State for main list pagination
  let mainListState = {
    page: 0,
    perPage: 20,
  };

  function renderMainList() {
    const heroes = svc.heroes;
    const totalPages = Math.max(
      1,
      Math.ceil(heroes.length / mainListState.perPage),
    );

    // Safety check
    if (mainListState.page >= totalPages) mainListState.page = totalPages - 1;
    if (mainListState.page < 0) mainListState.page = 0;

    const startIdx = mainListState.page * mainListState.perPage;
    const sliced = heroes.slice(startIdx, startIdx + mainListState.perPage);

    // Mapper for table view
    const listData = sliced.map((u) => ({
      id: u.id,
      name: u.name,
      publisher: u.biography?.publisher || "—",
      alignment: u.biography?.alignment || "—",
    }));

    const tableHTML = renderPublisherTable(listData);

    const paginationHTML =
      totalPages > 1
        ? `<div class="pagination">
      <button class="pagination__btn" id="mainPrev" ${mainListState.page === 0 ? "disabled" : ""}>← Anterior</button>
      <span>Pág ${mainListState.page + 1} de ${totalPages} (${heroes.length} héroes)</span>
      <button class="pagination__btn" id="mainNext" ${mainListState.page >= totalPages - 1 ? "disabled" : ""}>Siguiente →</button>
    </div>`
        : `<div class="pagination"><span>${heroes.length} héroes (Pag 1/1)</span></div>`;

    const fullHTML = tableHTML + paginationHTML;
    const title = `Superhéroes cargados (${heroes.length} total)`;

    _lastListHTML = fullHTML;
    _lastListTitle = title;
    _lastListConsoleData = listData;

    printHTML(fullHTML, {
      title: title,
      consoleData: listData,
    });

    wireClickableElements();

    // Wire main pagination
    const prevBtn = document.getElementById("mainPrev");
    const nextBtn = document.getElementById("mainNext");
    if (prevBtn)
      prevBtn.addEventListener("click", () => {
        mainListState.page--;
        renderMainList();
      });
    if (nextBtn)
      nextBtn.addEventListener("click", () => {
        mainListState.page++;
        renderMainList();
      });
  }

  async function doInit() {
    hideError();
    setStatus("Cargando…");
    setMethodsEnabled(false);
    showLoader("Cargando superhéroes desde SuperHero API…");

    try {
      const users = await svc.init();
      setStatus("Listo");
      setSource(svc.lastSource);
      setCount(users.length);
      hideLoader();

      toast({
        title: "Cargado",
        message: "Superhéroes listos. Ya puedes usar los botones.",
        type: "ok",
      });

      // Reset to page 0 and render
      mainListState.page = 0;
      renderMainList();

      setMethodsEnabled(true);
      ui.btnLoadMore.disabled = false;
    } catch (err) {
      hideLoader();
      showError(err.message || "Error inesperado");
      setStatus("Error");
      setSource("—");
      setCount(NaN);
      toast({
        title: "Error",
        message: "No se pudo cargar la API. Reintenta.",
        type: "bad",
        timeout: 3200,
      });
    }
  }

  function resetUI() {
    hideError();
    hideLoader();
    setStatus("Listo");
    setSource("—");
    setCount(NaN);
    ui.output.textContent = "";
    if (ui.welcome) ui.welcome.hidden = false;
    setMethodsEnabled(false);
    ui.btnCopy.disabled = true;
    ui.btnClear.disabled = true;
    toast({
      title: "Reiniciado",
      message: "UI restaurada (sin recargar la página).",
      type: "info",
    });
  }

  ui.btnInit.addEventListener("click", doInit);
  ui.btnRetry.addEventListener("click", doInit);
  ui.btnResetUI.addEventListener("click", resetUI);

  ui.btnClear.addEventListener("click", () => {
    ui.output.textContent = "";
    if (ui.welcome) ui.welcome.hidden = false;
    ui.btnCopy.disabled = true;
    ui.btnClear.disabled = true;
    toast({ title: "Limpio", message: "Salida limpiada.", type: "info" });
  });

  ui.btnCopy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(ui.output.textContent);
      toast({
        title: "Copiado",
        message: "Salida copiada al portapapeles.",
        type: "ok",
      });
    } catch {
      toast({
        title: "No se pudo copiar",
        message: "Tu navegador bloqueó el portapapeles.",
        type: "bad",
      });
    }
  });

  /* -------------------------------------------------------
     Botones de métodos (cada uno invoca 1 método)
  -------------------------------------------------------- */
  // Track active method button
  function setActiveBtn(btn) {
    methodButtons.forEach((b) => b.classList.remove("btn--active"));
    if (btn) btn.classList.add("btn--active");
  }

  ui.btnListNames.addEventListener("click", () => {
    try {
      setActiveBtn(ui.btnListNames);
      const names = svc.listarNombres();
      const heroes = svc.heroes.filter((h) => names.includes(h.name));
      const gridHTML = renderHeroGrid(heroes, { clickable: true });
      _lastListHTML = gridHTML;
      _lastListTitle = `1) Lista de nombres (${heroes.length} héroes)`;
      _lastListConsoleData = names;
      printHTML(gridHTML, {
        title: _lastListTitle,
        consoleData: names,
      });
      wireClickableElements();
      toast({ title: "OK", message: "Nombres listados.", type: "ok" });
    } catch (err) {
      toast({ title: "Atención", message: err.message, type: "bad" });
    }
  });

  ui.btnCompanies.addEventListener("click", () => {
    try {
      setActiveBtn(ui.btnCompanies);
      renderFilteredPublishers();
      toast({ title: "OK", message: "Publishers listados.", type: "ok" });
    } catch (err) {
      toast({ title: "Atención", message: err.message, type: "bad" });
    }
  });

  ui.btnSortedNames.addEventListener("click", () => {
    try {
      setActiveBtn(ui.btnSortedNames);
      const names = svc.listarNombresOrdenados();
      const heroes = names
        .map((n) => svc.heroes.find((h) => h.name === n))
        .filter(Boolean);
      const gridHTML = renderHeroGrid(heroes, { clickable: true });
      _lastListHTML = gridHTML;
      _lastListTitle = `6) Nombres ordenados A→Z (${heroes.length} héroes)`;
      _lastListConsoleData = names;
      printHTML(gridHTML, {
        title: _lastListTitle,
        consoleData: names,
      });
      wireClickableElements();
      toast({ title: "OK", message: "Nombres ordenados.", type: "ok" });
    } catch (err) {
      toast({ title: "Atención", message: err.message, type: "bad" });
    }
  });

  async function runByName(kind) {
    try {
      const name = await askName({ title: "Buscar superhéroe" });
      if (!name) {
        toast({
          title: "Cancelado",
          message: "No se ingresó nombre.",
          type: "info",
        });
        return;
      }

      // Find hero in array (case-insensitive)
      const hero = svc.heroes.find(
        (h) => h.name.toLowerCase() === name.toLowerCase(),
      );

      if (!hero) {
        print(
          `No se encontró un superhéroe con nombre: "${name}".\nTip: usa el autocompletado del modal.`,
          { title: `Sin resultado para "${name}"` },
        );
        toast({
          title: "No encontrado",
          message: `"${name}" no está en los héroes cargados. Prueba buscar en la API primero.`,
          type: "bad",
        });
        return;
      }

      let title = "";
      let cardHTML = "";

      if (kind === "basic") {
        setActiveBtn(ui.btnBasicByName);
        title = `2) Info básica — ${hero.name}`;
        cardHTML = renderHeroCard(hero, { showBio: true });
      }
      if (kind === "address") {
        setActiveBtn(ui.btnAddressByName);
        title = `3) Apariencia — ${hero.name}`;
        cardHTML = renderHeroCard(hero, { showAppearance: true });
      }
      if (kind === "advanced") {
        setActiveBtn(ui.btnAdvancedByName);
        title = `4) Info avanzada — ${hero.name}`;
        cardHTML = renderHeroCard(hero, { showStats: true });
      }

      printHTML(cardHTML, { title, consoleData: hero });
      toast({
        title: "OK",
        message: `Carta de ${hero.name} generada.`,
        type: "ok",
      });
    } catch (err) {
      toast({ title: "Atención", message: err.message, type: "bad" });
    }
  }

  ui.btnBasicByName.addEventListener("click", () => runByName("basic"));
  ui.btnAddressByName.addEventListener("click", () => runByName("address"));
  ui.btnAdvancedByName.addEventListener("click", () => runByName("advanced"));

  /* -------------------------------------------------------
     Búsqueda por nombre en API
  -------------------------------------------------------- */
  async function doSearch() {
    const query = ui.searchInput.value.trim();
    if (!query) {
      toast({
        title: "Error",
        message: "Escribe algo para buscar.",
        type: "bad",
      });
      return;
    }

    hideError();
    showLoader(`Buscando "${query}" en SuperHero API…`);
    setStatus("Buscando…");

    try {
      const results = await svc.searchByName(query);
      hideLoader();
      setStatus("Listo");
      setSource(svc.lastSource);
      setCount(svc.heroes.length);

      // Render as visual table
      const listData = results.map((h) => ({
        id: h.id,
        name: h.name,
        publisher: h.biography?.publisher || "—",
        alignment: h.biography?.alignment || "—",
      }));

      const tableHTML = renderPublisherTable(listData);
      // We don't set _lastListHTML here because search results are ephemeral?
      // Actually, we should, so back button works if they dig in.
      _lastListHTML = tableHTML;
      _lastListTitle = `Búsqueda: "${query}" — ${results.length} resultado(s)`;
      _lastListConsoleData = listData;

      printHTML(tableHTML, {
        title: _lastListTitle,
        consoleData: listData,
      });
      wireClickableElements();

      toast({
        title: "Búsqueda exitosa",
        message: `${results.length} héroe(s) encontrado(s). Total en memoria: ${svc.heroes.length}.`,
        type: "ok",
      });

      setMethodsEnabled(true);
      ui.btnLoadMore.disabled = false;
    } catch (err) {
      hideLoader();
      setStatus("Error");
      toast({
        title: "Sin resultados",
        message: err.message,
        type: "bad",
        timeout: 3200,
      });
    }
  }

  ui.btnSearch.addEventListener("click", doSearch);
  ui.searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") doSearch();
  });

  /* -------------------------------------------------------
     Cargar más héroes (paginación)
  -------------------------------------------------------- */
  async function doLoadMore() {
    hideError();
    showLoader("Cargando más superhéroes…");
    setStatus("Cargando…");
    ui.btnLoadMore.disabled = true;

    try {
      const newHeroes = await svc.loadMore();
      hideLoader();
      setStatus("Listo");
      setSource(svc.lastSource);
      setCount(svc.heroes.length);
      ui.btnLoadMore.disabled = false;

      // Show new page
      const totalPages = Math.ceil(svc.heroes.length / mainListState.perPage);
      mainListState.page = totalPages - 1; // Jump to last page to show new items
      renderMainList();

      toast({
        title: "Cargados",
        message: `+${newHeroes.length} héroes. Total: ${svc.heroes.length}.`,
        type: "ok",
      });
    } catch (err) {
      hideLoader();
      setStatus("Listo");
      ui.btnLoadMore.disabled = false;
      toast({
        title: "Atención",
        message: err.message,
        type: "bad",
        timeout: 3200,
      });
    }
  }

  ui.btnLoadMore.addEventListener("click", doLoadMore);

  /* -------------------------------------------------------
     Sistema de Autenticación
  -------------------------------------------------------- */

  // Obtener usuario actual del localStorage
  function getCurrentUser() {
    try {
      const stored = localStorage.getItem("superhero_currentUser");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  }

  // Guardar usuario en localStorage
  function saveCurrentUser(user) {
    try {
      localStorage.setItem("superhero_currentUser", JSON.stringify(user));
    } catch (err) {
      console.error("Error guardando usuario:", err);
    }
  }

  // Limpiar sesión
  function clearCurrentUser() {
    try {
      localStorage.removeItem("superhero_currentUser");
    } catch (err) {
      console.error("Error limpiando sesión:", err);
    }
  }

  // Actualizar UI según estado de autenticación + protección
  function updateAuthUI() {
    const user = getCurrentUser();

    if (user) {
      // Usuario logueado: mostrar badge, desbloquear app
      ui.authLogin.hidden = true;
      ui.authUser.hidden = false;
      ui.authUserName.textContent = user.name;
      ui.appLock.classList.add("appLock--off");
    } else {
      // No hay sesión: mostrar formulario, bloquear app
      ui.authLogin.hidden = false;
      ui.authUser.hidden = true;
      ui.authUsername.value = "";
      ui.authPassword.value = "";
      ui.appLock.classList.remove("appLock--off");
    }
  }

  // Función de login
  function doLogin() {
    const username = ui.authUsername.value.trim();
    const password = ui.authPassword.value.trim();

    // Validación básica
    if (!username || !password) {
      toast({
        title: "Error",
        message: "Ingresa usuario y contraseña",
        type: "bad",
      });
      return;
    }

    // Buscar usuario en el array
    const user = USERS.find(
      (u) => u.username === username && u.password === password,
    );

    if (user) {
      // Login exitoso
      const sessionUser = {
        username: user.username,
        name: user.name,
      };

      saveCurrentUser(sessionUser);
      updateAuthUI();

      toast({
        title: "Bienvenido",
        message: `Hola, ${user.name}! 👋`,
        type: "ok",
        timeout: 3000,
      });
    } else {
      // Credenciales incorrectas
      toast({
        title: "Error de autenticación",
        message: "Usuario o contraseña incorrectos",
        type: "bad",
        timeout: 3000,
      });
    }
  }

  // Función de logout
  function doLogout() {
    const user = getCurrentUser();
    clearCurrentUser();
    updateAuthUI();

    toast({
      title: "Sesión cerrada",
      message: user ? `Hasta pronto, ${user.name}!` : "Sesión cerrada",
      type: "info",
    });
  }

  // Event listeners de autenticación
  ui.btnLogin.addEventListener("click", doLogin);
  ui.btnLogout.addEventListener("click", doLogout);

  // Permitir login con Enter
  ui.authUsername.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      ui.authPassword.focus();
    }
  });

  ui.authPassword.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      doLogin();
    }
  });

  /* -------------------------------------------------------
     Init (estado inicial)
  -------------------------------------------------------- */
  resetUI();
  updateAuthUI(); // Verificar si hay sesión guardada
});
