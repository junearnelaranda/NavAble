// Review criteria: what an admin checks before approving or rejecting an
// accessibility feature, so every admin decides the same way. Used by
// AI Verification, Route Guides and Reports, and listed in full on the
// Review Criteria page (datas/criteria.html).
//
// The checks are things an admin can see in a photo. The measurements come
// from Batas Pambansa Blg. 344 (the Accessibility Law) and its Implementing
// Rules and Regulations. They are a reference for judging a photo, not
// something to measure.
(() => {
  "use strict";

  const K = window.NavAbleKit;
  const { el, icon } = K;

  const VERSION = "December 2026";
  const SOURCE = "Batas Pambansa Blg. 344 (Accessibility Law) and its Implementing Rules and Regulations";
  const PAGE = "criteria.html";

  // Checks for every photo, whatever the feature.
  const PHOTO_CHECKS = [
    "The photo is clear: not too dark, blurry, far away or cropped.",
    "It was taken at this place (signs, the building or the pin match).",
    "It is a real photo of the place, not a screenshot, stock image or drawing."
  ];

  // Extra checks for guides, whose photos are shown to everyone.
  const GUIDE_CHECKS = [
    "The directions in the guide match what the photos show.",
    "No faces, plate numbers or other personal details can be seen."
  ];

  // look: required checks, seen in the photo. extras: good to see, not
  // required. standard: BP 344 reference. notThis: look-alikes to reject.
  const FEATURES = [
    {
      name: "Wheelchair ramp",
      labels: ["ramp"],
      look: [
        "A sloped walkway a wheelchair can roll up, not stairs, a single step or a car driveway.",
        "The slope looks gentle, not steep.",
        "It leads somewhere people need to go (an entrance or another level), and nothing blocks it."
      ],
      extras: ["Handrails on both sides.", "A raised edge (curb) on open sides."],
      standard: [
        "Slope no steeper than 1:12 (1 m of rise for every 12 m of length).",
        "Clear width of at least 1.20 m.",
        "Level landings of at least 1.50 m at the top, at the bottom and between ramp sections.",
        "Handrails on both sides, at 0.90 m and 0.70 m, when the ramp rises more than 0.20 m or is longer than 2.00 m.",
        "A curb at least 0.10 m high on open sides."
      ],
      notThis: ["Stairs or single steps", "Car driveways and loading ramps", "Escalators", "Slopes with steps partway up"]
    },
    {
      name: "Accessible entrance",
      labels: ["accessible_entrance"],
      look: [
        "A way in with no steps: level, or reached by a ramp.",
        "A door or opening wide enough for a wheelchair.",
        "It is open to the public, not a staff-only, service or fire exit."
      ],
      extras: ["The PWD sign (International Symbol of Access).", "Lever handles or automatic doors."],
      standard: [
        "Door clear width of at least 0.80 m.",
        "A level space in front of the door where a wheelchair can stop and turn.",
        "Door handles between 0.82 m and 1.06 m from the floor.",
        "A revolving door or turnstile has an accessible door beside it."
      ],
      notThis: ["Entrances with steps only", "Revolving doors or turnstiles with no side door", "Narrow gates", "Service doors and fire exits"]
    },
    {
      name: "Accessible restroom",
      labels: ["accessible_restroom"],
      look: [
        "The PWD sign on the door, or grab bars beside the toilet.",
        "A stall or room big enough to turn a wheelchair around in.",
        "A wide door with no step at the doorway."
      ],
      extras: ["A sink low enough to reach from a wheelchair."],
      standard: [
        "Toilet stall of at least 1.70 m by 1.80 m.",
        "Turning space of 1.50 m by 1.50 m.",
        "Door clear width of at least 0.80 m.",
        "Grab bars beside the toilet; toilet seat about 0.45 m from the floor."
      ],
      notThis: ["Regular CR doors with only a male or female sign", "Janitor and utility rooms", "Stalls too narrow for a wheelchair"]
    },
    {
      name: "Elevator",
      labels: ["elevator"],
      look: [
        "An elevator door or the inside of the car, not an escalator or a plain metal door.",
        "Buttons a person in a wheelchair can reach.",
        "It serves the floors the public uses, not a freight or staff-only lift."
      ],
      extras: ["Raised or braille buttons.", "A sound or display that announces each floor."],
      standard: [
        "Car at least 1.10 m wide and 1.40 m deep.",
        "Door clear width of at least 0.80 m.",
        "Highest control button no more than 1.20 m from the floor.",
        "Raised or braille markings on the buttons."
      ],
      notThis: ["Escalators", "Freight and service lifts", "Closed metal doors, ATMs and steel panels"]
    },
    {
      name: "Tactile paving",
      labels: ["tactile"],
      look: [
        "Raised blocks on the floor: bars (guide blocks) or dots (warning blocks).",
        "A colour that stands out from the floor around it.",
        "It guides along a walkway, or warns before stairs, ramps, crossings or edges."
      ],
      extras: ["An unbroken line that reaches the entrance or crossing."],
      standard: [
        "Warning blocks (dots) before stairs, ramps, curbs, crossings and platform edges.",
        "Guide blocks (bars) along the walking route.",
        "A contrasting colour, usually yellow, so people with low vision can see it."
      ],
      notThis: ["Flat yellow paint lines", "Striped or patterned floor tiles", "Yellow parking curbs"]
    },
    {
      name: "Accessible parking",
      labels: [],
      look: [
        "A parking slot marked with the PWD sign, painted on the slot or on a post.",
        "Wider than a regular slot, or with a striped space beside it.",
        "Close to an entrance."
      ],
      extras: ["A level, step-free path from the slot to the entrance."],
      standard: [
        "Slot at least 3.70 m wide.",
        "Placed as close as possible to an accessible entrance.",
        "The PWD sign painted on the slot or posted in front of it.",
        "At least one accessible slot for every 50 parking slots."
      ],
      notThis: ["Regular slots", "Loading and motorcycle bays", "Slots with no PWD sign"]
    },
    {
      name: "Wheelchair seating",
      labels: [],
      look: [
        "A clear space in a seating area where a wheelchair can park, with no fixed seat.",
        "A level floor reached without steps.",
        "Marked or reserved for wheelchair users."
      ],
      extras: ["A companion seat beside the space."],
      standard: [
        "A level space for wheelchairs in places with fixed seats, such as cinemas, halls and stadiums.",
        "Reached by an accessible route with no steps.",
        "Placed beside regular seats so companions can sit together."
      ],
      notThis: ["Movable chairs with no marked space", "Spaces reached only by steps", "Aisles that must stay clear"]
    }
  ];

  // Reports describe a problem at a place, so they get their own checks.
  const REPORT_CHECKS = [
    "The description says clearly what the problem is and where it is in the place.",
    "The photo, or a check with the place, confirms what the report says."
  ];
  const REPORT_TYPE_CHECKS = {
    "Broken Ramp": "The ramp is damaged, blocked or unsafe to use.",
    "Broken Elevator": "The elevator is out of order (a sign, tape, or shown not running).",
    "Blocked Entrance": "The accessible entrance is closed, locked or blocked.",
    Construction: "Construction blocks or narrows an accessible path.",
    Others: "If the report adds features, each one meets that feature's criteria on the Review Criteria page."
  };

  // Standard reasons, so contributors get the same answer for the same problem.
  const REJECT_REASONS = [
    { value: "Not this feature", hint: "A look-alike, such as stairs for a ramp", for: ["feature"] },
    { value: "Below the minimum standard", hint: "For example, too steep, too narrow, or steps at the entrance", for: ["feature"] },
    { value: "Not usable", hint: "Blocked, locked or out of order", for: ["feature"] },
    { value: "Photo too unclear to tell", hint: "Too dark, blurry, far away or cropped", for: ["feature", "report"] },
    { value: "Not at this place", for: ["feature", "report"] },
    { value: "Not a real photo of the place", hint: "Screenshot, stock image or drawing", for: ["feature", "report"] },
    { value: "Shows personal details", hint: "Faces, plate numbers or other private information", for: ["guide"] },
    { value: "Already listed or a duplicate", for: ["feature", "report"] },
    { value: "Problem not confirmed", hint: "Nothing in the photo or description shows it", for: ["report"] },
    { value: "Already fixed", for: ["report"] },
    { value: "Other", hint: "Explain in the note", for: ["feature", "report"] }
  ];

  const normalize = (value) => String(value || "").trim().toLowerCase().replace(/[\s-]+/g, "_");

  // The criteria for a feature name or AI label, or null if there are none.
  function find(nameOrLabel) {
    const key = normalize(nameOrLabel);
    if (!key) return null;
    return FEATURES.find((feature) => normalize(feature.name) === key || feature.labels.includes(key)) || null;
  }

  const pageLink = (text = "Review criteria") => el("a", {
    className: "nv-link",
    href: PAGE,
    target: "_blank",
    rel: "noopener"
  }, text, icon("open_in_new"));

  // Required checkboxes. Returns the node and whether all are ticked.
  function checklist(groups, onChange) {
    const boxes = [];
    const checkField = (text) => {
      const field = K.field({ label: text, name: `check${boxes.length}`, type: "checkbox" });
      const box = field.querySelector("input");
      boxes.push(box);
      box.addEventListener("change", () => onChange?.());
      return field;
    };
    const node = el("div", { className: "nv-criteria" }, groups.map(({ title, items }) => el("fieldset", { className: "nv-criteria-group" },
      el("legend", { text: title }),
      items.map(checkField))));
    return {
      node,
      count: () => boxes.length,
      allChecked: () => boxes.every((box) => box.checked)
    };
  }

  function referenceBlock(feature) {
    if (!feature) return null;
    return el("div", { className: "nv-criteria-ref" },
      feature.extras?.length ? el("div", {},
        el("h3", { className: "nv-subhead", text: "Good to see (not required)" }),
        el("ul", {}, feature.extras.map((text) => el("li", { text })))) : null,
      el("div", {},
        el("h3", { className: "nv-subhead", text: "BP 344 minimums (for reference)" }),
        el("ul", {}, feature.standard.map((text) => el("li", { text })))),
      el("div", {},
        el("h3", { className: "nv-subhead", text: "Don't approve look-alikes" }),
        el("ul", {}, feature.notThis.map((text) => el("li", { text })))));
  }

  // The groups of required checks for approving a feature.
  function featureGroups(featureName, { guide = false } = {}) {
    const feature = find(featureName);
    const groups = [{ title: "The photo", items: guide ? [...PHOTO_CHECKS, ...GUIDE_CHECKS] : PHOTO_CHECKS }];
    groups.push(feature
      ? { title: `The ${feature.name.toLowerCase()}`, items: feature.look }
      : { title: "The feature", items: [`The photo clearly shows: ${featureName || "the feature"}.`] });
    return { feature, groups };
  }

  // Approve dialog: every required check must be ticked first.
  // onApprove(note) returns false to keep the dialog open.
  function approveDialog({ title, description, featureName, guide = false, trigger, submitLabel = "Approve", onApprove }) {
    const { feature, groups } = featureGroups(featureName, { guide });
    let submit;
    const list = checklist(groups, () => { if (submit) submit.disabled = !list.allChecked(); });
    const { form } = K.openDialog({
      title,
      description,
      wide: true,
      returnFocus: trigger,
      submitLabel,
      submitIcon: "check",
      content: [
        el("p", { className: "nv-hint", style: "margin:0 0 4px" },
          "Tick each check you can confirm. Approve unlocks when all are ticked. ", pageLink("See all review criteria")),
        list.node,
        referenceBlock(feature)
      ],
      onSubmit: async (dialogForm, { showError }) => {
        if (!list.allChecked()) {
          showError("Tick every check before approving, or reject with a reason instead.");
          return false;
        }
        return onApprove(`All ${list.count()} review criteria met (NavAble review criteria, ${VERSION}).`, { showError });
      }
    });
    submit = form.querySelector('button[type="submit"]');
    submit.disabled = true;
  }

  function reasonOptions(kind) {
    const kinds = kind === "guide" ? ["feature", "guide"] : [kind];
    return REJECT_REASONS.filter((reason) => reason.for.some((item) => kinds.includes(item)));
  }

  // Reason picker and note, for a reject dialog or the report form.
  function reasonFields(kind, { noteLabel = "Note", noteHint, maxLength = 200 } = {}) {
    const options = reasonOptions(kind);
    return el("div", { className: "nv-form-grid" },
      el("div", { className: "is-full" }, K.field({
        label: "Reason",
        name: "reason",
        type: "select",
        required: true,
        options: [["", "Choose a reason"], ...options.map((reason) => [reason.value, reason.hint ? `${reason.value} (${reason.hint.toLowerCase()})` : reason.value])]
      })),
      el("div", { className: "is-full" }, K.field({
        label: noteLabel,
        name: "reasonNote",
        type: "textarea",
        rows: 3,
        maxLength,
        hint: noteHint || "Optional, unless the reason is Other. Say what to fix, if anything."
      })));
  }

  // "Reason. Note" from the reason fields, or an error message.
  function readReason(form, maxTotal) {
    const reason = form.elements.reason?.value || "";
    const note = K.formText(form, "reasonNote");
    if (!reason) return { error: "Choose a reason." };
    if (reason === "Other" && !note) return { error: "Explain the reason in the note." };
    const text = note ? `${reason}. ${note}` : `${reason}.`;
    if (maxTotal && text.length > maxTotal) return { error: `Shorten the note: the reason and note must fit in ${maxTotal} characters.` };
    return { text };
  }

  // Reject dialog with a standard reason. onReject(text) returns false to keep it open.
  function rejectDialog({ title, description, kind = "feature", featureName, trigger, submitLabel = "Reject", noteHint, maxTotal, onReject }) {
    const feature = find(featureName);
    K.openDialog({
      title,
      description,
      returnFocus: trigger,
      submitLabel,
      submitIcon: "close",
      danger: true,
      content: [
        reasonFields(kind, { noteHint, maxLength: maxTotal ? maxTotal - 40 : 200 }),
        feature ? el("div", { className: "nv-criteria-ref" },
          el("h3", { className: "nv-subhead", text: `Common look-alikes (${feature.name})` }),
          el("ul", {}, feature.notThis.map((text) => el("li", { text })))) : null,
        el("p", { className: "nv-hint", style: "margin:12px 0 0" }, pageLink("See all review criteria"))
      ],
      onSubmit: async (dialogForm, { showError }) => {
        const { text, error } = readReason(dialogForm, maxTotal);
        if (error) {
          showError(error);
          return false;
        }
        return onReject(text, { showError });
      }
    });
  }

  // The checks for setting a report to Verified or Resolved.
  function reportGroups(reportType) {
    const items = [...REPORT_CHECKS];
    if (REPORT_TYPE_CHECKS[reportType]) items.push(REPORT_TYPE_CHECKS[reportType]);
    return [{ title: "Before verifying this report", items }];
  }

  window.NavAbleCriteria = Object.freeze({
    VERSION, SOURCE, PAGE, PHOTO_CHECKS, GUIDE_CHECKS, FEATURES, REPORT_CHECKS, REPORT_TYPE_CHECKS, REJECT_REASONS,
    find, pageLink, checklist, featureGroups, approveDialog, rejectDialog, reasonFields, readReason, reportGroups, reasonOptions
  });
})();
