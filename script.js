/**
 * IMMERSIVE PURE-TYPE EDITION (LOCAL BRANCH: immersive)
 * Hydration, curtain reveal, piano-wave display letters, reactive ink canvas,
 * scroll-velocity ribbon physics, obsidian spotlight, floating project preview,
 * chapter telemetry, and blend-mode spring cursor.
 */

(function () {
  "use strict";

  const p = window.PORTFOLIO || {};
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el && val !== undefined && val !== null) el.textContent = val;
  }

  function extractRepoSlug(url) {
    if (!url) return "Private / local entry";
    try {
      const parsed = new URL(url);
      return parsed.pathname.replace(/^\/+|\/+$/g, "") || parsed.host;
    } catch (_) {
      return url;
    }
  }

  function splitLetters(el, text) {
    if (!el) return;
    el.innerHTML = "";
    const chars = Array.from(text || "");
    const spans = chars.map((ch) => {
      const span = document.createElement("span");
      span.className = "char";
      span.textContent = ch === " " ? "\u00A0" : ch;
      el.appendChild(span);
      return span;
    });

    if (!finePointer || reducedMotion) return;

    spans.forEach((span, idx) => {
      span.addEventListener("mouseenter", () => {
        span.classList.add("is-wave");
        if (spans[idx - 1]) spans[idx - 1].classList.add("is-neighbor");
        if (spans[idx + 1]) spans[idx + 1].classList.add("is-neighbor");
      });
      span.addEventListener("mouseleave", () => {
        span.classList.remove("is-wave");
        if (spans[idx - 1]) spans[idx - 1].classList.remove("is-neighbor");
        if (spans[idx + 1]) spans[idx + 1].classList.remove("is-neighbor");
      });
    });
  }

  /* ------------------------------------------------------------------
   * 1. Hydrate DOM from data.js (exact real data, zero fake content)
   * ------------------------------------------------------------------ */
  function hydrate() {
    const fullName = [p.firstName, p.lastName].filter(Boolean).join(" ").trim() || "Portfolio";
    document.title = `${fullName} — Portfolio`;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", `${fullName} — Portfolio`);

    setText("masthead-name", fullName);
    setText("masthead-year", p.year || "2026");

    const firstEl = document.getElementById("hero-first");
    const lastEl = document.getElementById("hero-last");
    splitLetters(firstEl, p.firstName || "Pranjal");
    splitLetters(lastEl, p.lastName || "Budaniya");

    setText("hero-role", p.role || "");
    setText("hero-location", p.location || "");
    setText("hero-tagline", p.tagline || "");

    // Scroll-velocity kinetic ribbon
    const track = document.getElementById("kinetic-track");
    if (track) {
      const phraseText = (p.ribbonText || `${fullName} — PORTFOLIO — ${p.year || "2026"} —`).trim();
      track.innerHTML = "";
      for (let i = 0; i < 6; i++) {
        const span = document.createElement("span");
        span.className =
          i % 2 === 1
            ? "kinetic-strip__phrase kinetic-strip__phrase--outline"
            : "kinetic-strip__phrase";
        span.textContent = phraseText.replace(/—\s*$/, "").trim();
        const dot = document.createElement("span");
        dot.className = "kinetic-strip__dot";
        track.append(span, dot);
      }
    }

    // About
    const stmt = document.getElementById("about-statement");
    if (stmt && p.about) {
      stmt.innerHTML = "";
      if (p.about.statementPrefix) {
        stmt.appendChild(document.createTextNode(p.about.statementPrefix + " "));
      }
      if (p.about.statementHighlight) {
        const em = document.createElement("span");
        em.className = "statement__accent";
        em.textContent = p.about.statementHighlight;
        stmt.appendChild(em);
      }
      if (p.about.statementSuffix) {
        stmt.appendChild(document.createTextNode(" " + p.about.statementSuffix));
      }
    }
    setText("about-body", p.about?.body || "");

    const detailsEl = document.getElementById("about-details");
    if (detailsEl && Array.isArray(p.about?.details)) {
      detailsEl.innerHTML = "";
      p.about.details.forEach((item) => {
        const row = document.createElement("div");
        row.className = "detail-list__row";
        const dt = document.createElement("dt");
        dt.textContent = item.label;
        const dd = document.createElement("dd");
        dd.textContent = item.value;
        row.append(dt, dd);
        detailsEl.appendChild(row);
      });
    }

    // Skills Matrix (Obsidian band)
    const skillsEl = document.getElementById("skills-list");
    if (skillsEl && Array.isArray(p.skills)) {
      skillsEl.innerHTML = "";
      p.skills.forEach((s, idx) => {
        const row = document.createElement("div");
        row.className = "skill-row js-enter";
        row.style.transitionDelay = `${idx * 55}ms`;

        const num = document.createElement("span");
        num.className = "skill-row__num";
        num.textContent = String(idx + 1).padStart(2, "0");

        const title = document.createElement("h3");
        title.className = "skill-row__group";
        title.textContent = s.group;

        const list = document.createElement("p");
        list.className = "skill-row__list";
        list.textContent = s.list;

        row.append(num, title, list);
        skillsEl.appendChild(row);
      });
    }

    // Interests Stack
    const interestsEl = document.getElementById("interests-list");
    if (interestsEl && Array.isArray(p.interests)) {
      interestsEl.innerHTML = "";
      p.interests.forEach((item, idx) => {
        const row = document.createElement("div");
        row.className = "interest-row js-enter";
        row.style.transitionDelay = `${idx * 60}ms`;

        const num = document.createElement("span");
        num.className = "interest-row__num";
        num.setAttribute("aria-hidden", "true");
        num.textContent = String(idx + 1).padStart(2, "0");

        const content = document.createElement("div");
        content.className = "interest-row__content";

        const title = document.createElement("h3");
        title.className = "interest-row__title";
        title.textContent = item.title;

        const body = document.createElement("p");
        body.className = "interest-row__body";
        body.textContent = item.description;

        content.append(title, body);
        row.append(num, content);
        interestsEl.appendChild(row);
      });
    }

    // Projects Table + Hover Preview Wiring
    const projEl = document.getElementById("projects-rows");
    if (projEl && Array.isArray(p.projects)) {
      projEl.innerHTML = "";
      p.projects.forEach((entry, idx) => {
        const isLink = Boolean(entry.url);
        const row = document.createElement(isLink ? "a" : "div");
        row.className = "index-table__row js-enter";
        row.style.transitionDelay = `${idx * 55}ms`;
        row.setAttribute("role", "row");
        if (isLink) {
          row.href = entry.url;
          row.target = "_blank";
          row.rel = "noopener noreferrer";
          row.dataset.cursorLabel = "OPEN ↗";
        }

        const titleCell = document.createElement("span");
        titleCell.className = "index-table__main";
        titleCell.setAttribute("role", "cell");

        const title = document.createElement("span");
        title.className = isLink
          ? "index-table__title"
          : "index-table__title index-table__title--empty";
        title.textContent = isLink ? `${entry.title} ↗` : entry.title;
        titleCell.appendChild(title);

        if (entry.description) {
          const desc = document.createElement("span");
          desc.className = "index-table__desc";
          desc.textContent = entry.description;
          titleCell.appendChild(desc);
        }

        const type = document.createElement("span");
        type.className = "index-table__type";
        type.setAttribute("role", "cell");
        type.textContent = entry.type;

        const year = document.createElement("span");
        year.className = "index-table__year align-right";
        year.setAttribute("role", "cell");
        year.textContent = entry.year;

        row.append(titleCell, type, year);

        // Attach floating typographic preview metadata
        row.addEventListener("mouseenter", () => showPreview(entry, idx));
        row.addEventListener("mouseleave", hidePreview);

        projEl.appendChild(row);
      });
    }

    // Contact
    setText("contact-heading", p.contact?.heading || "Get in touch.");
    setText("contact-lead", p.contact?.lead || "");
    const emailEl = document.getElementById("contact-email");
    if (emailEl && p.contact?.email) {
      emailEl.textContent = p.contact.email;
      emailEl.href = `mailto:${p.contact.email}`;
      emailEl.dataset.cursorLabel = "MAIL";
    }

    const linksEl = document.getElementById("contact-links");
    if (linksEl && Array.isArray(p.contact?.links)) {
      linksEl.innerHTML = "";
      p.contact.links.forEach((item) => {
        const li = document.createElement("li");
        if (item.url) {
          const a = document.createElement("a");
          a.href = item.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.className = "social-link";
          a.textContent = `${item.label} ↗`;
          li.appendChild(a);
        }
        linksEl.appendChild(li);
      });
    }

    setText("footer-copy", `© ${p.year || new Date().getFullYear()} ${fullName}`);
  }

  /* ------------------------------------------------------------------
   * 2. Floating Typographic Project Preview Plate
   * ------------------------------------------------------------------ */
  const preview = document.getElementById("project-preview");
  let previewActive = false;
  let px = -400;
  let py = -400;
  let ptx = -400;
  let pty = -400;
  let prot = -2;

  function showPreview(entry, idx) {
    if (!preview || !finePointer || reducedMotion) return;
    setText("preview-num", String(idx + 1).padStart(2, "0"));
    setText("preview-badge", entry.url ? "GITHUB ↗" : "LOCAL");
    setText("preview-title", entry.title);
    setText("preview-stack", entry.type);
    setText("preview-slug", extractRepoSlug(entry.url));
    previewActive = true;
    preview.classList.add("is-active");
  }

  function hidePreview() {
    if (!preview) return;
    previewActive = false;
    preview.classList.remove("is-active");
  }

  /* ------------------------------------------------------------------
   * 3. Tactile Blend-Mode Spring Cursor
   * ------------------------------------------------------------------ */
  const cursor = document.getElementById("cursor");
  const cursorLabel = document.getElementById("cursor-label");
  let cx = -100;
  let cy = -100;
  let ctxX = -100;
  let ctxY = -100;
  let cursorVisible = false;

  if (finePointer) {
    document.addEventListener(
      "pointermove",
      (e) => {
        ctxX = e.clientX;
        ctxY = e.clientY;
        ptx = Math.min(window.innerWidth - 330, Math.max(20, e.clientX + 54));
        pty = Math.min(window.innerHeight - 190, Math.max(20, e.clientY - 76));

        if (!cursorVisible) {
          cursorVisible = true;
          cx = ctxX;
          cy = ctxY;
          px = ptx;
          py = pty;
          cursor?.classList.add("is-visible");
        }
      },
      { passive: true }
    );

    document.addEventListener("pointerleave", () => {
      cursorVisible = false;
      cursor?.classList.remove("is-visible");
      hidePreview();
    });

    document.addEventListener("pointerover", (e) => {
      const target = e.target;
      const labeled = target?.closest?.("[data-cursor-label]");
      const interactive = target?.closest?.("a, button");

      if (labeled && cursor && cursorLabel) {
        cursorLabel.textContent = labeled.dataset.cursorLabel;
        cursor.classList.add("is-labeled");
        cursor.classList.remove("is-link");
      } else if (interactive && cursor) {
        cursor.classList.add("is-link");
        cursor.classList.remove("is-labeled");
      } else if (cursor) {
        cursor.classList.remove("is-link", "is-labeled");
      }
    });
  }

  /* ------------------------------------------------------------------
   * 4. Copy Email Micro-Interaction
   * ------------------------------------------------------------------ */
  const copyBtn = document.getElementById("copy-email");
  if (copyBtn) copyBtn.dataset.cursorLabel = "COPY";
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
      try {
        document.execCommand("copy");
      } catch (__) {
        /* ignore */
      }
      ta.remove();
    }
    copyBtn.textContent = "Copied";
    copyBtn.classList.add("is-copied");
    if (cursorLabel) cursorLabel.textContent = "DONE";
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copyBtn.textContent = "Copy address";
      copyBtn.classList.remove("is-copied");
      if (cursorLabel && copyBtn.matches(":hover")) cursorLabel.textContent = "COPY";
    }, 1800);
  });

  /* ------------------------------------------------------------------
   * 5. Obsidian Gallery Spotlight
   * ------------------------------------------------------------------ */
  const spotlightBand = document.getElementById("skills");
  if (spotlightBand && finePointer) {
    spotlightBand.addEventListener(
      "pointermove",
      (e) => {
        const rect = spotlightBand.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
        const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
        spotlightBand.style.setProperty("--spot-x", `${x.toFixed(1)}%`);
        spotlightBand.style.setProperty("--spot-y", `${y.toFixed(1)}%`);
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------
   * 6. Ambient Reactive Ink-Thread Canvas (Band 0 — Paper Hero)
   *    Pure delicate hairlines that bend softly around pointer + click ripples
   * ------------------------------------------------------------------ */
  const canvas = document.getElementById("ambient-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const posterBand = document.querySelector(".poster-band");

  let cw = 0;
  let ch = 0;
  let tCanvas = 0;
  const ripples = [];
  const heroPtr = { x: 0.5, y: 0.48, tx: 0.5, ty: 0.48, active: false };

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = Math.max(1, Math.round(rect.width));
    ch = Math.max(1, Math.round(rect.height));
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  if (canvas && ctx) {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    if (posterBand) {
      posterBand.addEventListener(
        "pointermove",
        (e) => {
          const rect = canvas.getBoundingClientRect();
          heroPtr.tx = (e.clientX - rect.left) / Math.max(1, rect.width);
          heroPtr.ty = (e.clientY - rect.top) / Math.max(1, rect.height);
          heroPtr.active = true;
        },
        { passive: true }
      );
      posterBand.addEventListener("pointerleave", () => {
        heroPtr.active = false;
      });
      posterBand.addEventListener("pointerdown", (e) => {
        if (e.target.closest?.("a, button")) return;
        const rect = canvas.getBoundingClientRect();
        ripples.push({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          r: 8,
          alpha: 0.32
        });
        if (ripples.length > 5) ripples.shift();
      });
    }
  }

  function drawHeroCanvas() {
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, cw, ch);

    heroPtr.x += (heroPtr.tx - heroPtr.x) * 0.08;
    heroPtr.y += (heroPtr.ty - heroPtr.y) * 0.08;

    const pxHero = heroPtr.x * cw;
    const pyHero = heroPtr.y * ch;
    const threads = 16;

    for (let i = 0; i < threads; i++) {
      const frac = i / (threads - 1);
      const baseY = ch * (0.08 + frac * 0.8);
      const isCobalt = i === 8;

      ctx.beginPath();
      ctx.strokeStyle = isCobalt
        ? "rgba(26, 66, 216, 0.2)"
        : "rgba(14, 14, 14, 0.055)";
      ctx.lineWidth = isCobalt ? 1.15 : 0.75;

      const steps = 42;
      for (let s = 0; s <= steps; s++) {
        const u = s / steps;
        const x = u * cw;
        const dx = x - pxHero;
        const dy = baseY - pyHero;
        const dist = Math.hypot(dx, dy);

        const breathe = Math.sin(u * 4.2 + tCanvas * 0.55 + frac * 2.4) * 5;
        const bend =
          Math.exp(-(dist * dist) / (cw * cw * 0.032)) *
          (dy >= 0 ? 1 : -1) *
          (heroPtr.active ? 22 : 6);

        let rippleShift = 0;
        for (let r = 0; r < ripples.length; r++) {
          const rp = ripples[r];
          const rd = Math.hypot(x - rp.x, baseY - rp.y) - rp.r;
          if (Math.abs(rd) < 60) {
            rippleShift += Math.sin((rd / 60) * Math.PI) * rp.alpha * 18;
          }
        }

        const y = baseY + breathe + bend + rippleShift;
        if (s === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Concentric crisp click ripples
    for (let r = ripples.length - 1; r >= 0; r--) {
      const rp = ripples[r];
      ctx.beginPath();
      ctx.strokeStyle = `rgba(26, 66, 216, ${rp.alpha.toFixed(3)})`;
      ctx.lineWidth = 1.1;
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();
      rp.r += 4.6;
      rp.alpha *= 0.962;
      if (rp.alpha < 0.01) ripples.splice(r, 1);
    }

    tCanvas += 0.016;
  }

  /* ------------------------------------------------------------------
   * 7. Scroll-Velocity Kinetic Physics & Exhibition Telemetry
   * ------------------------------------------------------------------ */
  const scrollLine = document.getElementById("scroll-line");
  const scrollBar = document.getElementById("scroll-bar");
  const telemetry = document.getElementById("telemetry");
  const telemetryChapter = document.getElementById("telemetry-chapter");
  const telemetryPct = document.getElementById("telemetry-pct");
  const kineticTrack = document.getElementById("kinetic-track");
  const kineticSkew = document.getElementById("kinetic-skew");
  const heroFirst = document.getElementById("hero-first");
  const heroLast = document.getElementById("hero-last");
  const heroWatermark = document.getElementById("hero-watermark");
  const closingEcho = document.getElementById("closing-echo");
  const darkBands = Array.from(document.querySelectorAll(".surface-obsidian, .surface-cobalt"));
  const chapterSections = Array.from(document.querySelectorAll("section[data-chapter]"));

  let lastScrollY = window.scrollY;
  let velocity = 0;
  let smoothSkew = 0;
  let smoothTrackX = 0;

  function updateChapterUI() {
    const y = window.scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, y / max));

    if (scrollBar) scrollBar.style.transform = `scaleX(${ratio})`;
    if (telemetryPct) {
      telemetryPct.textContent = `${String(Math.round(ratio * 100)).padStart(3, "0")}%`;
    }

    const overDarkTop = darkBands.some((b) => {
      const rect = b.getBoundingClientRect();
      return rect.top <= 4 && rect.bottom >= 4;
    });
    scrollLine?.classList.toggle("is-inverted", overDarkTop);

    telemetry?.classList.toggle("is-shown", y > 120);

    const overDarkBottom = darkBands.some((b) => {
      const rect = b.getBoundingClientRect();
      return rect.top <= window.innerHeight - 16 && rect.bottom >= window.innerHeight - 36;
    });
    telemetry?.classList.toggle("is-light", overDarkBottom);

    let activeChapter = chapterSections[0]?.dataset.chapter || "00 / INTRO";
    const mid = window.innerHeight * 0.45;
    chapterSections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= mid) activeChapter = sec.dataset.chapter || activeChapter;
    });
    if (telemetryChapter && telemetryChapter.textContent !== activeChapter) {
      telemetryChapter.textContent = activeChapter;
    }
  }

  /* ------------------------------------------------------------------
   * 8. Main 60fps Animation Loop (Cursor, Preview, Velocity, Canvas)
   * ------------------------------------------------------------------ */
  function frame() {
    const y = window.scrollY;
    const dy = y - lastScrollY;
    lastScrollY = y;

    // Velocity damping for kinetic ribbon skew
    velocity = velocity * 0.84 + dy * 0.16;
    const targetSkew = reducedMotion ? 0 : Math.max(-10, Math.min(10, -velocity * 0.28));
    smoothSkew += (targetSkew - smoothSkew) * 0.14;

    if (!reducedMotion) {
      const targetX = -((y * 0.42) % 1400);
      smoothTrackX += (targetX - smoothTrackX) * 0.22;

      if (kineticTrack) {
        kineticTrack.style.transform = `translate3d(${smoothTrackX.toFixed(1)}px, 0, 0)`;
      }
      if (kineticSkew) {
        kineticSkew.style.transform = `skewX(${smoothSkew.toFixed(2)}deg)`;
      }

      // Subtle opposing counter-drift on opening hero lines once scrolled
      if (y < window.innerHeight * 1.1 && document.body.classList.contains("is-ready")) {
        if (y > 4) {
          const shift = Math.min(y * 0.08, 48);
          if (heroFirst) heroFirst.style.transform = `translate3d(${(-shift * 0.55).toFixed(1)}px, 0, 0)`;
          if (heroLast) heroLast.style.transform = `translate3d(${(shift * 0.7).toFixed(1)}px, 0, 0)`;
        } else if (heroFirst && heroFirst.style.transform) {
          heroFirst.style.transform = "";
          if (heroLast) heroLast.style.transform = "";
        }
        if (heroWatermark) {
          heroWatermark.style.transform = `translate3d(0, ${(y * 0.15).toFixed(1)}px, 0) rotate(${(y * 0.025).toFixed(2)}deg)`;
        }
      }

      // Drifting hollow echo behind Klein Blue closing poster
      if (closingEcho) {
        const cRect = closingEcho.parentElement?.getBoundingClientRect();
        if (cRect && cRect.top < window.innerHeight) {
          const offset = (window.innerHeight - cRect.top) * 0.14;
          closingEcho.style.transform = `translate3d(${(-offset * 0.55).toFixed(1)}px, ${(offset * 0.12).toFixed(1)}px, 0)`;
        }
      }

      if (window.scrollY < window.innerHeight * 1.2) {
        drawHeroCanvas();
      }
    }

    // Spring cursor
    if (cursor && finePointer && cursorVisible) {
      cx += (ctxX - cx) * 0.2;
      cy += (ctxY - cy) * 0.2;
      cursor.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) translate(-50%, -50%)`;
    }

    // Spring floating project preview plate
    if (preview && finePointer && (previewActive || Math.abs(ptx - px) > 0.5)) {
      const dxp = ptx - px;
      px += dxp * 0.14;
      py += (pty - py) * 0.14;
      prot += (Math.max(-6, Math.min(6, dxp * 0.08)) - prot) * 0.14;
      preview.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) rotate(${prot.toFixed(2)}deg)`;
    }

    updateChapterUI();
    requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------------
   * 9. Scroll-Reveal Choreography
   * ------------------------------------------------------------------ */
  function initReveals() {
    const els = Array.from(document.querySelectorAll(".js-enter"));
    if (reducedMotion || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px 90px 0px" }
    );

    els.forEach((el) => observer.observe(el));
  }

  hydrate();
  updateChapterUI();
  initReveals();

  if (reducedMotion) {
    document.body.classList.remove("is-loading");
    document.body.classList.add("is-ready");
    drawHeroCanvas();
    window.addEventListener("scroll", updateChapterUI, { passive: true });
  } else {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.body.classList.remove("is-loading");
        document.body.classList.add("is-ready");
      });
    });
    requestAnimationFrame(frame);
  }
})();
