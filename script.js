/**
 * PURE-TYPE SWISS PORTFOLIO — HYDRATION & SCROLL CHOREOGRAPHY
 * No images, no top buttons, pure typographic motion.
 */

(function () {
  "use strict";

  const p = window.PORTFOLIO || {};
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el && val !== undefined && val !== null) el.textContent = val;
  }

  function hydrate() {
    const fullName = [p.firstName, p.lastName].filter(Boolean).join(" ").trim() || "Portfolio";
    document.title = `${fullName} — Portfolio`;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", `${fullName} — Portfolio`);

    setText("masthead-name", fullName);
    setText("masthead-year", p.year || "2026");
    setText("hero-first", p.firstName || "Your");
    setText("hero-last", p.lastName || "Name");
    setText("hero-role", p.role || "");
    setText("hero-location", p.location || "");
    setText("hero-tagline", p.tagline || "");

    // Populate scroll-scrubbed kinetic ribbon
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

    // About statement with sharp cobalt italic emphasis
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
        row.style.transitionDelay = `${idx * 45}ms`;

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

    // Interests Stack (Outlined-to-Solid numerals)
    const interestsEl = document.getElementById("interests-list");
    if (interestsEl && Array.isArray(p.interests)) {
      interestsEl.innerHTML = "";
      p.interests.forEach((item, idx) => {
        const row = document.createElement("div");
        row.className = "interest-row js-enter";
        row.style.transitionDelay = `${idx * 50}ms`;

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

    // Projects Table
    const projEl = document.getElementById("projects-rows");
    if (projEl && Array.isArray(p.projects)) {
      projEl.innerHTML = "";
      p.projects.forEach((entry, idx) => {
        const isLink = Boolean(entry.url);
        const row = document.createElement(isLink ? "a" : "div");
        row.className = "index-table__row js-enter";
        row.style.transitionDelay = `${idx * 45}ms`;
        row.setAttribute("role", "row");
        if (isLink) {
          row.href = entry.url;
          row.target = "_blank";
          row.rel = "noopener noreferrer";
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
        projEl.appendChild(row);
      });
    }

    // Contact (Klein Blue closing poster)
    setText("contact-heading", p.contact?.heading || "Get in touch.");
    setText("contact-lead", p.contact?.lead || "");
    const emailEl = document.getElementById("contact-email");
    if (emailEl && p.contact?.email) {
      emailEl.textContent = p.contact.email;
      emailEl.href = `mailto:${p.contact.email}`;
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
        } else {
          const span = document.createElement("span");
          span.className = "social-link social-link--empty";
          span.textContent = item.label;
          li.appendChild(span);
        }
        linksEl.appendChild(li);
      });
    }

    setText("footer-copy", `© ${p.year || new Date().getFullYear()} ${fullName}`);
  }

  // Copy email feedback
  const copyBtn = document.getElementById("copy-email");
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
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copyBtn.textContent = "Copy address";
      copyBtn.classList.remove("is-copied");
    }, 1800);
  });

  // Scroll-scrubbed kinetic ribbon, watermark drift, and adaptive progress bar color
  const scrollLine = document.getElementById("scroll-line");
  const scrollBar = document.getElementById("scroll-bar");
  const kineticTrack = document.getElementById("kinetic-track");
  const heroWatermark = document.getElementById("hero-watermark");
  const darkBands = Array.from(document.querySelectorAll(".surface-obsidian, .surface-cobalt"));

  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, y / max));

    if (scrollBar) {
      scrollBar.style.transform = `scaleX(${ratio})`;
    }

    if (scrollLine) {
      const overDark = darkBands.some((band) => {
        const rect = band.getBoundingClientRect();
        return rect.top <= 4 && rect.bottom >= 4;
      });
      scrollLine.classList.toggle("is-inverted", overDark);
    }

    if (!reducedMotion) {
      if (kineticTrack) {
        const shift = -((y * 0.38) % 1200);
        kineticTrack.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
      }
      if (heroWatermark && y < window.innerHeight * 1.2) {
        heroWatermark.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0)`;
      }
    }

    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    },
    { passive: true }
  );

  // Subtle entrance observer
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
  onScroll();
  initReveals();
})();
