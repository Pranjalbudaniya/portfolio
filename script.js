/**
 * PAPER CUT // ANIME EDIT — GIANT PAPER DESK VIRTUAL CAMERA ENGINE
 * Zero AI references · Zero invented stats · Zero external CDN calls
 * Three.js 3D meaningful paper pieces (+ Canvas 2D fallback)
 * Scroll/wheel/trackpad/drag-throw/swipe/arrow-key virtual camera
 * 5 unique reversible transitions · pencil cursor + scribble trail
 * Pushable torn scraps · draggable cards · click ink splats
 * Live cached GitHub API torn-paper preview note
 * Reduced motion = clean vertical page + still preview
 */

(function () {
  "use strict";

  const p = window.PORTFOLIO || {};
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const isCompact = () => window.innerWidth < 780;
  const isLowEnd =
    window.innerWidth < 768 ||
    (typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4) ||
    (typeof navigator.deviceMemory === "number" && navigator.deviceMemory <= 4);

  if (reducedMotion) document.body.classList.add("is-reduced");

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el && val !== undefined && val !== null) el.textContent = val;
  }

  function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }

  function backOut(t) {
    const c1 = 1.65;
    const c3 = c1 + 1;
    const x = clamp(t, 0, 1);
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  }

  /* ------------------------------------------------------------------
   * 1. Hand-drawn Skill Doodles ONLY (NO placeholder graphics on projects!)
   * ------------------------------------------------------------------ */
  const DOODLES = {
    brackets: `
      <svg class="skill-card__doodle wiggle" viewBox="0 0 64 64" fill="none">
        <path d="M22 14 L10 32 L22 50" stroke="#141210" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M42 14 L54 32 L42 50" stroke="#141210" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="36" y1="12" x2="28" y2="52" stroke="#D62828" stroke-width="4.5" stroke-linecap="round"/>
      </svg>`,
    phone: `
      <svg class="skill-card__doodle wiggle" viewBox="0 0 64 64" fill="none">
        <rect x="18" y="8" width="28" height="48" rx="4" fill="#FFFCF6" stroke="#141210" stroke-width="4"/>
        <line x1="25" y1="18" x2="39" y2="18" stroke="#D62828" stroke-width="3.5" stroke-linecap="round"/>
        <rect x="24" y="25" width="16" height="14" stroke="#141210" stroke-width="3"/>
        <circle cx="32" cy="48" r="2.8" fill="#141210"/>
      </svg>`,
    bolt: `
      <svg class="skill-card__doodle wiggle" viewBox="0 0 64 64" fill="none">
        <path d="M36 8 L14 36 H31 L27 56 L50 28 H33 L36 8 Z" fill="#D62828" stroke="#141210" stroke-width="3.8" stroke-linejoin="round"/>
      </svg>`
  };

  /* ------------------------------------------------------------------
   * 2. Hydrate DOM from data.js
   * ------------------------------------------------------------------ */
  function hydrate() {
    const fullName = [p.firstName, p.lastName].filter(Boolean).join(" ").trim() || "Pranjal Budaniya";
    document.title = `${fullName} — Portfolio`;
    setText("masthead-name", fullName.toUpperCase());
    setText("masthead-meta", `VOL.01 — ${(p.location || "INDIA").toUpperCase()} — ${p.year || "2026"}`);
    setText("hero-role", p.role || "Android Apps & UI");
    setText("hero-first", (p.firstName || "Pranjal").toUpperCase());
    setText("hero-last", (p.lastName || "Budaniya").toUpperCase());
    setText("hero-tagline", p.tagline || "");

    const ribbon = document.getElementById("ribbon-track");
    if (ribbon) {
      const txt = p.ribbonText || "PRANJAL BUDANIYA ★ ANDROID & UI ★ 2026 ★";
      ribbon.innerHTML = "";
      for (let i = 0; i < 6; i++) {
        const span = document.createElement("span");
        span.className = "ribbon-word";
        span.textContent = txt;
        ribbon.appendChild(span);
      }
    }

    const stmt = document.getElementById("about-statement");
    if (stmt && p.about) {
      stmt.innerHTML = `${p.about.statementPrefix} <span class="highlighter" id="about-hl">${p.about.statementHighlight}</span> ${p.about.statementSuffix}`;
    }
    setText("about-body", p.about?.body || "");
    setText("about-sticky", p.about?.stickyNote || "");

    const detailsEl = document.getElementById("about-details");
    if (detailsEl && Array.isArray(p.about?.details)) {
      detailsEl.innerHTML = "";
      p.about.details.forEach((d) => {
        const row = document.createElement("div");
        row.className = "stamp-row";
        row.innerHTML = `<dt>${d.label}</dt><dd>${d.value}</dd>`;
        detailsEl.appendChild(row);
      });
    }

    // Skills Cut-Out Deck
    const skillsEl = document.getElementById("skills-deck");
    if (skillsEl && Array.isArray(p.skills)) {
      skillsEl.innerHTML = "";
      p.skills.forEach((s, idx) => {
        const card = document.createElement("article");
        card.className = "skill-card peel-card draggable anim-part";
        card.dataset.peel = "5";
        card.setAttribute("tabindex", "0");
        const chips = (s.tokens || [])
          .map((t) => `<span class="paper-chip">${t}</span>`)
          .join("");
        card.innerHTML = `
          <span class="tape ${idx === 1 ? "tape--top" : idx === 0 ? "tape--left" : "tape--top-right"}"></span>
          <div class="skill-card__top">
            <span class="skill-card__num">${s.num || String(idx + 1).padStart(2, "0")}</span>
            <span class="skill-card__stamp">${s.stamp || "TAG"}</span>
          </div>
          ${DOODLES[s.doodle] || DOODLES.brackets}
          <h3 class="skill-card__title">${s.group}</h3>
          <p class="skill-card__note">${s.note || ""}</p>
          <div class="skill-card__chips">${chips}</div>
        `;
        skillsEl.appendChild(card);
      });
    }

    // Interests Manga Panels
    const interestsEl = document.getElementById("interests-strip");
    if (interestsEl && Array.isArray(p.interests)) {
      interestsEl.innerHTML = "";
      p.interests.forEach((item, idx) => {
        const panel = document.createElement("article");
        panel.className = "interest-panel peel-card draggable anim-part";
        panel.dataset.peel = "3";
        panel.innerHTML = `
          <span class="tape ${idx % 2 === 0 ? "tape--left" : "tape--top-right"}"></span>
          <span class="interest-panel__num">${item.num || String(idx + 1).padStart(2, "0")}</span>
          <div>
            <span class="interest-panel__tag">${item.tag || "NOTE"}</span>
            <h3 class="interest-panel__title">${item.title}</h3>
            <p class="interest-panel__desc">${item.description}</p>
          </div>
          <span class="interest-panel__kanji" aria-hidden="true">${item.kanji || ""}</span>
        `;
        interestsEl.appendChild(panel);
      });
    }

    // Projects Cut-Out Index Cards (NO drawings, NO screenshots!)
    const projEl = document.getElementById("projects-collage");
    const projectsHint = document.getElementById("projects-hint");
    if (projectsHint && !finePointer) {
      projectsHint.textContent = "tap a card for live github note ★";
    }
    if (projEl && Array.isArray(p.projects)) {
      projEl.innerHTML = "";
      p.projects.forEach((proj, idx) => {
        const a = document.createElement("a");
        a.href = proj.url || "#";
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.className = "project-card peel-card anim-part";
        a.dataset.peel = "5";
        a.dataset.repo = proj.repo || "";
        a.dataset.title = proj.title || "";
        a.dataset.desc = proj.description || "";
        a.dataset.url = proj.url || "";

        const tags = (proj.tags || [])
          .map((t) => `<span class="paper-chip">${t}</span>`)
          .join("");
        a.innerHTML = `
          <span class="tape ${idx === 1 ? "tape--top" : "tape--left"}"></span>
          <div class="project-card__top">
            <span class="project-card__num">EP.${proj.num || String(idx + 1).padStart(2, "0")} · ${proj.type}</span>
            <span>${proj.year}</span>
          </div>
          <span class="project-card__big-num" aria-hidden="true">${proj.num || String(idx + 1).padStart(2, "0")}</span>
          <h3 class="project-card__title">${proj.title}</h3>
          <p class="project-card__desc">${proj.description}</p>
          <div class="project-card__foot">
            <div class="project-card__tags">${tags}</div>
            <span class="project-card__cta">${finePointer ? "GITHUB ↗" : "TAP NOTE ↗"}</span>
          </div>
        `;
        projEl.appendChild(a);
      });
    }

    // Contact
    setText("contact-heading", p.contact?.heading || "GET IN TOUCH!");
    setText("contact-lead", p.contact?.lead || "");
    const emailEl = document.getElementById("contact-email");
    if (emailEl && p.contact?.email) {
      emailEl.textContent = p.contact.email;
      emailEl.href = `mailto:${p.contact.email}`;
    }

    const linksEl = document.getElementById("contact-links");
    if (linksEl && Array.isArray(p.contact?.links)) {
      linksEl.innerHTML = "";
      p.contact.links.forEach((lk) => {
        if (!lk.url) return;
        const a = document.createElement("a");
        a.href = lk.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.className = "link-sticker";
        a.textContent = `${lk.label} ↗`;
        linksEl.appendChild(a);
      });
    }

    setText("footer-copy", `© ${p.year || "2026"} ${fullName.toUpperCase()}`);
  }

  /* ------------------------------------------------------------------
   * 3. Live Cached GitHub API Torn-Paper Preview Note
   *    - NEVER invents numbers! If API fails/limits, hides stats cleanly.
   *    - Unfolds on open, follows mouse with spring delay & velocity swing,
   *      clamps inside viewport bounds, crumples away on close.
   *    - Touch: first tap opens pinned note with "OPEN ON GITHUB ↗" button.
   *    - Reduced motion: still preview.
   * ------------------------------------------------------------------ */
  const ghPreview = document.getElementById("gh-preview");
  const ghName = document.getElementById("gh-name");
  const ghDesc = document.getElementById("gh-desc");
  const ghLang = document.getElementById("gh-lang");
  const ghStats = document.getElementById("gh-stats");
  const ghStarsWrap = document.getElementById("gh-stars-wrap");
  const ghStars = document.getElementById("gh-stars");
  const ghForksWrap = document.getElementById("gh-forks-wrap");
  const ghForks = document.getElementById("gh-forks");
  const ghUpdatedWrap = document.getElementById("gh-updated-wrap");
  const ghUpdated = document.getElementById("gh-updated");
  const ghFallback = document.getElementById("gh-fallback");
  const ghOpen = document.getElementById("gh-open");
  const ghClose = document.getElementById("gh-preview-close");

  const GH_CACHE_TTL = 30 * 60 * 1000;
  const ghMemCache = new Map();

  function readGhCache(repo) {
    if (ghMemCache.has(repo)) return ghMemCache.get(repo);
    try {
      const raw = localStorage.getItem(`gh_repo_${repo}`);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (Date.now() - parsed.ts < GH_CACHE_TTL) {
        ghMemCache.set(repo, parsed.data);
        return parsed.data;
      }
    } catch (_) { /* ignore */ }
    return null;
  }

  function writeGhCache(repo, data) {
    ghMemCache.set(repo, data);
    try {
      localStorage.setItem(`gh_repo_${repo}`, JSON.stringify({ ts: Date.now(), data }));
    } catch (_) { /* ignore */ }
  }

  async function fetchRepoData(repo) {
    if (!repo) return null;
    const cached = readGhCache(repo);
    if (cached) return cached;
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(`https://api.github.com/repos/${repo}`, {
        headers: { Accept: "application/vnd.github+json" },
        signal: controller.signal
      });
      clearTimeout(timer);
      if (!res.ok) return null;
      const json = await res.json();
      const data = {
        name: json.name || null,
        full_name: json.full_name || null,
        description: typeof json.description === "string" ? json.description : null,
        language: json.language || null,
        stars: typeof json.stargazers_count === "number" ? json.stargazers_count : null,
        forks: typeof json.forks_count === "number" ? json.forks_count : null,
        pushed_at: json.pushed_at || json.updated_at || null,
        html_url: json.html_url || null
      };
      writeGhCache(repo, data);
      return data;
    } catch (_) {
      return null;
    }
  }

  function formatShortDate(iso) {
    if (!iso) return null;
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return null;
    try {
      return new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" }).format(d);
    } catch (_) {
      return d.toISOString().slice(0, 10);
    }
  }

  const pvState = {
    open: false,
    pinned: false,
    repo: "",
    x: 100,
    y: 100,
    tx: 100,
    ty: 100,
    vx: 0,
    rot: 0,
    unfold: 0,
    crumple: 0
  };

  function populatePreview(card, apiData) {
    const fallbackTitle = card.dataset.title || card.dataset.repo || "Repository";
    const fallbackDesc = card.dataset.desc || "";
    const fallbackUrl = card.dataset.url || "#";

    if (ghName) ghName.textContent = (apiData?.name || fallbackTitle).toUpperCase();
    if (ghDesc) ghDesc.textContent = apiData?.description || fallbackDesc;
    if (ghOpen) ghOpen.href = apiData?.html_url || fallbackUrl;

    if (ghLang) {
      ghLang.textContent = apiData?.language || "";
    }

    const hasStars = typeof apiData?.stars === "number";
    const hasForks = typeof apiData?.forks === "number";
    const dateStr = formatShortDate(apiData?.pushed_at);
    const hasAnyStat = hasStars || hasForks || Boolean(dateStr);

    if (ghStats) ghStats.hidden = !hasAnyStat;
    if (ghStarsWrap) ghStarsWrap.hidden = !hasStars;
    if (ghStars && hasStars) ghStars.textContent = String(apiData.stars);
    if (ghForksWrap) ghForksWrap.hidden = !hasForks;
    if (ghForks && hasForks) ghForks.textContent = String(apiData.forks);
    if (ghUpdatedWrap) ghUpdatedWrap.hidden = !dateStr;
    if (ghUpdated && dateStr) ghUpdated.textContent = dateStr;

    if (ghFallback) ghFallback.hidden = hasAnyStat;
  }

  function clampPreviewPos(rawX, rawY) {
    const w = ghPreview?.offsetWidth || 312;
    const h = ghPreview?.offsetHeight || 220;
    const pad = 14;
    const bottomSafe = reducedMotion ? 14 : 68;
    return {
      x: clamp(rawX, pad, Math.max(pad, window.innerWidth - w - pad)),
      y: clamp(rawY, pad, Math.max(pad, window.innerHeight - h - bottomSafe))
    };
  }

  let activePreviewCard = null;
  let fetchToken = 0;

  async function openPreview(card, pinned, clientX, clientY) {
    if (!ghPreview) return;
    activePreviewCard = card;
    pvState.open = true;
    pvState.pinned = pinned;
    pvState.repo = card.dataset.repo || "";
    ghPreview.hidden = false;
    ghPreview.classList.toggle("is-pinned", pinned);

    populatePreview(card, readGhCache(pvState.repo));

    if (pinned) {
      const w = ghPreview.offsetWidth || 312;
      const h = ghPreview.offsetHeight || 240;
      const clamped = clampPreviewPos((window.innerWidth - w) / 2, (window.innerHeight - h) / 2 - 16);
      pvState.x = pvState.tx = clamped.x;
      pvState.y = pvState.ty = clamped.y;
      pvState.rot = 0;
    } else {
      const clamped = clampPreviewPos((clientX ?? window.innerWidth / 2) + 26, (clientY ?? window.innerHeight / 2) - 40);
      pvState.tx = clamped.x;
      pvState.ty = clamped.y;
      if (pvState.unfold < 0.05) {
        pvState.x = clamped.x;
        pvState.y = clamped.y;
      }
    }

    if (reducedMotion) {
      pvState.unfold = 1;
      pvState.crumple = 0;
      ghPreview.style.opacity = "1";
      ghPreview.style.transform = `translate3d(${pvState.x}px, ${pvState.y}px, 0)`;
    }

    const token = ++fetchToken;
    const data = await fetchRepoData(pvState.repo);
    if (token === fetchToken && pvState.open && activePreviewCard === card) {
      populatePreview(card, data);
      if (pinned) {
        const w = ghPreview.offsetWidth || 312;
        const h = ghPreview.offsetHeight || 240;
        const clamped = clampPreviewPos((window.innerWidth - w) / 2, (window.innerHeight - h) / 2 - 16);
        pvState.x = pvState.tx = clamped.x;
        pvState.y = pvState.ty = clamped.y;
      }
    }
  }

  function closePreview() {
    if (!ghPreview) return;
    pvState.open = false;
    pvState.pinned = false;
    activePreviewCard = null;
    ghPreview.classList.remove("is-pinned");
    if (reducedMotion) {
      ghPreview.hidden = true;
      pvState.unfold = 0;
    }
  }

  function bindProjectPreviews() {
    document.querySelectorAll(".project-card").forEach((card) => {
      if (finePointer) {
        card.addEventListener("pointerenter", (e) => {
          if (pvState.pinned) return;
          openPreview(card, false, e.clientX, e.clientY);
        });
        card.addEventListener("pointermove", (e) => {
          if (pvState.pinned || !pvState.open) return;
          const clamped = clampPreviewPos(e.clientX + 26, e.clientY - 40);
          pvState.tx = clamped.x;
          pvState.ty = clamped.y;
        });
        card.addEventListener("pointerleave", () => {
          if (!pvState.pinned) closePreview();
        });
      }

      // First tap on touch opens pinned preview; button inside opens GitHub
      card.addEventListener("click", (e) => {
        if (!finePointer) {
          e.preventDefault();
          openPreview(card, true);
        }
      });
    });

    ghClose?.addEventListener("click", (e) => {
      e.stopPropagation();
      closePreview();
    });

    document.addEventListener("pointerdown", (e) => {
      if (!pvState.pinned) return;
      if (e.target.closest?.("#gh-preview") || e.target.closest?.(".project-card")) return;
      closePreview();
    });
  }

  function updatePreviewPhysics() {
    if (!ghPreview || reducedMotion) return;
    if (!pvState.open && pvState.unfold <= 0.01) {
      if (!ghPreview.hidden) ghPreview.hidden = true;
      return;
    }

    const dx = pvState.tx - pvState.x;
    const dy = pvState.ty - pvState.y;
    pvState.x += dx * 0.16;
    pvState.y += dy * 0.16;
    const targetRot = pvState.pinned ? -1 : clamp(dx * 0.18, -14, 14);
    pvState.rot += (targetRot - pvState.rot) * 0.18;

    if (pvState.open) {
      pvState.unfold += (1 - pvState.unfold) * 0.19;
      pvState.crumple *= 0.72;
    } else {
      pvState.unfold *= 0.76;
      pvState.crumple += (1 - pvState.crumple) * 0.24;
    }

    const clamped = clampPreviewPos(pvState.x, pvState.y);
    const scaleX = pvState.open ? 0.92 + 0.08 * pvState.unfold : Math.max(0.45, 1 - pvState.crumple * 0.5);
    const scaleY = pvState.open ? 0.18 + 0.82 * pvState.unfold : Math.max(0.25, 1 - pvState.crumple * 0.72);
    const skew = pvState.open ? clamp(dx * -0.1, -6, 6) : pvState.crumple * -14;
    const extraRot = pvState.crumple * 18;
    const opacity = clamp(pvState.unfold * 1.15, 0, 1);

    ghPreview.style.opacity = opacity.toFixed(3);
    ghPreview.style.transform =
      `translate3d(${clamped.x.toFixed(1)}px, ${clamped.y.toFixed(1)}px, 0) ` +
      `perspective(700px) rotate(${(pvState.rot + extraRot).toFixed(2)}deg) ` +
      `rotateX(${((1 - pvState.unfold) * -48).toFixed(1)}deg) ` +
      `skewX(${skew.toFixed(1)}deg) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
  }

  /* ------------------------------------------------------------------
   * 4. Meaningful 3D Paper Pieces (Three.js + Canvas 2D Fallback)
   *    Origami planes, mini manga panels, torn red stamp strips,
   *    sticky note tabs, starburst cut-outs — react to scroll & pointer!
   * ------------------------------------------------------------------ */
  const sceneCanvas = document.getElementById("scene-canvas");
  let threeRenderer = null;
  let threeScene = null;
  let threeCamera = null;
  let paperPieces = [];
  let usingThree = false;
  let fbCtx = null;
  let fbPieces = [];

  function makeCanvasTexture(kind) {
    const c = document.createElement("canvas");
    c.width = 160;
    c.height = 112;
    const ctx = c.getContext("2d");

    if (kind === "manga") {
      ctx.fillStyle = "#FFFCF6";
      ctx.fillRect(0, 0, 160, 112);
      ctx.strokeStyle = "#141210";
      ctx.lineWidth = 6;
      ctx.strokeRect(5, 5, 150, 102);
      ctx.beginPath(); ctx.moveTo(92, 5); ctx.lineTo(78, 107); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(5, 56); ctx.lineTo(84, 56); ctx.stroke();
      ctx.fillStyle = "#D62828";
      ctx.fillRect(102, 18, 40, 26);
      ctx.fillStyle = "rgba(20,18,16,0.22)";
      for (let x = 18; x < 74; x += 10) {
        for (let y = 70; y < 98; y += 10) {
          ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
        }
      }
    } else if (kind === "stamp") {
      ctx.fillStyle = "#FFFCF6";
      ctx.fillRect(0, 0, 160, 112);
      ctx.fillStyle = "#D62828";
      ctx.fillRect(8, 8, 144, 96);
      ctx.strokeStyle = "#141210";
      ctx.lineWidth = 5;
      ctx.strokeRect(8, 8, 144, 96);
      ctx.fillStyle = "#FFFCF6";
      ctx.font = "800 44px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("★ PB", 80, 58);
    } else {
      ctx.fillStyle = "#F7E39B";
      ctx.fillRect(0, 0, 160, 112);
      ctx.strokeStyle = "#141210";
      ctx.lineWidth = 5;
      ctx.strokeRect(4, 4, 152, 104);
      ctx.fillStyle = "rgba(230,217,188,0.9)";
      ctx.fillRect(54, 0, 52, 18);
      ctx.strokeStyle = "#D62828";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(24, 46); ctx.lineTo(132, 46);
      ctx.moveTo(24, 68); ctx.lineTo(108, 68);
      ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function createOrigamiPlaneGeom() {
    const geom = new THREE.BufferGeometry();
    const verts = new Float32Array([
      // Left wing
      0, 0, 0.72,   -0.58, 0.14, -0.45,   0, -0.05, -0.25,
      // Right wing
      0, 0, 0.72,    0, -0.05, -0.25,     0.58, 0.14, -0.45,
      // Center keel
      0, 0, 0.72,    0, -0.22, -0.35,     0, -0.05, -0.25
    ]);
    geom.setAttribute("position", new THREE.BufferAttribute(verts, 3));
    geom.computeVertexNormals();
    return geom;
  }

  function createStarGeom() {
    const shape = new THREE.Shape();
    const spikes = 7;
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? 0.56 : 0.25;
      const a = (i / (spikes * 2)) * Math.PI * 2;
      if (i === 0) shape.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    shape.closePath();
    return new THREE.ShapeGeometry(shape);
  }

  function initThree() {
    if (reducedMotion || !sceneCanvas || typeof window.THREE === "undefined") return false;
    try {
      threeRenderer = new THREE.WebGLRenderer({
        canvas: sceneCanvas,
        alpha: true,
        antialias: !isLowEnd,
        powerPreference: "high-performance"
      });
    } catch (_) {
      return false;
    }

    threeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isLowEnd ? 1 : 1.5));
    threeRenderer.setSize(window.innerWidth, window.innerHeight, false);

    threeScene = new THREE.Scene();
    threeCamera = new THREE.PerspectiveCamera(45, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 80);
    threeCamera.position.set(0, 0, 12);

    const amb = new THREE.AmbientLight(0xfff9ee, 0.94);
    const dir = new THREE.DirectionalLight(0xfffaf0, 0.55);
    dir.position.set(6, 9, 12);
    threeScene.add(amb, dir);

    const texManga = makeCanvasTexture("manga");
    const texStamp = makeCanvasTexture("stamp");
    const texSticky = makeCanvasTexture("sticky");
    const planeGeom = createOrigamiPlaneGeom();
    const starGeom = createStarGeom();
    const count = isLowEnd ? 8 : 16;

    for (let i = 0; i < count; i++) {
      let mesh;
      const kind = i % 5;
      if (kind === 0) {
        mesh = new THREE.Mesh(
          planeGeom,
          new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0xfffcf6 : 0xd62828, roughness: 0.94, side: THREE.DoubleSide })
        );
      } else if (kind === 1) {
        mesh = new THREE.Mesh(
          new THREE.PlaneGeometry(1.18, 0.82),
          new THREE.MeshStandardMaterial({ map: texManga, roughness: 0.95, side: THREE.DoubleSide })
        );
      } else if (kind === 2) {
        mesh = new THREE.Mesh(
          new THREE.PlaneGeometry(1.05, 0.72),
          new THREE.MeshStandardMaterial({ map: texStamp, roughness: 0.94, side: THREE.DoubleSide })
        );
      } else if (kind === 3) {
        mesh = new THREE.Mesh(
          new THREE.PlaneGeometry(0.88, 0.62),
          new THREE.MeshStandardMaterial({ map: texSticky, roughness: 0.95, side: THREE.DoubleSide })
        );
      } else {
        mesh = new THREE.Mesh(
          starGeom,
          new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0xd62828 : 0x141210, roughness: 0.94, side: THREE.DoubleSide })
        );
      }

      const side = i % 2 === 0 ? -1 : 1;
      mesh.position.set(
        side * (4.1 + ((i * 23) % 9) * 0.65),
        (((i * 31) % 14) - 7) * 0.65,
        -2.2 - (i % 5) * 1.9
      );
      mesh.rotation.set(i * 0.3, i * 0.5, i * 0.4);
      mesh.userData = {
        bx: mesh.position.x,
        by: mesh.position.y,
        bz: mesh.position.z,
        pushX: 0,
        pushY: 0,
        speed: 0.45 + (i % 4) * 0.16,
        phase: i * 1.2
      };
      threeScene.add(mesh);
      paperPieces.push(mesh);
    }

    sceneCanvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      usingThree = false;
    });
    return true;
  }

  function initFallback2D() {
    if (reducedMotion || !sceneCanvas) return;
    fbCtx = sceneCanvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    sceneCanvas.width = Math.round(window.innerWidth * dpr);
    sceneCanvas.height = Math.round(window.innerHeight * dpr);
    fbCtx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    fbPieces = Array.from({ length: isLowEnd ? 7 : 12 }, (_, i) => ({
      x: i % 2 === 0 ? 0.08 + ((i * 17) % 15) / 100 : 0.78 + ((i * 13) % 14) / 100,
      y: ((i * 37) % 88) / 100 + 0.06,
      rot: i * 0.6,
      type: i % 3
    }));
  }

  usingThree = initThree();
  if (!usingThree) initFallback2D();

  window.addEventListener("resize", () => {
    if (usingThree && threeRenderer && threeCamera) {
      threeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isLowEnd ? 1 : 1.5));
      threeRenderer.setSize(window.innerWidth, window.innerHeight, false);
      threeCamera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
      threeCamera.updateProjectionMatrix();
    } else if (fbCtx && sceneCanvas) {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      sceneCanvas.width = Math.round(window.innerWidth * dpr);
      sceneCanvas.height = Math.round(window.innerHeight * dpr);
      fbCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  });

  /* ------------------------------------------------------------------
   * 5. Pushable Foreground Torn Paper Scraps
   * ------------------------------------------------------------------ */
  const scrapLayer = document.getElementById("scrap-layer");
  const fgScraps = [];
  function initScraps() {
    if (!scrapLayer || reducedMotion) return;
    const defs = [
      { l: "3%", t: "14%", w: 44, h: 28, bg: "#D62828", rot: -18, clip: "polygon(6% 0,94% 8%,100% 82%,82% 100%,14% 92%,0 24%)" },
      { l: "90%", t: "16%", w: 52, h: 32, bg: "#FFFCF6", rot: 22, clip: "polygon(0 12%,90% 0,100% 76%,88% 100%,10% 88%,4% 40%)" },
      { l: "88%", t: "72%", w: 46, h: 30, bg: "#F7E39B", rot: -14, clip: "polygon(8% 0,100% 10%,92% 94%,20% 100%,0 70%)" },
      { l: "4%", t: "76%", w: 50, h: 28, bg: "#141210", rot: 16, clip: "polygon(0 6%,88% 0,100% 90%,12% 100%)" },
      { l: "46%", t: "5%", w: 38, h: 22, bg: "#FFFCF6", rot: 8, clip: "polygon(10% 0,100% 14%,86% 100%,0 84%)" },
      { l: "72%", t: "82%", w: 40, h: 24, bg: "#D62828", rot: -26, clip: "polygon(0 18%,92% 0,100% 86%,8% 100%)" }
    ];
    defs.forEach((d) => {
      const el = document.createElement("div");
      el.className = "fg-scrap";
      el.style.left = d.l;
      el.style.top = d.t;
      el.style.width = `${d.w}px`;
      el.style.height = `${d.h}px`;
      el.style.background = d.bg;
      el.style.border = "2px solid #141210";
      el.style.clipPath = d.clip;
      scrapLayer.appendChild(el);
      fgScraps.push({ el, rot: d.rot, px: 0, py: 0, vx: 0, vy: 0 });
    });
  }
  initScraps();

  /* ------------------------------------------------------------------
   * 6. Pencil Cursor, Fading Scribble Trail & Click Ink Splats
   * ------------------------------------------------------------------ */
  const pencil = document.getElementById("pencil-cursor");
  const scribbleCanvas = document.getElementById("scribble-canvas");
  const scribbleCtx = scribbleCanvas ? scribbleCanvas.getContext("2d") : null;
  const splatCanvas = document.getElementById("splat-canvas");
  const splatCtx = splatCanvas ? splatCanvas.getContext("2d") : null;

  const scribblePts = [];
  const inkSplats = [];
  let mouseX = -200;
  let mouseY = -200;
  let pNormX = 0;
  let pNormY = 0;
  let lastMouseX = -200;
  let pencilTilt = 0;

  function resizeOverlayCanvases() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    [ [scribbleCanvas, scribbleCtx], [splatCanvas, splatCtx] ].forEach(([c, ctx]) => {
      if (!c || !ctx) return;
      c.width = Math.round(window.innerWidth * dpr);
      c.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    });
  }
  resizeOverlayCanvases();
  window.addEventListener("resize", resizeOverlayCanvases);

  function spawnInkSplat(x, y) {
    if (reducedMotion || !splatCtx) return;
    const isRed = Math.random() > 0.55;
    const color = isRed ? "#D62828" : "#141210";
    const drops = [];
    const n = 9 + ((Math.random() * 6) | 0);
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
      const dist = 6 + Math.random() * 26;
      drops.push({
        dx: Math.cos(ang) * dist,
        dy: Math.sin(ang) * dist,
        r: 1.8 + Math.random() * 4.5
      });
    }
    inkSplats.push({ x, y, r: 7 + Math.random() * 6, color, alpha: 0.85, drops });
    if (inkSplats.length > 14) inkSplats.shift();
  }

  if (finePointer && !reducedMotion) {
    document.addEventListener("pointermove", (e) => {
      if (lastMouseX > -100) {
        const mdx = e.clientX - lastMouseX;
        pencilTilt = clamp(mdx * 0.8, -18, 18);
      }
      lastMouseX = e.clientX;
      mouseX = e.clientX;
      mouseY = e.clientY;
      pNormX = (mouseX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pNormY = (mouseY / Math.max(1, window.innerHeight) - 0.5) * 2;
      pencil?.classList.add("is-visible");
      scribblePts.push({ x: mouseX, y: mouseY, life: 1 });
      if (scribblePts.length > 34) scribblePts.shift();
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
      pencil?.classList.remove("is-visible");
    });
  }

  /* ------------------------------------------------------------------
   * 7. Draggable Cut-Out Cards (About, Skills, Interests, Contact card)
   * ------------------------------------------------------------------ */
  let draggingCard = null;
  function bindDraggableCards() {
    if (reducedMotion) return;
    document.querySelectorAll(".draggable").forEach((card) => {
      card.dataset.dragX = "0";
      card.dataset.dragY = "0";

      card.addEventListener("pointerdown", (e) => {
        if (e.target.closest?.("a, button")) return;
        e.stopPropagation();
        draggingCard = card;
        card.classList.add("is-grabbed");
        const startX = e.clientX;
        const startY = e.clientY;
        const baseX = parseFloat(card.dataset.dragX || "0");
        const baseY = parseFloat(card.dataset.dragY || "0");
        card.setPointerCapture?.(e.pointerId);

        const onMove = (ev) => {
          const nx = baseX + (ev.clientX - startX);
          const ny = baseY + (ev.clientY - startY);
          card.dataset.dragX = String(nx);
          card.dataset.dragY = String(ny);
          card.style.translate = `${nx.toFixed(1)}px ${ny.toFixed(1)}px`;
        };
        const onUp = () => {
          card.classList.remove("is-grabbed");
          draggingCard = null;
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
          window.removeEventListener("pointercancel", onUp);
        };
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
        window.addEventListener("pointercancel", onUp);
      });
    });
  }

  /* ------------------------------------------------------------------
   * 8. Copy Email Button
   * ------------------------------------------------------------------ */
  const copyBtn = document.getElementById("copy-email");
  const copyLabel = document.getElementById("copy-label");
  let copyTimer = null;

  copyBtn?.addEventListener("click", async (e) => {
    e.stopPropagation();
    const email = p.contact?.email || "";
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (__) { /* ignore */ }
      ta.remove();
    }
    copyBtn.classList.add("is-copied");
    if (copyLabel) copyLabel.textContent = "COPIED!";
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copyBtn.classList.remove("is-copied");
      if (copyLabel) copyLabel.textContent = "COPY";
    }, 1800);
  });

  /* ------------------------------------------------------------------
   * 9. Giant Paper Desk Virtual Camera & 5 Unique Reversible Transitions
   * ------------------------------------------------------------------ */
  const SCENE_COUNT = 6;
  const MAX_P = SCENE_COUNT - 1;
  const scenes = Array.from(document.querySelectorAll(".scene"));
  const railTabs = Array.from(document.querySelectorAll(".rail-tab"));
  const progressFill = document.getElementById("progress-fill");
  const stampChapter = document.getElementById("stamp-chapter");
  const stampPct = document.getElementById("stamp-pct");
  const ribbonTrack = document.getElementById("ribbon-track");
  const cameraShake = document.getElementById("camera-shake");
  const impactFlash = document.getElementById("impact-flash");
  const deskViewport = document.getElementById("desk-viewport");

  const fxRip = document.getElementById("fx-rip");
  const fxRipLeft = document.getElementById("fx-rip-left");
  const fxRipRight = document.getElementById("fx-rip-right");
  const fxFlip = document.getElementById("fx-flip");
  const fxFlipSheet = document.getElementById("fx-flip-sheet");
  const fxWhip = document.getElementById("fx-whip");
  const fxHole = document.getElementById("fx-hole");
  const fxHoleSvg = document.getElementById("fx-hole-svg");
  const fxSplat = document.getElementById("fx-splat");
  const fxSplatSvg = document.getElementById("fx-splat-svg");

  let targetP = 0;
  let smoothP = 0;
  let scrollProg = 0;
  let scrollVel = 0;
  let deskVel = 0;
  let lastSceneIdx = 0;
  let shakeAmt = 0;
  let flashAmt = 0;
  let ribbonDrift = 0;

  // Read optional initial hash or restore cleanly
  const initialHash = window.location.hash.replace("#", "");
  if (initialHash) {
    const idx = scenes.findIndex((s) => s.id === initialHash);
    if (idx >= 0) targetP = smoothP = lastSceneIdx = idx;
  }

  function goToScene(idx) {
    if (reducedMotion) {
      scenes[clamp(idx, 0, MAX_P)]?.scrollIntoView({ behavior: "auto" });
      return;
    }
    targetP = clamp(idx, 0, MAX_P);
  }

  railTabs.forEach((tab) => {
    tab.addEventListener("click", (e) => {
      e.stopPropagation();
      goToScene(Number(tab.dataset.goto || 0));
    });
  });

  document.getElementById("back-top")?.addEventListener("click", (e) => {
    e.stopPropagation();
    goToScene(0);
  });

  if (!reducedMotion && deskViewport) {
    // Mouse wheel & trackpad — moves sideways 👉👈 forwards & backwards seamlessly
    window.addEventListener("wheel", (e) => {
      // Allow inner scroll on compact scrollable scenes if not at edge
      const activeScene = scenes[Math.round(smoothP)];
      if (isCompact() && activeScene && activeScene.scrollHeight > activeScene.clientHeight + 4) {
        const atTop = activeScene.scrollTop <= 2 && e.deltaY < 0;
        const atBot = activeScene.scrollTop + activeScene.clientHeight >= activeScene.scrollHeight - 2 && e.deltaY > 0;
        if (!atTop && !atBot && Math.abs(e.deltaY) > Math.abs(e.deltaX)) return;
      }
      e.preventDefault();
      const raw = e.deltaY + e.deltaX * 1.15;
      const sensitivity = isCompact() ? 0.0022 : 0.00145;
      targetP = clamp(targetP + raw * sensitivity, 0, MAX_P);
    }, { passive: false });

    // Click-and-drag throw with momentum + touch swipe + click ink splats
    let throwing = false;
    let throwStartX = 0;
    let throwStartY = 0;
    let throwLastX = 0;
    let throwLastY = 0;
    let throwMoved = 0;
    let throwVelP = 0;
    let pointerDownTime = 0;

    deskViewport.addEventListener("pointerdown", (e) => {
      if (draggingCard) return;
      if (e.target.closest?.("a, button, .desk-rail, #gh-preview")) return;
      throwing = true;
      throwStartX = throwLastX = e.clientX;
      throwStartY = throwLastY = e.clientY;
      throwMoved = 0;
      throwVelP = 0;
      pointerDownTime = performance.now();
      deskViewport.classList.add("is-throwing");
    });

    window.addEventListener("pointermove", (e) => {
      if (!throwing || draggingCard) return;
      const dx = e.clientX - throwLastX;
      const dy = e.clientY - throwLastY;
      throwLastX = e.clientX;
      throwLastY = e.clientY;
      throwMoved += Math.abs(dx) + Math.abs(dy);

      // Drag left or up advances across the desk; drag right or down reverses!
      const delta = -(dx * 1.2 + dy * 0.7) / Math.max(260, window.innerWidth * 0.65);
      targetP = clamp(targetP + delta, 0, MAX_P);
      throwVelP = delta * 0.85;
    });

    window.addEventListener("pointerup", (e) => {
      if (!throwing) return;
      throwing = false;
      deskViewport.classList.remove("is-throwing");
      const elapsed = performance.now() - pointerDownTime;

      if (throwMoved < 9 && elapsed < 260) {
        // Pure click on empty paper -> leave an organic ink splat!
        spawnInkSplat(e.clientX, e.clientY);
      } else {
        // Momentum throw!
        deskVel += throwVelP * 4.2;
      }
    });

    // Keyboard arrow navigation
    window.addEventListener("keydown", (e) => {
      if (e.target.closest?.("input, textarea")) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        goToScene(Math.round(targetP) + 1);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        goToScene(Math.round(targetP) - 1);
      } else if (e.key === "Home") {
        e.preventDefault();
        goToScene(0);
      } else if (e.key === "End") {
        e.preventDefault();
        goToScene(MAX_P);
      } else if (/^[0-5]$/.test(e.key)) {
        goToScene(Number(e.key));
      } else if (e.key === "Escape" && pvState.open) {
        closePreview();
      }
    });
  }

  /* Update 5 unique transition overlays purely from smoothP (100% reversible!) */
  function updateTransitions(pVal) {
    // 0 -> 1: Paper Rip (0.28..0.72)
    const rT = clamp((pVal - 0.28) / 0.44, 0, 1);
    if (fxRip && fxRipLeft && fxRipRight) {
      if (rT > 0.001 && rT < 0.999) {
        fxRip.style.opacity = "1";
        // Close together at 0.5, rip apart either side after 0.5!
        const spread = rT < 0.5 ? (0.5 - rT) * 140 : (rT - 0.5) * 185;
        fxRipLeft.style.transform = `translate3d(${(-spread).toFixed(1)}%, 0, 0) rotate(${(-spread * 0.025).toFixed(2)}deg)`;
        fxRipRight.style.transform = `translate3d(${spread.toFixed(1)}%, 0, 0) rotate(${(spread * 0.025).toFixed(2)}deg)`;
      } else {
        fxRip.style.opacity = "0";
      }
    }

    // 1 -> 2: 3D Page Flip (1.28..1.72)
    const fT = clamp((pVal - 1.28) / 0.44, 0, 1);
    if (fxFlip && fxFlipSheet) {
      if (fT > 0.001 && fT < 0.999) {
        fxFlip.style.opacity = String(Math.sin(fT * Math.PI));
        fxFlipSheet.style.transform = `rotateY(${(-fT * 180).toFixed(1)}deg)`;
      } else {
        fxFlip.style.opacity = "0";
      }
    }

    // 2 -> 3: Whip Pan (2.3..2.7)
    const wT = clamp((pVal - 2.3) / 0.4, 0, 1);
    if (fxWhip) {
      if (wT > 0.001 && wT < 0.999) {
        const bell = Math.sin(wT * Math.PI);
        fxWhip.style.opacity = (bell * 0.95).toFixed(3);
        fxWhip.style.transform = `translate3d(${((0.5 - wT) * 120).toFixed(1)}%, 0, 0)`;
      } else {
        fxWhip.style.opacity = "0";
      }
    }

    // 3 -> 4: Zoom Through Torn Hole (3.26..3.74)
    const hT = clamp((pVal - 3.26) / 0.48, 0, 1);
    if (fxHole && fxHoleSvg) {
      if (hT > 0.001 && hT < 0.999) {
        const bell = Math.sin(hT * Math.PI);
        fxHole.style.opacity = Math.min(1, bell * 1.4).toFixed(3);
        const sc = 0.25 + Math.pow(hT, 1.55) * 6.4;
        fxHoleSvg.style.transform = `scale(${sc.toFixed(2)}) rotate(${(hT * 18).toFixed(1)}deg)`;
      } else {
        fxHole.style.opacity = "0";
      }
    }

    // 4 -> 5: Ink Splash Wipe (4.26..4.74)
    const sT = clamp((pVal - 4.26) / 0.48, 0, 1);
    if (fxSplat && fxSplatSvg) {
      if (sT > 0.001 && sT < 0.999) {
        const bell = Math.sin(sT * Math.PI);
        fxSplat.style.opacity = Math.min(1, bell * 1.65).toFixed(3);
        const sc = 0.15 + bell * 2.15;
        fxSplatSvg.style.transform = `scale(${sc.toFixed(2)}) rotate(${((sT - 0.5) * 32).toFixed(1)}deg)`;
      } else {
        fxSplat.style.opacity = "0";
      }
    }
  }

  /* Update scene camera transform, separate layer parallax, and piece-by-piece slam */
  const sceneOffsets = [
    { y: 0, rot: 0, z: 1 },
    { y: -4, rot: -1.4, z: 1.03 },
    { y: 4, rot: 1.3, z: 0.98 },
    { y: -5, rot: -1.8, z: 1.04 },
    { y: 3, rot: 1.0, z: 1.0 },
    { y: 0, rot: -1.2, z: 1.03 }
  ];

  function updateScenes(pVal) {
    scenes.forEach((sec, idx) => {
      const lp = idx - pVal; // 0 = centered, +1 = right, -1 = left
      const absLp = Math.abs(lp);

      if (absLp > 1.25) {
        sec.style.opacity = "0";
        sec.classList.remove("is-current");
        return;
      }

      const tx = lp * 104;
      const meta = sceneOffsets[idx] || { y: 0, rot: 0, z: 1 };
      const ty = lp * -meta.y;
      const rot = lp * meta.rot * 2.4;
      const sc = 1 - Math.min(0.16, absLp * 0.12);
      const op = clamp(1 - Math.pow(Math.max(0, absLp - 0.28) / 0.62, 1.5), 0, 1);

      sec.classList.toggle("is-current", absLp < 0.55);
      sec.style.opacity = op.toFixed(3);
      sec.style.transform = `translate3d(${tx.toFixed(2)}vw, ${ty.toFixed(2)}vh, 0) scale(${sc.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;

      // Separate multi-depth paper layers inside each scene
      sec.querySelectorAll("[data-depth]").forEach((layer) => {
        const d = parseFloat(layer.dataset.depth || "0.5");
        const pxShift = -pNormX * 26 * d + lp * 120 * (1 - d);
        const pyShift = -pNormY * 18 * d;
        layer.style.transform = `translate3d(${pxShift.toFixed(1)}px, ${pyShift.toFixed(1)}px, 0)`;
      });

      // Piece-by-piece slam-in, overshoot, settle (reversible forwards & backwards!)
      const parts = sec.querySelectorAll(".anim-part");
      const enterBase = clamp(1 - absLp * 1.35, 0, 1);
      parts.forEach((part, pi) => {
        const stagger = pi * 0.08;
        const local = clamp((enterBase - stagger) / (1 - stagger * 0.5 || 1), 0, 1);
        const eased = backOut(local);
        const dir = pi % 2 === 0 ? -1 : 1;
        const offX = (1 - eased) * dir * 34;
        const offY = (1 - eased) * 26;
        part.style.opacity = clamp(local * 1.6, 0, 1).toFixed(3);
        part.style.transform = `translate3d(${offX.toFixed(1)}px, ${offY.toFixed(1)}px, 0)`;
      });
    });

    // Scrub About red highlighter smoothly
    const hl = document.getElementById("about-hl");
    if (hl) {
      const hlProg = clamp(1 - Math.abs(pVal - 1) * 1.4, 0, 1);
      hl.style.setProperty("--hl", hlProg.toFixed(3));
    }
  }

  /* ------------------------------------------------------------------
   * 10. Main 60fps Loop
   * ------------------------------------------------------------------ */
  let tAll = 0;
  function frame() {
    tAll += 0.014;

    // Apply throw momentum
    if (Math.abs(deskVel) > 0.0005) {
      targetP = clamp(targetP + deskVel, 0, MAX_P);
      deskVel *= 0.89;
    } else {
      deskVel = 0;
    }

    const prevSmooth = smoothP;
    smoothP += (targetP - smoothP) * 0.12;
    if (Math.abs(targetP - smoothP) < 0.0025 && Math.abs(deskVel) < 0.0005) {
      smoothP = targetP;
    }
    scrollProg = smoothP / MAX_P;
    scrollVel = (smoothP - prevSmooth) * 120;

    // Detect scene lock crossing -> subtle AE impact flash + micro camera shake
    const nearest = Math.round(smoothP);
    if (nearest !== lastSceneIdx && Math.abs(smoothP - nearest) < 0.18) {
      lastSceneIdx = nearest;
      shakeAmt = 6.5;
      flashAmt = 0.42;
      if (pvState.open && !pvState.pinned) closePreview();
    }

    // Impact shake decay
    if (cameraShake) {
      if (shakeAmt > 0.15) {
        const sx = (Math.random() - 0.5) * shakeAmt * 2;
        const sy = (Math.random() - 0.5) * shakeAmt * 1.5;
        cameraShake.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`;
        shakeAmt *= 0.78;
      } else if (cameraShake.style.transform) {
        cameraShake.style.transform = "";
        shakeAmt = 0;
      }
    }

    if (impactFlash) {
      if (flashAmt > 0.02) {
        impactFlash.style.opacity = flashAmt.toFixed(3);
        flashAmt *= 0.7;
      } else {
        impactFlash.style.opacity = "0";
        flashAmt = 0;
      }
    }

    // Update top tape, rail active tab, chapter stamp
    if (progressFill) progressFill.style.transform = `scaleX(${scrollProg.toFixed(3)})`;
    if (stampPct) stampPct.textContent = `${String(Math.round(scrollProg * 100)).padStart(2, "0")}%`;
    if (stampChapter) stampChapter.textContent = `CH.0${nearest}`;
    railTabs.forEach((tab, idx) => tab.classList.toggle("is-active", idx === nearest));

    // Continuous + velocity-boosted manga ribbon
    if (ribbonTrack) {
      ribbonDrift += 0.65 + Math.min(5, Math.abs(scrollVel) * 1.6);
      const half = Math.max(500, ribbonTrack.scrollWidth * 0.5);
      ribbonTrack.style.transform = `translate3d(${(-(ribbonDrift % half)).toFixed(1)}px, 0, 0)`;
    }

    updateScenes(smoothP);
    updateTransitions(smoothP);

    // Three.js / Canvas 2D meaningful 3D paper pieces
    if (usingThree && threeRenderer && threeScene && threeCamera) {
      threeCamera.position.x += (smoothP * 1.6 + pNormX * 0.9 - threeCamera.position.x) * 0.06;
      threeCamera.position.y += (pNormY * -0.6 - threeCamera.position.y) * 0.06;
      threeCamera.position.z += ((11.5 - Math.sin(scrollProg * Math.PI) * 2.2) - threeCamera.position.z) * 0.06;
      threeCamera.rotation.z += (clamp(-scrollVel * 0.015, -0.05, 0.05) - threeCamera.rotation.z) * 0.1;

      paperPieces.forEach((m) => {
        const d = m.userData;
        const bob = Math.sin(tAll * d.speed + d.phase) * 0.3;
        // Subtle pointer repulsion in world X/Y
        const screenApproxX = (d.bx - smoothP * 1.6) / 6;
        const dist = Math.hypot(screenApproxX - pNormX, d.by / 5 - pNormY);
        const rep = dist < 0.7 ? (0.7 - dist) * 0.45 : 0;
        d.pushX += ((screenApproxX >= pNormX ? rep : -rep) - d.pushX) * 0.1;
        d.pushY += ((d.by / 5 >= pNormY ? rep : -rep) - d.pushY) * 0.1;
        m.position.set(d.bx + d.pushX, d.by + bob + d.pushY, d.bz);
        m.rotation.x += 0.004 * d.speed;
        m.rotation.y += 0.006 * d.speed;
      });
      threeRenderer.render(threeScene, threeCamera);
    } else if (fbCtx) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      fbCtx.clearRect(0, 0, w, h);
      fbPieces.forEach((fp, i) => {
        const x = fp.x * w + pNormX * 18 - smoothP * 26;
        const y = fp.y * h + Math.sin(tAll + i) * 14;
        fbCtx.save();
        fbCtx.translate(x, y);
        fbCtx.rotate(fp.rot + Math.sin(tAll * 0.7 + i) * 0.1);
        fbCtx.fillStyle = fp.type === 0 ? "#FFFCF6" : fp.type === 1 ? "#D62828" : "#F7E39B";
        fbCtx.strokeStyle = "#141210";
        fbCtx.lineWidth = 2;
        fbCtx.fillRect(-16, -11, 32, 22);
        fbCtx.strokeRect(-16, -11, 32, 22);
        fbCtx.restore();
      });
    }

    // Pushable foreground torn scraps
    if (finePointer) {
      fgScraps.forEach((sc) => {
        const rect = sc.el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = cx - mouseX;
        const dy = cy - mouseY;
        const dist = Math.hypot(dx, dy);
        if (dist < 130 && dist > 1) {
          const force = (130 - dist) * 0.08;
          sc.vx += (dx / dist) * force;
          sc.vy += (dy / dist) * force;
        }
        sc.vx += -sc.px * 0.09;
        sc.vy += -sc.py * 0.09;
        sc.vx *= 0.82;
        sc.vy *= 0.82;
        sc.px += sc.vx;
        sc.py += sc.vy;
        sc.el.style.transform = `translate3d(${sc.px.toFixed(1)}px, ${sc.py.toFixed(1)}px, 0) rotate(${(sc.rot + sc.px * 0.25).toFixed(1)}deg)`;
      });
    }

    // Pencil cursor
    if (pencil && finePointer) {
      pencilTilt *= 0.84;
      pencil.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-2px, -32px) rotate(${pencilTilt.toFixed(1)}deg)`;
    }

    // Fading pencil scribble trail
    if (scribbleCtx && finePointer) {
      scribbleCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = 1; i < scribblePts.length; i++) {
        const a = scribblePts[i - 1];
        const b = scribblePts[i];
        scribbleCtx.beginPath();
        scribbleCtx.strokeStyle = `rgba(20, 18, 16, ${(b.life * 0.42).toFixed(3)})`;
        scribbleCtx.lineWidth = 1.6;
        scribbleCtx.lineCap = "round";
        scribbleCtx.moveTo(a.x, a.y);
        scribbleCtx.lineTo(b.x, b.y);
        scribbleCtx.stroke();
        b.life *= 0.92;
      }
      while (scribblePts.length && scribblePts[0].life < 0.04) scribblePts.shift();
    }

    // Fading click ink splats
    if (splatCtx && inkSplats.length) {
      splatCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = inkSplats.length - 1; i >= 0; i--) {
        const sp = inkSplats[i];
        splatCtx.save();
        splatCtx.globalAlpha = sp.alpha;
        splatCtx.fillStyle = sp.color;
        splatCtx.beginPath();
        splatCtx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
        splatCtx.fill();
        sp.drops.forEach((dr) => {
          splatCtx.beginPath();
          splatCtx.arc(sp.x + dr.dx, sp.y + dr.dy, dr.r, 0, Math.PI * 2);
          splatCtx.fill();
        });
        splatCtx.restore();
        sp.alpha *= 0.985;
        if (sp.alpha < 0.02) inkSplats.splice(i, 1);
      }
    }

    updatePreviewPhysics();
    requestAnimationFrame(frame);
  }

  hydrate();
  bindDraggableCards();
  bindProjectPreviews();

  if (reducedMotion) {
    // Simple vertical page with still preview & zero motion
    const hl = document.getElementById("about-hl");
    if (hl) hl.style.setProperty("--hl", "1");
    document.body.classList.remove("is-entering");
  } else {
    // Opening brief slam-in beat
    shakeAmt = 5;
    flashAmt = 0.55;
    setTimeout(() => document.body.classList.remove("is-entering"), 650);
    updateScenes(smoothP);
    requestAnimationFrame(frame);
  }
})();
