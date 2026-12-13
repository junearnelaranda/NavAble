// Review Criteria: the full list of checks from review-criteria.js, one card
// per accessibility feature, plus the photo checks, report checks and the
// standard reasons for rejecting. Nothing here reads the database.
document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const K = window.NavAbleKit;
  const C = window.NavAbleCriteria;
  const { el } = K;
  const main = document.getElementById("main-content");
  const panel = main.querySelector('[data-panel="criteria"]');

  const list = (items) => el("ul", {}, items.map((text) => el("li", { text })));
  const column = (title, items) => el("div", {}, el("h3", { text: title }), list(items));

  const howTo = el("section", { className: "nv-section", "aria-labelledby": "howTitle" },
    el("div", { className: "nv-card" },
      el("div", { className: "nv-card-head" },
        el("div", {},
          el("h2", { id: "howTitle", text: "How to decide" }),
          el("p", { text: `Version: ${C.VERSION}. Measurements are from ${C.SOURCE}.` }))),
      el("ol", { style: "margin:0;padding-left:20px;display:grid;gap:6px;line-height:1.5" },
        el("li", { text: "Approve only when every required check for the photo and the feature is met. The approve button unlocks once all are ticked." }),
        el("li", { text: "Use the BP 344 minimums to judge what the photo shows. You don't need to measure; reject when the feature is clearly below them, for example a steep ramp or steps at an entrance." }),
        el("li", { text: "When in doubt, reject with the reason that fits best and say what photo would help. The contributor can send a better one." }),
        el("li", { text: "Every decision is saved with the reason or the criteria met, so it can be checked later." }))));

  const photoChecks = el("section", { className: "nv-section", "aria-labelledby": "photoTitle" },
    el("div", { className: "nv-card" },
      el("div", { className: "nv-card-head" },
        el("div", {},
          el("h2", { id: "photoTitle", text: "Every photo" }),
          el("p", { text: "Required for every feature, from AI detections, route guides and reports." }))),
      el("div", { className: "nv-criteria-cols" },
        column("Required", C.PHOTO_CHECKS),
        column("Also required for route guides", C.GUIDE_CHECKS))));

  const featureCards = C.FEATURES.map((feature) => {
    const id = `feature-${feature.name.toLowerCase().replace(/\W+/g, "-")}`;
    return el("section", { className: "nv-section", "aria-labelledby": id },
      el("div", { className: "nv-card" },
        el("div", { className: "nv-card-head" },
          el("div", {},
            el("h2", { id, text: feature.name }),
            feature.labels.length ? el("p", { text: `AI label: ${feature.labels.join(", ")}` }) : el("p", { text: "Not detected by the AI; added through guides and reports." }))),
        el("div", { className: "nv-criteria-cols" },
          column("Approve only if the photo shows", feature.look),
          column("Good to see (not required)", feature.extras),
          column("BP 344 minimums (reference)", feature.standard),
          column("Reject look-alikes", feature.notThis))));
  });

  const reportChecks = el("section", { className: "nv-section", "aria-labelledby": "reportTitle" },
    el("div", { className: "nv-card" },
      el("div", { className: "nv-card-head" },
        el("div", {},
          el("h2", { id: "reportTitle", text: "Reports" }),
          el("p", { text: "Reports describe a problem at a place. Check these before setting a report to Verified or Resolved." }))),
      el("div", { className: "nv-criteria-cols" },
        column("Every report", C.REPORT_CHECKS),
        column("By report type", Object.entries(C.REPORT_TYPE_CHECKS).map(([type, text]) => `${type}: ${text}`)))));

  const reasonText = (reason) => (reason.hint ? `${reason.value}: ${reason.hint.toLowerCase()}.` : `${reason.value}.`);
  const reasons = el("section", { className: "nv-section", "aria-labelledby": "reasonTitle" },
    el("div", { className: "nv-card" },
      el("div", { className: "nv-card-head" },
        el("div", {},
          el("h2", { id: "reasonTitle", text: "Reasons for rejecting" }),
          el("p", { text: "Pick the reason that fits best. Other needs a note. Contributors see the reason in their notification." }))),
      el("div", { className: "nv-criteria-cols" },
        column("Features (AI detections and route guides)", C.reasonOptions("guide").map(reasonText)),
        column("Reports", C.reasonOptions("report").map(reasonText)))));

  panel.replaceChildren(howTo, photoChecks, ...featureCards, reportChecks, reasons);
  main.setAttribute("aria-busy", "false");
  document.getElementById("criteriaPrint").addEventListener("click", () => window.print());
});
