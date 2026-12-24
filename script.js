(() => {
  "use strict";

  const heroConfig = window.HERO_VIDEO || {};
  const categories = window.DEMO_CATEGORIES || [];

  /* ------------------------------------------------------------------------
     1. Hero Teaser Video & Full-Video Modal
     ------------------------------------------------------------------------ */
  const heroContainer = document.getElementById("hero-video-container");
  const heroToolbarLabel = document.getElementById("hero-toolbar-label");
  const heroToolbarAction = document.getElementById("hero-toolbar-action");
  const videoDialog = document.getElementById("video-dialog");
  const videoModalBody = document.getElementById("video-modal-body");

  function renderHeroVideo() {
    if (!heroContainer) return;
    if (heroToolbarLabel && heroConfig.toolbarLabel) {
      heroToolbarLabel.textContent = heroConfig.toolbarLabel;
    }

    if (heroConfig.src) {
      heroContainer.closest("figure").hidden = false;
      heroContainer.innerHTML = `
        <video id="hero-video" aria-label="Extreme BFM project video" controls autoplay muted loop playsinline preload="metadata" ${
          heroConfig.poster ? `poster="${heroConfig.poster}"` : ""
        }>
          <source src="${heroConfig.src}" type="video/mp4">
        </video>
      `;

      if (heroToolbarAction) {
        const dur = heroConfig.duration ? ` (${heroConfig.duration})` : "";
        const action = heroConfig.narrated ? "Watch with English narration" : "Watch the full video";
        heroToolbarAction.innerHTML = `<span>${action}${dur} &rarr;</span>`;
        heroToolbarAction.classList.remove("muted-action");
      }
    }
  }

  function openFullVideoModal() {
    if (!videoDialog || !videoModalBody) return;
    const modalSrc = heroConfig.fullSrc || heroConfig.src;
    if (!modalSrc) return;

    videoModalBody.innerHTML = `
      <video id="overview-video" controls ${heroConfig.narrated ? "" : "muted"} playsinline preload="metadata" ${
        heroConfig.poster ? `poster="${heroConfig.poster}"` : ""
      }>
        <source src="${modalSrc}" type="video/mp4">
      </video>
    `;
    const hero = document.getElementById("hero-video");
    if (hero && !hero.paused) {
      hero.pause();
      // Closing the full video must not restart the narration in the preview.
      if (heroConfig.narrated) hero.muted = true;
      videoDialog.addEventListener("close", () => hero.play().catch(() => {}), { once: true });
    }
    videoDialog.showModal();
    // Start in the button's click handler so the browser permits audible playback.
    videoModalBody.querySelector("video").play().catch(() => {
      // If autoplay is restricted, the native play button remains available.
    });
  }

  document.querySelectorAll("[data-open-video]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (heroConfig.fullSrc || heroConfig.src) {
        openFullVideoModal();
      }
    });
  });

  /* ------------------------------------------------------------------------
     2. Categorized Demonstration Grids & Tabs
     ------------------------------------------------------------------------ */
  const demoSectionsEl = document.getElementById("demo-sections");
  const filters = document.querySelector(".demo-tabs");

  function timestamps(clip) {
    const times = clip.kicks || clip.falls;
    if (!times) return "";
    const event = clip.kicks ? "Kick" : "Fall";
    const buttons = times.map((time) => {
      const label = clip.kicks ? `${time.toFixed(1)} s` :
        `${Math.floor(time / 60)}:${String(time % 60).padStart(2, "0")}`;
      return `<button type="button" data-seconds="${time}"
                aria-label="Play just before ${event.toLowerCase()} at ${label}">${label}</button>`;
    });
    return `<div class="clip-events">
              <span>${event}${times.length > 1 ? "s" : ""}</span>
              ${buttons.join("")}
            </div>`;
  }

  function clipCard(cat, clip) {
    const base = `assets/media/${cat.id}/${clip.slug}`;
    const revision = clip.revision ? `?v=${clip.revision}` : "";
    const label = [clip.title, clip.motion, cat.tab].filter(Boolean).join(" · ");
    return `
      <article class="demo-card">
        <div class="clip-screen">
          <video muted playsinline preload="none" ${clip.holdLastFrame ? "data-hold-last-frame" : ""} poster="${base}.jpg${revision}" src="${base}.mp4${revision}"
                 aria-label="${label}"></video>
          <button type="button" class="clip-play" aria-label="Play ${label}">
            <svg aria-hidden="true"><use href="#icon-video"/></svg>
            <span>${clip.duration}</span>
          </button>
        </div>
        <div class="clip-caption">
          <div class="clip-heading">
            <h4>${clip.title}</h4>
            ${clip.motion ? `<span class="clip-motion">${clip.motion}</span>` : ""}
            ${clip.partial ? '<span class="clip-partial">Partial</span>' : ""}
          </div>
          ${timestamps(clip)}
          <p class="clip-error" role="status" hidden>Unable to play this clip. <a href="${base}.mp4${revision}">Open MP4</a></p>
        </div>
      </article>
    `;
  }

  function bindClipControls(card) {
    const video = card.querySelector("video");
    const playButton = card.querySelector(".clip-play");
    const error = card.querySelector(".clip-error");

    async function play(start) {
      error.hidden = true;
      playButton.hidden = true;
      video.controls = true;
      // Before metadata loads, currentTime sets the initial playback position.
      video.currentTime = start;
      try {
        await video.play();
      } catch (err) {
        if (err.name !== "AbortError") error.hidden = false;
      }
    }

    playButton.addEventListener("click", () => {
      play(0);
      video.focus({ preventScroll: true });
    });
    card.querySelectorAll("[data-seconds]").forEach((button) => {
      button.addEventListener("click", () => play(Math.max(0, Number(button.dataset.seconds) - 1.5)));
    });
    video.addEventListener("ended", () => {
      video.controls = false;
      playButton.hidden = false;
      if (!video.hasAttribute("data-hold-last-frame")) video.load();
    });
  }

  function renderDemos() {
    if (!demoSectionsEl || !filters) return;
    const total = categories.reduce((sum, cat) => sum + cat.clips.length, 0);
    const tabs = [{ id: "all", tab: "All", count: total }, ...categories];
    filters.innerHTML = tabs.map((cat) => `
      <button type="button" class="demo-tab" data-category="${cat.id}"
              aria-pressed="${cat.id === "all"}" aria-controls="demo-sections">
        ${cat.tab} <span>${cat.count ?? cat.clips.length}</span>
      </button>
    `).join("");
    demoSectionsEl.innerHTML = categories.map((cat, index) => `
      <section class="demo-category-group" id="cat-${cat.id}" aria-labelledby="heading-${cat.id}">
        <div class="category-header">
          <div class="category-heading-wrap">
            <span class="category-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
            <h3 id="heading-${cat.id}" class="category-title">${cat.title}</h3>
          </div>
          <p class="category-subtitle">${cat.subtitle}</p>
        </div>
        <div class="demo-grid">${cat.clips.map((clip) => clipCard(cat, clip)).join("")}</div>
      </section>
    `).join("");
    demoSectionsEl.querySelectorAll(".demo-card").forEach(bindClipControls);

    const buttons = filters.querySelectorAll("button");
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const selected = button.dataset.category;
        buttons.forEach((tab) => tab.setAttribute("aria-pressed", String(tab === button)));
        demoSectionsEl.querySelectorAll(".demo-category-group").forEach((group) => {
          group.hidden = selected !== "all" && group.id !== `cat-${selected}`;
          if (group.hidden) group.querySelectorAll("video").forEach((video) => video.pause());
        });
        updateScrollSpy();
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Native <dialog> Modals (Paper Figures & Video Lightbox)
     ------------------------------------------------------------------------ */
  const figureDialog = document.getElementById("figure-dialog");
  if (figureDialog) {
    const body = figureDialog.querySelector(".figure-modal-body");
    const scale = figureDialog.querySelector(".figure-scale");
    const title = figureDialog.querySelector(".modal-title");

    function resizeFigure(zoomed) {
      scale.setAttribute("aria-pressed", String(zoomed));
      body.classList.toggle("zoomed", zoomed);
      body.scrollTo(0, 0);
    }

    document.querySelectorAll(".figure-zoom").forEach((button) => {
      button.addEventListener("click", () => {
        const preview = button.querySelector("img");
        const image = new Image();
        image.alt = preview.alt;
        image.src = button.dataset.full || preview.src;
        title.textContent = button.closest("figure").querySelector("figcaption strong").textContent;
        body.replaceChildren(image);
        figureDialog.showModal();
        resizeFigure(false);
      });
    });
    scale.addEventListener("click", () => resizeFigure(!body.classList.contains("zoomed")));
  }

  document.querySelectorAll(".modal-dialog").forEach((dialog) => {
    dialog.querySelectorAll("[data-close-dialog]").forEach((closeBtn) => {
      closeBtn.addEventListener("click", () => dialog.close());
    });

    // Close on backdrop click
    dialog.addEventListener("click", (event) => {
      const rect = dialog.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (!inside) dialog.close();
    });

    // Pause video on dialog close
    dialog.addEventListener("close", () => {
      dialog.querySelectorAll("video").forEach((v) => {
        v.pause();
        v.currentTime = 0;
      });
    });
  });

  /* ------------------------------------------------------------------------
     4. Sticky Section Navigation Scroll Spy & Back-to-Top
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll(".section-nav .nav-link"));
  const observedSections = navLinks
    .map((link) => {
      const id = link.getAttribute("data-section");
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  function setActiveNav(sectionId) {
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("data-section") === sectionId);
    });
  }

  function updateScrollSpy() {
    if (observedSections.length === 0) return;
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    if (atBottom) {
      setActiveNav(observedSections[observedSections.length - 1].id);
      return;
    }

    let currentId = observedSections[0].id;
    const offset = 130;
    for (const sec of observedSections) {
      if (sec.getBoundingClientRect().top <= offset) {
        currentId = sec.id;
      }
    }
    setActiveNav(currentId);
  }

  let spyScheduled = false;
  const onScrollSpy = () => {
    if (spyScheduled) return;
    spyScheduled = true;
    window.requestAnimationFrame(() => {
      spyScheduled = false;
      updateScrollSpy();
    });
  };
  window.addEventListener("scroll", onScrollSpy, { passive: true });
  window.addEventListener("resize", onScrollSpy, { passive: true });
  const backToTopBtn = document.querySelector(".back-to-top");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (history.replaceState) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Copy BibTeX Button
     ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById("copy-citation");
  const copyText = document.getElementById("copy-citation-text");
  const bibtexEl = document.getElementById("bibtex");

  if (copyBtn && copyText && bibtexEl) {
    copyBtn.addEventListener("click", async () => {
      const text = bibtexEl.textContent || "";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }
        copyBtn.classList.add("copied");
        copyText.textContent = "Copied!";
        setTimeout(() => {
          copyBtn.classList.remove("copied");
          copyText.textContent = "Copy";
        }, 1800);
      } catch {
        copyText.textContent = "Copy failed";
        setTimeout(() => {
          copyText.textContent = "Copy";
        }, 1800);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Initialize
     ------------------------------------------------------------------------ */
  renderHeroVideo();
  renderDemos();
  updateScrollSpy();
})();
