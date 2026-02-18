(function () {
  const data = window.KANU_V3_DATA || {};

  function revealOnScroll() {
    const nodes = document.querySelectorAll("[data-reveal]");
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    nodes.forEach((node) => observer.observe(node));
  }

  function setupNavToggle() {
    const header = document.querySelector(".site-header");
    const btn = document.querySelector("[data-menu-toggle]");
    if (!header || !btn) return;
    btn.addEventListener("click", () => {
      const open = header.getAttribute("data-open") === "true";
      header.setAttribute("data-open", String(!open));
      btn.setAttribute("aria-expanded", String(!open));
    });
  }

  function fillYear() {
    document.querySelectorAll("[data-year]").forEach((n) => {
      n.textContent = String(new Date().getFullYear());
    });
  }

  function fillTextList(targetId, items) {
    const target = document.getElementById(targetId);
    if (!target || !Array.isArray(items)) return;
    target.innerHTML = items
      .map((item) => `<li>${item}</li>`)
      .join("");
  }

  function fillTable(targetId, rows, columns) {
    const target = document.getElementById(targetId);
    if (!target || !Array.isArray(rows) || !Array.isArray(columns)) return;

    const thead = `<thead><tr>${columns
      .map((c) => `<th>${c.label}</th>`)
      .join("")}</tr></thead>`;

    const tbody = `<tbody>${rows
      .map((row) => {
        return `<tr>${columns
          .map((c) => {
            const val = row[c.key] ?? "";
            if (c.key === "priority") {
              const cls = String(val).toLowerCase();
              return `<td><span class="priority ${cls}">${val}</span></td>`;
            }
            return `<td>${val}</td>`;
          })
          .join("")}</tr>`;
      })
      .join("")}</tbody>`;

    target.innerHTML = thead + tbody;
  }

  function fillRoleCards() {
    const target = document.getElementById("roleCards");
    if (!target || !Array.isArray(data.roles)) return;
    target.innerHTML = data.roles
      .map(
        (r) =>
          `<article class="card"><span class="tag">Role</span><h3>${r.role}</h3><p>${r.desc}</p></article>`
      )
      .join("");
  }

  function fillModuleCards() {
    const target = document.getElementById("moduleCards");
    if (!target || !Array.isArray(data.modules)) return;
    target.innerHTML = data.modules
      .map(
        (m) =>
          `<article class="card"><span class="tag">${m.id}</span><h3>${m.title}</h3><p>${m.theme}</p></article>`
      )
      .join("");
  }

  function fillAiLayers() {
    const target = document.getElementById("aiLayerCards");
    if (!target || !Array.isArray(data.aiLayers)) return;
    target.innerHTML = data.aiLayers
      .map(
        (layer) =>
          `<article class="card"><span class="tag">${layer.name}</span><h3>${layer.purpose}</h3><ul>${layer.bullets
            .map((b) => `<li>${b}</li>`)
            .join("")}</ul></article>`
      )
      .join("");
  }

  function fillPhaseTimeline() {
    const target = document.getElementById("phaseTimeline");
    if (!target || !Array.isArray(data.phases)) return;
    target.innerHTML = data.phases
      .map(
        (p, idx) =>
          `<div class="timeline-item"><div class="timeline-index">${idx}</div><div class="card"><h3>${p.phase} — ${p.name}</h3><p><strong>${p.duration}</strong> · ${p.period}</p><p>${p.key}</p></div></div>`
      )
      .join("");
  }

  function fillKpis() {
    const start = data?.meta?.programStart || "-";
    const target = document.getElementById("kpiStart");
    if (target) target.textContent = start;
  }

  document.addEventListener("DOMContentLoaded", () => {
    setupNavToggle();
    revealOnScroll();
    fillYear();
    fillKpis();

    fillTextList("objectiveList", data.objectives);
    fillTable("perimeterTable", data.perimeter, [
      { key: "domain", label: "Domaine" },
      { key: "components", label: "Composants clés" },
      { key: "priority", label: "Priorité" }
    ]);
    fillRoleCards();

    fillModuleCards();
    fillTable("deliverablesTable", data.deliverables, [
      { key: "id", label: "#" },
      { key: "name", label: "Livrable" },
      { key: "format", label: "Format" },
      { key: "slot", label: "Associé à" },
      { key: "template", label: "Template" }
    ]);

    fillAiLayers();
    fillTable("agentsTable", data.agents, [
      { key: "name", label: "Agent" },
      { key: "output", label: "Output" },
      { key: "workflow", label: "Workflow" }
    ]);

    fillPhaseTimeline();
    fillTable("budgetTable", data.budgetMonthlyUsd, [
      { key: "item", label: "Poste" },
      { key: "cost", label: "Coût mensuel USD" },
      { key: "notes", label: "Notes" }
    ]);
    fillTextList("nfrList", data.nfr);
  });
})();
