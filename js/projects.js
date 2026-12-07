import { projects } from "./data.js";
import { $, el, initPage } from "./common.js";
import { StepViewer } from "./viewer.js";

function buildViewerControls(viewerInstance, hud) {
  const statusEl = hud.querySelector(".viewer-status");
  const buttons = hud.querySelectorAll("[data-action]");

  viewerInstance.onStatus = (state, message) => {
    statusEl.textContent = message;
    statusEl.dataset.state = state;
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.dataset.action;
      if (action === "reset") viewerInstance.resetView();
      if (action === "rotate") {
        const on = viewerInstance.toggleAutoRotate();
        btn.classList.toggle("active", on);
      }
      if (action === "fullscreen") {
        const canvasWrap = hud.closest(".project-viewer");
        if (!document.fullscreenElement) canvasWrap.requestFullscreen?.();
        else document.exitFullscreen?.();
      }
    });
  });
}

// ---------------------------------------------------------------------------
// Project tabs: one tab per project, only the selected project's card shows.
// ---------------------------------------------------------------------------
const tabItems = []; // { id, tab, panel }
let tabBar = null;

function registerTab(project, card) {
  const wrap = $("#projects-list");
  if (!tabBar) {
    tabBar = el("div", "project-tabs", "");
    tabBar.setAttribute("role", "tablist");
    tabBar.setAttribute("aria-label", "Projects");
    wrap.before(tabBar);
    tabBar.addEventListener("keydown", onTabKeydown);
  }

  const tab = el(
    "button",
    "project-tab",
    `<span>${project.short || project.name}</span>${project.status ? `<span class="tab-status">${project.status}</span>` : ""}`
  );
  tab.type = "button";
  tab.id = `tab-${project.id}`;
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", `project-${project.id}`);
  tab.addEventListener("click", () => selectProject(project.id, { updateHash: true, keepInView: true }));
  tabBar.appendChild(tab);

  card.id = `project-${project.id}`;
  card.setAttribute("role", "tabpanel");
  card.setAttribute("aria-labelledby", tab.id);
  card.hidden = true;

  tabItems.push({ id: project.id, tab, panel: card });
}

function selectProject(id, { updateHash = false, keepInView = false } = {}) {
  const target = tabItems.find((t) => t.id === id) || tabItems[0];
  if (!target) return;

  for (const item of tabItems) {
    const active = item === target;
    item.panel.hidden = !active;
    item.tab.setAttribute("aria-selected", String(active));
    item.tab.tabIndex = active ? 0 : -1;
  }

  if (updateHash) history.replaceState(null, "", `#${target.id}`);

  // If the tab bar scrolled off the top (e.g. after reading a long write-up), bring it back.
  if (keepInView && tabBar.getBoundingClientRect().top < 80) {
    tabBar.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function onTabKeydown(e) {
  const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
  if (!keys.includes(e.key)) return;
  e.preventDefault();
  const current = tabItems.findIndex((t) => t.tab === document.activeElement);
  let next = current < 0 ? 0 : current;
  if (e.key === "ArrowRight") next = (current + 1) % tabItems.length;
  if (e.key === "ArrowLeft") next = (current - 1 + tabItems.length) % tabItems.length;
  if (e.key === "Home") next = 0;
  if (e.key === "End") next = tabItems.length - 1;
  tabItems[next].tab.focus();
  selectProject(tabItems[next].id, { updateHash: true });
}

function selectInitialProject() {
  const fromHash = decodeURIComponent(location.hash.replace(/^#/, ""));
  selectProject(fromHash);
  window.addEventListener("hashchange", () =>
    selectProject(decodeURIComponent(location.hash.replace(/^#/, "")))
  );
}

function renderProjects() {
  const wrap = $("#projects-list");

  for (const project of projects) {
    const bullets = project.bullets.map((b) => `<li>${b}</li>`).join("");
    const tags = (project.tags || []).map((t) => `<span class="tag">${t}</span>`).join("");
    const future = project.future
      ? `<div class="project-future">
           <p class="project-future-label">What's next</p>
           <p>${project.future}</p>
         </div>`
      : "";

    const layoutNotesHtml = project.layoutNotes
      ? `<div class="layout-notes">
           <p class="layout-notes-label">2D Layout Notes</p>
           <ul class="layout-notes-list">${project.layoutNotes.map((n) => `<li>${n}</li>`).join("")}</ul>
         </div>`
      : "";

    const galleryHtml = project.images && project.images.length
      ? `<div class="project-gallery">
           <p class="gallery-label">Photos</p>
           <div class="gallery-grid">
             ${project.images
               .map(
                 (img) =>
                   `<figure class="gallery-item">
                      <img src="${img.src}" alt="${img.caption}" loading="lazy" />
                      <figcaption>${img.caption}</figcaption>
                    </figure>`
               )
               .join("")}
           </div>
         </div>`
      : "";

    const deepDiveHtml = project.deepDive && project.deepDive.length
      ? `<details class="deep-dive">
           <summary>
             <span class="dd-summary-text">
               <span class="dd-badge">Deep dive</span>
               <span class="dd-title">Design justification &amp; in-depth write-up</span>
               <span class="dd-sub">Why each switch, component, and circuit was chosen, plus the bring-up test plan and what I'd do differently</span>
             </span>
             <span class="dd-toggle" aria-hidden="true"></span>
           </summary>
           <div class="deep-dive-body">
             ${project.deepDive
               .map(
                 (section) =>
                   `<section class="dd-section">
                      <h4>${section.title}</h4>
                      ${section.intro ? `<p class="dd-intro">${section.intro}</p>` : ""}
                      <ul>${section.items.map((item) => `<li>${item}</li>`).join("")}</ul>
                      ${section.figures && section.figures.length
                        ? `<div class="dd-figures">${section.figures
                            .map(
                              (fig) =>
                                `<figure class="dd-figure">
                                   <img src="${fig.src}" alt="${fig.caption}" loading="lazy" />
                                   <figcaption>${fig.caption}</figcaption>
                                 </figure>`
                            )
                            .join("")}</div>`
                        : ""}
                    </section>`
               )
               .join("")}
           </div>
         </details>`
      : "";

    const extra = layoutNotesHtml || galleryHtml || deepDiveHtml
      ? `<div class="project-extra">${deepDiveHtml}${layoutNotesHtml}${galleryHtml}</div>`
      : "";

    const card = el(
      "article",
      "project-card reveal",
      `<div class="project-info">
         <h3>${project.name}</h3>
         <p class="project-meta">${project.tool}${project.dates ? " · " + project.dates : ""}</p>
         <p class="project-summary">${project.summary}</p>
         ${project.deepDive && project.deepDive.length
           ? `<button type="button" class="dd-jump"><span class="dd-jump-badge">Don't miss</span> Design justification &amp; in-depth write-up <span aria-hidden="true">↓</span></button>`
           : ""}
         <ul class="project-bullets">${bullets}</ul>
         <div class="tags">${tags}</div>
         ${future}
       </div>
       ${project.model
         ? `<div class="project-viewer">
              <div class="viewer-canvas"></div>
              <div class="viewer-hud">
                <span class="viewer-status" data-state="idle">Scroll to load the 3D model</span>
                <div class="viewer-toolbar">
                  <button data-action="reset" title="Reset view">Reset</button>
                  <button data-action="rotate" title="Toggle auto-rotate">Rotate</button>
                  <button data-action="fullscreen" title="Fullscreen">⤢</button>
                </div>
              </div>
            </div>`
         : `<div class="project-viewer project-viewer-pending">
              <div class="pending-note">
                <strong>Interactive 3D model coming soon</strong>
                <span>The board is still in the design stage. Its 3D view will go here once it's laid out.</span>
              </div>
            </div>`}
       ${extra}`
    );

    wrap.appendChild(card);
    registerTab(project, card);

    const jump = card.querySelector(".dd-jump");
    const deepDive = card.querySelector(".deep-dive");
    if (jump && deepDive) {
      jump.addEventListener("click", () => {
        deepDive.open = true;
        deepDive.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    if (!project.model) continue;

    const canvasEl = card.querySelector(".viewer-canvas");
    const hud = card.querySelector(".viewer-hud");

    let viewer = null;
    const loadObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !viewer) {
            viewer = new StepViewer(canvasEl, { modelUrl: project.model });
            buildViewerControls(viewer, hud);
            viewer.load();
            loadObserver.disconnect();
          }
        }
      },
      { threshold: 0.2, rootMargin: "200px" }
    );
    loadObserver.observe(canvasEl);
  }
}

// Hover preview: the gallery thumbnails are cropped, so hovering one pops up
// the full, uncropped image in the middle of the screen. Pointer-only; touch
// devices have no hover, so they keep the plain thumbnails.
function initImagePreview() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const preview = el("div", "image-preview", `<img alt="" />`);
  preview.setAttribute("aria-hidden", "true");
  document.body.appendChild(preview);
  const previewImg = preview.querySelector("img");

  document.addEventListener("mouseover", (e) => {
    const img = e.target.closest?.(".gallery-item img, .dd-figure img");
    if (!img) return;
    previewImg.src = img.currentSrc || img.src;
    preview.classList.add("is-visible");
  });
  document.addEventListener("mouseout", (e) => {
    const img = e.target.closest?.(".gallery-item img, .dd-figure img");
    if (!img || img.contains(e.relatedTarget)) return;
    preview.classList.remove("is-visible");
  });
  window.addEventListener("scroll", () => preview.classList.remove("is-visible"), { passive: true });
}

renderProjects();
selectInitialProject();
initImagePreview();
initPage();
