/**
 * PAPER CUT // COLLAGE PORTFOLIO — STRAIGHT VERTICAL SCROLL
 * Zero AI references · Zero invented stats · Zero external CDN calls
 * Three.js 3D paper pieces (+ Canvas 2D fallback) with gentle vertical depth
 * Pencil cursor + fading scribble trail (desktop fine pointer)
 * Live cached GitHub API torn-paper preview note
 * Light vertical paper slide-ins + red highlighter sweep
 * Reduced motion = still vertical page + still preview
 */

(function () {
  "use strict";

  const p = window.PORTFOLIO || {};
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const isLowEnd =
    window.innerWidth < 768 ||
    (typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4) ||
    (typeof navigator.deviceMemory === "number" && navigator.deviceMemory <= 4);

  if (reducedMotion) {
    document.body.classList.add("is-reduced");
  } else {
    document.documentElement.classList.add("has-motion");
  }

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el && val !== undefined && val !== null) el.textContent = val;
  }

  function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }

  /* ------------------------------------------------------------------
   * 1. Hand-drawn Skill Doodles ONLY (NO placeholder graphics on projects)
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
   * 2. Hydrate DOM from data.js (no section, card, or episode numbers)
   * ------------------------------------------------------------------ */
  function hydrate() {
    const fullName = [p.firstName, p.lastName].filter(Boolean).join(" ").trim() || "Pranjal Budaniya";
    document.title = `${fullName} — Portfolio`;
    setText("masthead-name", fullName.toUpperCase());
    setText("masthead-meta", `${(p.location || "INDIA").toUpperCase()} — ${p.year || "2026"}`);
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
        card.className = "skill-card peel-card reveal";
        card.dataset.peel = "4";
        card.setAttribute("tabindex", "0");
        const chips = (s.tokens || [])
          .map((t) => `<span class="paper-chip">${t}</span>`)
          .join("");
        card.innerHTML = `
          <span class="tape ${idx === 1 ? "tape--top" : idx === 0 ? "tape--left" : "tape--top-right"}"></span>
          <div class="skill-card__top">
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
        panel.className = "interest-panel peel-card reveal";
        panel.dataset.peel = "3";
        panel.innerHTML = `
          <span class="tape ${idx % 2 === 0 ? "tape--left" : "tape--top-right"}"></span>
          <div>
            <span class="interest-panel__tag">${item.tag || "NOTE"}</span>
            <h3 class="interest-panel__title">${item.title}</h3>
            <p class="interest-panel__desc">${item.description}</p>
          </div>
        `;
        interestsEl.appendChild(panel);
      });
    }

    // Projects Cut-Out Index Cards (NO drawings, NO screenshots, NO episode numbers)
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
        a.className = "project-card peel-card reveal";
        a.dataset.peel = "4";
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
            <span class="project-card__type">${proj.type || ""}</span>
            <span>${proj.year || ""}</span>
          </div>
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
    return {
      x: clamp(rawX, pad, Math.max(pad, window.innerWidth - w - pad)),
      y: clamp(rawY, pad, Math.max(pad, window.innerHeight - h - pad))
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
      const clamped = clampPreviewPos((window.innerWidth - w) / 2, (window.innerHeight - h) / 2);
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
        const clamped = clampPreviewPos((window.innerWidth - w) / 2, (window.innerHeight - h) / 2);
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

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && pvState.open) closePreview();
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
   * 4. Gentle 3D Paper Pieces (Three.js + Canvas 2D Fallback)
   *    Pure vertical depth response — no sideways camera pan or turns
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
      0, 0, 0.72,   -0.58, 0.14, -0.45,   0, -0.05, -0.25,
      0, 0, 0.72,    0, -0.05, -0.25,     0.58, 0.14, -0.45,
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
    const count = isLowEnd ? 7 : 12;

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
        side * (4.2 + ((i * 23) % 9) * 0.52),
        (((i * 31) % 14) - 7) * 0.68,
        -2.4 - (i % 5) * 1.8
      );
      mesh.rotation.set(i * 0.3, i * 0.5, i * 0.4);
      mesh.userData = {
        bx: mesh.position.x,
        by: mesh.position.y,
        bz: mesh.position.z,
        speed: 0.4 + (i % 4) * 0.14,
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
    fbPieces = Array.from({ length: isLowEnd ? 6 : 10 }, (_, i) => ({
      x: i % 2 === 0 ? 0.06 + ((i * 17) % 12) / 100 : 0.82 + ((i * 13) % 12) / 100,
      y: ((i * 37) % 86) / 100 + 0.07,
      rot: i * 0.6,
      type: i % 3
    }));
  }

  usingThree = initThree();
  if (!usingThree) initFallback2D();

  /* ------------------------------------------------------------------
   * 5. Pencil Cursor & Fading Scribble Trail (desktop fine pointer only)
   * ------------------------------------------------------------------ */
  const pencil = document.getElementById("pencil-cursor");
  const scribbleCanvas = document.getElementById("scribble-canvas");
  const scribbleCtx = scribbleCanvas ? scribbleCanvas.getContext("2d") : null;

  const scribblePts = [];
  let mouseX = -200;
  let mouseY = -200;
  let lastMouseX = -200;
  let pencilTilt = 0;

  function resizeOverlayCanvases() {
    if (scribbleCanvas && scribbleCtx) {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      scribbleCanvas.width = Math.round(window.innerWidth * dpr);
      scribbleCanvas.height = Math.round(window.innerHeight * dpr);
      scribbleCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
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
  }
  resizeOverlayCanvases();
  window.addEventListener("resize", resizeOverlayCanvases);

  if (finePointer && !reducedMotion) {
    document.addEventListener("pointermove", (e) => {
      if (lastMouseX > -100) {
        pencilTilt = clamp((e.clientX - lastMouseX) * 0.8, -18, 18);
      }
      lastMouseX = e.clientX;
      mouseX = e.clientX;
      mouseY = e.clientY;
      pencil?.classList.add("is-visible");
      scribblePts.push({ x: mouseX, y: mouseY, life: 1 });
      if (scribblePts.length > 34) scribblePts.shift();
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
      pencil?.classList.remove("is-visible");
    });
  }

  /* ------------------------------------------------------------------
   * 6. Gentle Hover Peel / Lift on Cards (desktop fine pointer only)
   * ------------------------------------------------------------------ */
  function bindPeelCards() {
    if (!finePointer || reducedMotion) return;
    document.querySelectorAll(".peel-card").forEach((card) => {
      const strength = parseFloat(card.dataset.peel || "3");
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--peel-y", "-4px");
        card.style.setProperty("--peel-ry", `${(nx * strength).toFixed(2)}deg`);
        card.style.setProperty("--peel-rx", `${(-ny * strength).toFixed(2)}deg`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--peel-y", "0px");
        card.style.setProperty("--peel-ry", "0deg");
        card.style.setProperty("--peel-rx", "0deg");
      });
    });
  }

  /* ------------------------------------------------------------------
   * 7. Copy Email Button & Smooth Vertical Back-to-Top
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

  document.getElementById("back-top")?.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  });

  /* ------------------------------------------------------------------
   * 8. Light Vertical Scroll Effects (slide-ins, highlighter, gentle depth)
   * ------------------------------------------------------------------ */
  const progressFill = document.getElementById("progress-fill");
  const ribbonTrack = document.getElementById("ribbon-track");
  const depthLayers = Array.from(document.querySelectorAll("[data-depth]"));
  let scrollProg = 0;
  let ribbonDrift = 0;

  function initLightReveals() {
    const items = Array.from(document.querySelectorAll(".reveal"));
    if (reducedMotion || !items.length) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const revealVisible = () => {
      const limit = window.innerHeight * 1.04;
      items.forEach((el) => {
        if (!el.classList.contains("is-in") && el.getBoundingClientRect().top < limit) {
          el.classList.add("is-in");
        }
      });
    };

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
      );
      items.forEach((el) => io.observe(el));
    } else {
      window.addEventListener("scroll", revealVisible, { passive: true });
    }

    // Immediate pass so above-the-fold and mid-page refreshes never stay hidden
    revealVisible();
  }

  function updateVerticalDepth() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollProg = clamp(window.scrollY / maxScroll, 0, 1);

    if (progressFill) {
      progressFill.style.transform = `scaleX(${scrollProg.toFixed(4)})`;
    }

    const vh = window.innerHeight;
    depthLayers.forEach((layer) => {
      const sec = layer.closest(".scene");
      if (!sec) return;
      const rect = sec.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > vh + 120) return;
      const d = parseFloat(layer.dataset.depth || "0.14");
      const centerOffset = (rect.top + rect.height * 0.5) - vh * 0.5;
      const shiftY = clamp(-centerOffset * d * 0.35, -36, 36);
      layer.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0)`;
    });
  }

  /* ------------------------------------------------------------------
   * 9. Main 60fps Loop (ribbon, 3D paper pieces, pencil, GitHub note)
   * ------------------------------------------------------------------ */
  let tAll = 0;
  function frame() {
    tAll += 0.012;

    if (ribbonTrack) {
      ribbonDrift += 0.55;
      const half = Math.max(500, ribbonTrack.scrollWidth * 0.5);
      ribbonTrack.style.transform = `translate3d(${(-(ribbonDrift % half)).toFixed(1)}px, 0, 0)`;
    }

    // Gentle Three.js / 2D fallback depth (vertical only, zero sideways pan)
    if (usingThree && threeRenderer && threeScene && threeCamera) {
      threeCamera.position.x = 0;
      threeCamera.position.y += ((0.8 - scrollProg * 2.4) - threeCamera.position.y) * 0.06;
      threeCamera.position.z = 12;
      threeCamera.rotation.set(0, 0, 0);

      paperPieces.forEach((m) => {
        const d = m.userData;
        const bob = Math.sin(tAll * d.speed + d.phase) * 0.28;
        m.position.set(d.bx, d.by + bob, d.bz);
        m.rotation.x += 0.003 * d.speed;
        m.rotation.y += 0.004 * d.speed;
      });
      threeRenderer.render(threeScene, threeCamera);
    } else if (fbCtx) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      fbCtx.clearRect(0, 0, w, h);
      fbPieces.forEach((fp, i) => {
        const x = fp.x * w;
        const y = fp.y * h + Math.sin(tAll + i) * 12 - scrollProg * 28;
        fbCtx.save();
        fbCtx.translate(x, y);
        fbCtx.rotate(fp.rot + Math.sin(tAll * 0.6 + i) * 0.08);
        fbCtx.fillStyle = fp.type === 0 ? "#FFFCF6" : fp.type === 1 ? "#D62828" : "#F7E39B";
        fbCtx.strokeStyle = "#141210";
        fbCtx.lineWidth = 2;
        fbCtx.fillRect(-16, -11, 32, 22);
        fbCtx.strokeRect(-16, -11, 32, 22);
        fbCtx.restore();
      });
    }

    // Pencil cursor
    if (pencil && finePointer) {
      pencilTilt *= 0.84;
      pencil.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-2px, -32px) rotate(${pencilTilt.toFixed(1)}deg)`;
    }

    // Fading graphite scribble trail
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

    updatePreviewPhysics();
    requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------------
   * Boot
   * ------------------------------------------------------------------ */
  hydrate();
  bindProjectPreviews();
  bindPeelCards();
  initLightReveals();

  if (!reducedMotion) {
    updateVerticalDepth();
    window.addEventListener("scroll", updateVerticalDepth, { passive: true });
    window.addEventListener("resize", updateVerticalDepth, { passive: true });
    requestAnimationFrame(frame);
  }
})();
