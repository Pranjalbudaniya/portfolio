/**
 * PAPER CUT // ANIME EDIT — ENGINE
 * Real Three.js 3D layered paper world + GSAP ScrollTrigger + Lenis smooth scroll
 * Automatic WebGL fallback · adaptive low-end quality · reduced-motion safe
 * Zero images · zero external CDN requests · zero console errors.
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

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el && val !== undefined && val !== null) el.textContent = val;
  }

  /* ------------------------------------------------------------------
   * 1. Hand-drawn SVG Doodles & Manga Project Sketches (Pure Vector Ink)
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

  const SKETCHES = {
    stream: `
      <svg viewBox="0 0 320 180" fill="none">
        <path d="M0 0 L70 40 M320 0 L250 40 M0 180 L70 140 M320 180 L250 140" stroke="#141210" stroke-width="2" stroke-dasharray="6 5" opacity="0.35"/>
        <rect x="18" y="20" width="186" height="140" fill="#FFFCF6" stroke="#141210" stroke-width="4"/>
        <polygon points="94,64 94,116 138,90" fill="#D62828" stroke="#141210" stroke-width="4" stroke-linejoin="round"/>
        <line x1="34" y1="142" x2="188" y2="142" stroke="#141210" stroke-width="4"/>
        <line x1="34" y1="142" x2="118" y2="142" stroke="#D62828" stroke-width="5"/>
        <circle cx="118" cy="142" r="6" fill="#FFFCF6" stroke="#141210" stroke-width="3.5"/>
        <rect x="218" y="22" width="84" height="36" fill="#F7E39B" stroke="#141210" stroke-width="3.5"/>
        <line x1="230" y1="40" x2="288" y2="40" stroke="#141210" stroke-width="3.5"/>
        <rect x="218" y="72" width="84" height="36" fill="#FFFCF6" stroke="#141210" stroke-width="3.5"/>
        <line x1="230" y1="90" x2="278" y2="90" stroke="#141210" stroke-width="3"/>
        <rect x="218" y="122" width="84" height="36" fill="#141210"/>
        <line x1="230" y1="140" x2="286" y2="140" stroke="#FFFCF6" stroke-width="3.5"/>
      </svg>`,
    kit: `
      <svg viewBox="0 0 320 180" fill="none">
        <rect x="18" y="20" width="86" height="62" fill="#D62828" stroke="#141210" stroke-width="4"/>
        <circle cx="44" cy="51" r="11" fill="#FFFCF6" stroke="#141210" stroke-width="3.5"/>
        <line x1="66" y1="51" x2="90" y2="51" stroke="#FFFCF6" stroke-width="4"/>
        <rect x="117" y="20" width="86" height="62" fill="#FFFCF6" stroke="#141210" stroke-width="4"/>
        <path d="M136 62 L152 44 L168 54 L184 36" stroke="#141210" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="216" y="20" width="86" height="62" fill="#F7E39B" stroke="#141210" stroke-width="4"/>
        <rect x="236" y="36" width="46" height="30" fill="#FFFCF6" stroke="#141210" stroke-width="3.5"/>
        <rect x="18" y="96" width="136" height="64" fill="#141210" stroke="#141210" stroke-width="4"/>
        <line x1="36" y1="122" x2="124" y2="122" stroke="#FFFCF6" stroke-width="4"/>
        <line x1="36" y1="138" x2="98" y2="138" stroke="#D62828" stroke-width="4"/>
        <rect x="166" y="96" width="136" height="64" fill="#FFFCF6" stroke="#141210" stroke-width="4"/>
        <line x1="186" y1="118" x2="280" y2="118" stroke="#141210" stroke-width="4"/>
        <line x1="186" y1="136" x2="256" y2="136" stroke="#D62828" stroke-width="4" stroke-dasharray="8 6"/>
      </svg>`,
    save: `
      <svg viewBox="0 0 320 180" fill="none">
        <rect x="18" y="18" width="284" height="144" fill="#FFFCF6" stroke="#141210" stroke-width="4"/>
        <rect x="34" y="34" width="94" height="32" fill="#F7E39B" stroke="#141210" stroke-width="3.5"/>
        <line x1="48" y1="50" x2="112" y2="50" stroke="#141210" stroke-width="4.5"/>
        <rect x="34" y="84" width="38" height="24" fill="#D62828" stroke="#141210" stroke-width="3"/>
        <rect x="80" y="84" width="38" height="24" fill="#FFFCF6" stroke="#141210" stroke-width="3"/>
        <line x1="34" y1="128" x2="118" y2="128" stroke="#141210" stroke-width="3.5"/>
        <path d="M148 134 L176 106 L202 118 L234 74 L260 88 L286 44" stroke="#D62828" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="286" cy="44" r="7" fill="#141210" stroke="#FFFCF6" stroke-width="2.5"/>
        <line x1="146" y1="142" x2="290" y2="142" stroke="#141210" stroke-width="3"/>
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

    // Manga ribbon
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

    // About statement with red highlighter mark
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

    // Skills Cut-out Deck
    const skillsEl = document.getElementById("skills-deck");
    if (skillsEl && Array.isArray(p.skills)) {
      skillsEl.innerHTML = "";
      p.skills.forEach((s, idx) => {
        const card = document.createElement("article");
        card.className = "skill-card peel-card";
        card.dataset.peel = "6";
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
        panel.className = "interest-panel peel-card";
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

    // Projects Cut-out Cards
    const projEl = document.getElementById("projects-collage");
    if (projEl && Array.isArray(p.projects)) {
      projEl.innerHTML = "";
      p.projects.forEach((proj, idx) => {
        const a = document.createElement("a");
        a.href = proj.url || "#";
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.className = "project-card peel-card";
        a.dataset.peel = "6";
        const tags = (proj.tags || [])
          .map((t) => `<span class="paper-chip">${t}</span>`)
          .join("");
        a.innerHTML = `
          <span class="tape ${idx === 1 ? "tape--top" : "tape--left"}"></span>
          <div class="project-card__top">
            <span class="project-card__num">EP.${proj.num || String(idx + 1).padStart(2, "0")} · ${proj.type}</span>
            <span>${proj.year}</span>
          </div>
          <div class="project-card__sketch">${SKETCHES[proj.sketch] || SKETCHES.kit}</div>
          <h3 class="project-card__title">${proj.title}</h3>
          <p class="project-card__desc">${proj.description}</p>
          <div class="project-card__foot">
            <div class="project-card__tags">${tags}</div>
            <span class="project-card__cta">GITHUB ↗</span>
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
   * 3. 3D Layered Paper Collage World (Three.js + automatic 2D Fallback)
   * ------------------------------------------------------------------ */
  const sceneCanvas = document.getElementById("scene-canvas");
  const engineBadge = document.getElementById("engine-badge");
  let scrollProg = 0;
  let pointerX = 0;
  let pointerY = 0;
  let scrollVel = 0;

  let usingThree = false;
  let threeRenderer = null;
  let threeScene = null;
  let threeCamera = null;
  let paperMeshes = [];
  let fallbackCtx = null;
  let fallbackScraps = [];

  function initThreePaper() {
    if (!sceneCanvas || typeof window.THREE === "undefined") return false;
    try {
      threeRenderer = new THREE.WebGLRenderer({
        canvas: sceneCanvas,
        alpha: true,
        antialias: !isLowEnd,
        powerPreference: "high-performance"
      });
    } catch (_) {
      threeRenderer = null;
      return false;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, isLowEnd ? 1 : 1.5);
    threeRenderer.setPixelRatio(dpr);
    threeRenderer.setSize(window.innerWidth, window.innerHeight, false);

    threeScene = new THREE.Scene();
    threeCamera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      80
    );
    threeCamera.position.set(0, 0, 12);

    const amb = new THREE.AmbientLight(0xfff8ec, 0.92);
    const dir = new THREE.DirectionalLight(0xfffaf0, 0.55);
    dir.position.set(6, 10, 12);
    threeScene.add(amb, dir);

    const palette = [0xfffcf6, 0xede2cf, 0xd62828, 0x141210, 0xf7e39b];
    const count = isLowEnd ? 12 : 24;

    for (let i = 0; i < count; i++) {
      const w = 0.65 + ((i * 37) % 100) / 70;
      const h = 0.4 + ((i * 53) % 100) / 85;
      const geom = new THREE.PlaneGeometry(w, h, 3, 2);

      // Slight physical paper curl on vertices
      const pos = geom.attributes.position;
      for (let k = 0; k < pos.count; k++) {
        const vx = pos.getX(k);
        const vy = pos.getY(k);
        pos.setZ(k, Math.sin(vx * 1.4 + i) * 0.08 + Math.cos(vy * 1.2) * 0.06);
      }
      geom.computeVertexNormals();

      const color = palette[i % palette.length];
      const mat = new THREE.MeshStandardMaterial({
        color,
        roughness: 0.96,
        metalness: 0.0,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: color === 0x141210 ? 0.16 : color === 0xd62828 ? 0.28 : 0.62
      });

      const mesh = new THREE.Mesh(geom, mat);
      const side = i % 2 === 0 ? -1 : 1;
      mesh.position.set(
        side * (3.6 + ((i * 19) % 10) * 0.65),
        ((i * 29) % 18) - 9,
        -2.5 - (i % 6) * 2.1
      );
      mesh.rotation.set(
        ((i * 17) % 10) * 0.12 - 0.5,
        ((i * 23) % 10) * 0.16 - 0.6,
        ((i * 41) % 10) * 0.28 - 1.2
      );
      mesh.userData = {
        baseX: mesh.position.x,
        baseY: mesh.position.y,
        baseZ: mesh.position.z,
        speed: 0.4 + (i % 5) * 0.16,
        phase: i * 1.15
      };

      threeScene.add(mesh);
      paperMeshes.push(mesh);
    }

    // Handle WebGL context loss gracefully
    sceneCanvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      usingThree = false;
    });

    return true;
  }

  function initFallback2D() {
    if (!sceneCanvas) return;
    fallbackCtx = sceneCanvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    sceneCanvas.width = Math.round(window.innerWidth * dpr);
    sceneCanvas.height = Math.round(window.innerHeight * dpr);
    fallbackCtx?.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ["#FFFCF6", "#EAE0CF", "#D62828", "#F7E39B", "#141210"];
    const count = isLowEnd ? 10 : 18;
    fallbackScraps = Array.from({ length: count }, (_, i) => ({
      x: ((i * 97) % 100) / 100,
      y: ((i * 53) % 100) / 100,
      w: 22 + (i % 4) * 14,
      h: 14 + (i % 3) * 12,
      rot: (i * 0.7) % Math.PI,
      color: colors[i % colors.length],
      alpha: colors[i % colors.length] === "#141210" ? 0.12 : colors[i % colors.length] === "#D62828" ? 0.28 : 0.6,
      depth: 0.4 + (i % 4) * 0.35
    }));
  }

  usingThree = initThreePaper();
  if (!usingThree) {
    initFallback2D();
    if (engineBadge) engineBadge.textContent = "CANVAS 2D FALLBACK · GSAP · LENIS";
  }

  function onResize() {
    if (usingThree && threeRenderer && threeCamera) {
      const dpr = Math.min(window.devicePixelRatio || 1, isLowEnd ? 1 : 1.5);
      threeRenderer.setPixelRatio(dpr);
      threeRenderer.setSize(window.innerWidth, window.innerHeight, false);
      threeCamera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
      threeCamera.updateProjectionMatrix();
    } else if (fallbackCtx && sceneCanvas) {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      sceneCanvas.width = Math.round(window.innerWidth * dpr);
      sceneCanvas.height = Math.round(window.innerHeight * dpr);
      fallbackCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }
  window.addEventListener("resize", onResize);

  let tScene = 0;
  function renderPaperScene() {
    if (!reducedMotion) tScene += 0.012;

    if (usingThree && threeRenderer && threeScene && threeCamera) {
      // Scroll-driven camera flythrough through Z layers + subtle whip bank
      const targetZ = 12 - scrollProg * 6.5;
      const targetY = -scrollProg * 2.2;
      threeCamera.position.z += (targetZ - threeCamera.position.z) * 0.08;
      threeCamera.position.y += (targetY - threeCamera.position.y) * 0.08;
      threeCamera.position.x += (pointerX * 1.1 - threeCamera.position.x) * 0.06;
      const bank = reducedMotion ? 0 : Math.max(-0.04, Math.min(0.04, -scrollVel * 0.0012));
      threeCamera.rotation.z += (bank - threeCamera.rotation.z) * 0.1;

      paperMeshes.forEach((m) => {
        const d = m.userData;
        const bob = reducedMotion ? 0 : Math.sin(tScene * d.speed + d.phase) * 0.35;
        m.position.y = d.baseY + bob + scrollProg * 6.5;
        if (!reducedMotion) {
          m.rotation.z += 0.0012 * d.speed;
          m.rotation.y += 0.001 * d.speed;
        }
      });

      threeRenderer.render(threeScene, threeCamera);
    } else if (fallbackCtx) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      fallbackCtx.clearRect(0, 0, w, h);
      fallbackScraps.forEach((s) => {
        const sy = ((s.y * h - scrollProg * h * s.depth) % h + h) % h;
        const sx = s.x * w + pointerX * 26 * s.depth;
        fallbackCtx.save();
        fallbackCtx.translate(sx, sy);
        fallbackCtx.rotate(s.rot + (reducedMotion ? 0 : Math.sin(tScene + s.rot) * 0.08));
        fallbackCtx.globalAlpha = s.alpha;
        fallbackCtx.fillStyle = s.color;
        fallbackCtx.strokeStyle = "#141210";
        fallbackCtx.lineWidth = 1.5;
        fallbackCtx.fillRect(-s.w / 2, -s.h / 2, s.w, s.h);
        fallbackCtx.strokeRect(-s.w / 2, -s.h / 2, s.w, s.h);
        fallbackCtx.restore();
      });
    }
  }

  /* ------------------------------------------------------------------
   * 4. Pointer 3D Peel-and-Lift Cards (Mouse + Touch + Keyboard)
   * ------------------------------------------------------------------ */
  function bindPeelCards() {
    document.querySelectorAll(".peel-card").forEach((card) => {
      const maxDeg = Number(card.dataset.peel || 5);
      if (finePointer && !reducedMotion) {
        card.addEventListener("pointermove", (e) => {
          const rect = card.getBoundingClientRect();
          const rx = (e.clientX - rect.left) / Math.max(1, rect.width);
          const ry = (e.clientY - rect.top) / Math.max(1, rect.height);
          const rotY = (rx - 0.5) * maxDeg * 2;
          const rotX = (0.5 - ry) * maxDeg * 2;
          card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg) translate(-2px, -6px)`;
        });
        card.addEventListener("pointerleave", () => {
          card.style.transform = "";
        });
      }
      // Subtle press lift on touch devices
      if (!finePointer && !reducedMotion) {
        card.addEventListener("touchstart", () => {
          card.style.transform = "translate(-2px, -5px) scale(1.01)";
        }, { passive: true });
        card.addEventListener("touchend", () => {
          card.style.transform = "";
        }, { passive: true });
      }
    });
  }

  /* ------------------------------------------------------------------
   * 5. Copy Email Stamp Interaction
   * ------------------------------------------------------------------ */
  const copyBtn = document.getElementById("copy-email");
  const copyLabel = document.getElementById("copy-label");
  let copyTimer = null;

  copyBtn?.addEventListener("click", async () => {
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
   * 6. Lenis Smooth Scroll + GSAP ScrollTrigger + AE Motion Choreography
   * ------------------------------------------------------------------ */
  const progressFill = document.getElementById("progress-fill");
  const frameStamp = document.getElementById("frame-stamp");
  const stampChapter = document.getElementById("stamp-chapter");
  const stampPct = document.getElementById("stamp-pct");
  const ribbonTrack = document.getElementById("ribbon-track");
  const cameraRig = document.getElementById("camera-rig");
  const chapterEls = Array.from(document.querySelectorAll("section[data-chapter]"));

  let lastY = window.scrollY;
  let ribbonDrift = 0;
  let lenis = null;

  function updateHUD() {
    const y = window.scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollProg = Math.min(1, Math.max(0, y / max));

    if (progressFill) progressFill.style.transform = `scaleX(${scrollProg.toFixed(3)})`;
    if (stampPct) stampPct.textContent = `${String(Math.round(scrollProg * 100)).padStart(2, "0")}%`;
    frameStamp?.classList.toggle("is-visible", y > 100);

    let ch = chapterEls[0]?.dataset.chapter || "CH.00";
    const mid = window.innerHeight * 0.45;
    chapterEls.forEach((sec) => {
      if (sec.getBoundingClientRect().top <= mid) ch = sec.dataset.chapter || ch;
    });
    if (stampChapter && stampChapter.textContent !== ch) stampChapter.textContent = ch;
  }

  function initMotion() {
    const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
    const hasLenis = typeof window.Lenis !== "undefined";

    if (hasGSAP) {
      gsap.registerPlugin(ScrollTrigger);
    }

    if (hasLenis && !reducedMotion) {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5
      });
      if (hasGSAP) {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((time) => {
          lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
        requestAnimationFrame(raf);
      }
    }

    // Back-to-top anchor smooth jump with Lenis
    document.getElementById("back-top")?.addEventListener("click", (e) => {
      if (lenis) {
        e.preventDefault();
        lenis.scrollTo(0, { duration: 1.1 });
      }
    });

    if (!hasGSAP || reducedMotion) {
      const hl = document.getElementById("about-hl");
      if (hl) hl.style.setProperty("--hl", "1");
      document.body.classList.remove("is-entering");
      return;
    }

    // Opening AE slam-in + single subtle impact flash beat
    const tl = gsap.timeline({
      onComplete: () => document.body.classList.remove("is-entering")
    });

    tl.from("#hero-role-wrap", { y: -34, rotation: -9, opacity: 0, duration: 0.42, ease: "back.out(2)" })
      .from("#hero-first", { x: -70, rotation: -6, opacity: 0, duration: 0.46, ease: "power4.out" }, "-=0.26")
      .from("#hero-last", { x: 80, rotation: 6, opacity: 0, duration: 0.48, ease: "power4.out" }, "-=0.3")
      .to("#impact-flash", { opacity: 0.85, duration: 0.055, ease: "none" }, "-=0.14")
      .to("#impact-flash", { opacity: 0, duration: 0.14, ease: "power2.out" })
      .fromTo(cameraRig, { x: -4, y: 3 }, { x: 0, y: 0, duration: 0.22, ease: "elastic.out(1, 0.35)" }, "-=0.18")
      .from(".hero-splash", { scale: 0.65, rotation: -18, opacity: 0, duration: 0.5, ease: "back.out(1.8)" }, "-=0.35")
      .from(".hero-strip", { y: 36, opacity: 0, duration: 0.42, ease: "power3.out" }, "-=0.28");

    // Scroll-scrubbed red highlighter sweep in About
    const hl = document.getElementById("about-hl");
    if (hl) {
      gsap.to(hl, {
        "--hl": 1,
        ease: "none",
        scrollTrigger: {
          trigger: "#about",
          start: "top 75%",
          end: "top 28%",
          scrub: 0.6
        }
      });
    }

    // Manga spread paper slam-ins (safe immediateRender: false so mid-page refresh stays visible)
    gsap.utils.toArray(".manga-panel, .sticky-note").forEach((el, i) => {
      gsap.from(el, {
        y: 44,
        opacity: 0,
        rotation: i % 2 === 0 ? -4 : 4,
        duration: 0.62,
        ease: "back.out(1.4)",
        clearProps: "opacity",
        scrollTrigger: { trigger: el, start: "top 88%", once: true }
      });
    });

    // Skills cut-out cards staggered slap-in
    gsap.from(".skill-card", {
      y: 56,
      scale: 0.94,
      opacity: 0,
      stagger: 0.1,
      duration: 0.58,
      ease: "back.out(1.6)",
      clearProps: "opacity",
      scrollTrigger: { trigger: "#skills-deck", start: "top 85%", once: true }
    });

    // Interests whip-pan alternating left/right slam
    gsap.utils.toArray(".interest-panel").forEach((el, idx) => {
      gsap.from(el, {
        x: idx % 2 === 0 ? -52 : 52,
        opacity: 0,
        duration: 0.56,
        ease: "power3.out",
        clearProps: "opacity",
        scrollTrigger: { trigger: el, start: "top 88%", once: true }
      });
    });

    // Projects manga card deck stagger
    gsap.from(".project-card", {
      y: 62,
      scale: 0.95,
      opacity: 0,
      stagger: 0.12,
      duration: 0.6,
      ease: "back.out(1.5)",
      clearProps: "opacity",
      scrollTrigger: { trigger: "#projects-collage", start: "top 85%", once: true }
    });

    // Closing red sheet card lift
    gsap.from(".closing-card", {
      y: 48,
      scale: 0.96,
      opacity: 0,
      duration: 0.65,
      ease: "power3.out",
      clearProps: "opacity",
      scrollTrigger: { trigger: "#contact", start: "top 84%", once: true }
    });

    // Ensure accurate triggers after fonts load or mid-page refresh
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    } else {
      window.addEventListener("load", () => ScrollTrigger.refresh());
    }
  }

  /* ------------------------------------------------------------------
   * 7. Pointer Tracking + Main Animation Loop
   * ------------------------------------------------------------------ */
  if (finePointer) {
    document.addEventListener("pointermove", (e) => {
      pointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    }, { passive: true });
  }

  function loop() {
    const y = window.scrollY;
    scrollVel = scrollVel * 0.8 + (y - lastY) * 0.2;
    lastY = y;

    if (!reducedMotion && ribbonTrack) {
      ribbonDrift += 0.68 + Math.min(4.5, Math.abs(scrollVel) * 0.18);
      const half = Math.max(600, ribbonTrack.scrollWidth * 0.5);
      ribbonTrack.style.transform = `translate3d(${(-(ribbonDrift % half)).toFixed(1)}px, 0, 0)`;
    }

    updateHUD();
    renderPaperScene();
    requestAnimationFrame(loop);
  }

  hydrate();
  bindPeelCards();
  updateHUD();
  initMotion();

  if (reducedMotion) {
    renderPaperScene();
    window.addEventListener("scroll", updateHUD, { passive: true });
  } else {
    requestAnimationFrame(loop);
  }
})();
