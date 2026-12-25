const semesters = [
  {
    label: "الفصل\nالأول",
    courses: [
      { id: "calc1", name: "حسبان 1", prereqs: [] },
      { id: "geo1", name: "هندسة تحليلية", prereqs: [] },
      { id: "found1", name: "أسس رياضيات 1", prereqs: [] },
      { id: "ar1", name: "لغة عربية 1", prereqs: [] },
      { id: "en1", name: "لغة إنجليزية 1", prereqs: [] },
      { id: "cs1", name: "مقدمة حاسوب", prereqs: [] }
    ]
  },
  {
    label: "الفصل\nالثاني",
    courses: [
      { id: "calc2", name: "حسبان 2", prereqs: ["calc1"] },
      { id: "geo2", name: "هندسة فضائية", prereqs: ["geo1"] },
      { id: "found2", name: "أسس رياضيات 2", prereqs: ["found1"] },
      { id: "ar2", name: "لغة عربية 2", prereqs: ["ar1"] },
      { id: "en2", name: "مصطلحات إنجليزية 1", prereqs: ["en1"] },
      { id: "stat1", name: "مقدمة إحصاء", prereqs: [] }
    ]
  },
  {
    label: "الفصل\nالثالث",
    courses: [
      { id: "calc3", name: "حسبان 3", prereqs: ["calc2"] },
      { id: "statics", name: "إستاتيكا", prereqs: ["geo2", "calc2"] },
      { id: "lin1", name: "جبر خطي 1", prereqs: ["found2"] },
      { id: "real1", name: "تحليل حقيقي 1", prereqs: ["found2"] },
      { id: "stat2", name: "إحصاء رياضي", prereqs: ["stat1"] },
      { id: "prog", name: "برمجة حاسوب", prereqs: ["cs1"] }
    ]
  },
  {
    label: "الفصل\nالرابع",
    courses: [
      { id: "ode1", name: "معادلات عادية 1", prereqs: ["calc3"] },
      { id: "dynamics", name: "ديناميكا", prereqs: ["statics"] },
      { id: "lin2", name: "جبر خطي 2", prereqs: ["lin1"] },
      { id: "real2", name: "تحليل حقيقي 2", prereqs: ["real1", "calc3"] },
      { id: "vec", name: "تحليل متجهي", prereqs: ["calc3"] }
    ]
  },
  {
    label: "الفصل\nالخامس",
    courses: [
      { id: "ode2", name: "معادلات عادية 2", prereqs: ["ode1"] },
      { id: "anamech", name: "ميكانيكا تحليلية", prereqs: ["dynamics"] },
      { id: "comp1", name: "تحليل عقدي 1", prereqs: ["real2"] },
      { id: "alg1", name: "جبر مجرد 1", prereqs: ["lin2"] },
      { id: "num1", name: "تحليل عددي 1", prereqs: ["prog"] }
    ]
  },
  {
    label: "الفصل\nالسادس",
    courses: [
      { id: "pde1", name: "معادلات جزئية 1", prereqs: ["ode2"] },
      { id: "mm1", name: "طرق رياضية 1", prereqs: ["calc3"] },
      { id: "comp2", name: "تحليل عقدي 2", prereqs: ["comp1"] },
      { id: "alg2", name: "جبر مجرد 2", prereqs: ["alg1"] },
      { id: "num2", name: "تحليل عددي 2", prereqs: ["num1"] }
    ]
  },
  {
    label: "الفصل\nالسابع",
    courses: [
      { id: "inteq", name: "معادلات تكاملية", prereqs: ["pde1"] },
      { id: "mm2", name: "طرق رياضية 2", prereqs: ["mm1"] },
      { id: "topo1", name: "توبولوجي 1", prereqs: ["comp2"] },
      { id: "elec1", name: "إختياري 1", prereqs: [] },
      { id: "numapp", name: "تطبيقات عددية", prereqs: ["num1"] }
    ]
  },
  {
    label: "الفصل\nالثامن",
    courses: [
      { id: "pde2", name: "معادلات جزئية 2", prereqs: ["pde1"] },
      { id: "fluid", name: "ميكانيكا الموائع", prereqs: ["anamech"] },
      { id: "topo2", name: "توبولوجي 2", prereqs: ["topo1"] },
      { id: "elec2", name: "إختياري 2", prereqs: ["elec1"] },
      { id: "grad", name: "🎓 مشروع تخرج", prereqs: [] }
    ]
  }
];

const links = [
  { from: "cs1", to: "prog", color: "#1e293b" },
  { from: "prog", to: "num1", color: "#1e293b" },
  { from: "num1", to: "numapp", color: "#1e293b" },
  { from: "num1", to: "num2", color: "#1e293b" },

  { from: "ar1", to: "ar2", color: "#16a34a" },
  { from: "stat1", to: "stat2", color: "#0284c7" },
  { from: "en1", to: "en2", color: "#64748b" },

  { from: "geo1", to: "geo2", color: "#2563eb" },
  { from: "geo2", to: "statics", color: "#2563eb" },
  { from: "calc2", to: "statics", color: "#dc2626" }, // السهم المضاف من حسبان 2 إلى إستاتيكا
  { from: "statics", to: "dynamics", color: "#2563eb" },
  { from: "dynamics", to: "anamech", color: "#2563eb" },
  { from: "anamech", to: "fluid", color: "#2563eb" },

  { from: "calc1", to: "calc2", color: "#dc2626" },
  { from: "calc2", to: "calc3", color: "#dc2626" },
  { from: "calc3", to: "ode1", color: "#dc2626" },
  { from: "ode1", to: "ode2", color: "#dc2626" },
  { from: "ode2", to: "pde1", color: "#dc2626" },
  { from: "pde1", to: "inteq", color: "#dc2626" },
  { from: "pde1", to: "pde2", color: "#dc2626" },
  { from: "calc3", to: "vec", color: "#dc2626" },
  { from: "calc3", to: "real2", color: "#dc2626" },
  { from: "calc3", to: "mm1", color: "#dc2626" },
  { from: "mm1", to: "mm2", color: "#dc2626" },

  { from: "found1", to: "found2", color: "#0d9488" },
  { from: "found2", to: "lin1", color: "#0d9488" },
  { from: "lin1", to: "lin2", color: "#0d9488" },
  { from: "lin2", to: "alg1", color: "#0d9488" },
  { from: "alg1", to: "alg2", color: "#0d9488" },
  { from: "found2", to: "real1", color: "#0d9488" },
  { from: "real1", to: "real2", color: "#0d9488" },
  { from: "real2", to: "comp1", color: "#0d9488" },
  { from: "comp1", to: "comp2", color: "#0d9488" },
  { from: "comp2", to: "topo1", color: "#0d9488" },
  { from: "topo1", to: "topo2", color: "#0d9488" },

  { from: "elec1", to: "elec2", color: "#64748b" }
];

const courseMap = {};
const rowsContainer = document.getElementById("roadmapRows");
const svg = document.getElementById("links-svg");
const wrapper = document.getElementById("roadmapWrapper");
const infoTitle = document.getElementById("infoTitle");
const infoDetails = document.getElementById("infoDetails");
const closeBarBtn = document.getElementById("closeBarBtn");
const toggleLinesBtn = document.getElementById("toggleLinesBtn");
const resetBtn = document.getElementById("resetBtn");

let selectedId = null;
let linesVisible = true;

semesters.forEach((sem) => {
  const row = document.createElement("div");
  row.className = "semester-row";

  const badge = document.createElement("div");
  badge.className = "sem-badge";
  badge.innerText = sem.label;
  row.appendChild(badge);

  const group = document.createElement("div");
  group.className = "courses-group";

  sem.courses.forEach((c) => {
    courseMap[c.id] = c;
    const card = document.createElement("button");
    card.type = "button";
    card.className = "course-card";
    card.dataset.id = c.id;
    card.textContent = c.name;
    card.addEventListener("click", () => selectCourse(c.id));
    group.appendChild(card);
  });

  row.appendChild(group);
  rowsContainer.appendChild(row);
});

function drawLinks() {
  svg.innerHTML = "";
  const wrapRect = wrapper.getBoundingClientRect();
  svg.setAttribute("viewBox", `0 0 ${wrapRect.width} ${wrapRect.height}`);

  links.forEach((link, idx) => {
    const fromEl = document.querySelector(`.course-card[data-id="${link.from}"]`);
    const toEl = document.querySelector(`.course-card[data-id="${link.to}"]`);
    if (!fromEl || !toEl) return;

    const r1 = fromEl.getBoundingClientRect();
    const r2 = toEl.getBoundingClientRect();

    const x1 = r1.left - wrapRect.left + r1.width / 2;
    const y1 = r1.bottom - wrapRect.top;
    const x2 = r2.left - wrapRect.left + r2.width / 2;
    const y2 = r2.top - wrapRect.top;

    const midOffset = ((idx % 3) - 1) * 3;
    const midY = (y1 + y2) / 2 + midOffset;

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    const d = `M ${x1} ${y1} L ${x1} ${midY} L ${x2} ${midY} L ${x2} ${y2}`;
    path.setAttribute("d", d);
    path.setAttribute("stroke", link.color);
    path.classList.add("link-path");
    path.dataset.from = link.from;
    path.dataset.to = link.to;

    if (!linesVisible && !selectedId) {
      path.classList.add("hidden-lines");
    }

    svg.appendChild(path);
  });

  if (selectedId) applyHighlight(selectedId);
}

function selectCourse(id) {
  if (selectedId === id) {
    clearSelection();
    return;
  }
  selectedId = id;
  applyHighlight(id);
}

function applyHighlight(id) {
  const course = courseMap[id];
  const prereqIds = course.prereqs || [];
  const nextIds = links.filter((l) => l.from === id).map((l) => l.to);

  document.querySelectorAll(".course-card").forEach((card) => {
    const cid = card.dataset.id;
    card.classList.remove("selected", "is-prereq", "is-next", "dimmed");

    if (cid === id) {
      card.classList.add("selected");
    } else if (prereqIds.includes(cid)) {
      card.classList.add("is-prereq");
    } else if (nextIds.includes(cid)) {
      card.classList.add("is-next");
    } else {
      card.classList.add("dimmed");
    }
  });

  document.querySelectorAll(".link-path").forEach((path) => {
    path.classList.remove("active-prereq", "active-next", "dimmed", "hidden-lines");
    if (path.dataset.to === id) {
      path.classList.add("active-prereq");
    } else if (path.dataset.from === id) {
      path.classList.add("active-next");
    } else {
      path.classList.add("dimmed");
    }
  });

  const prereqNames = prereqIds.length
    ? prereqIds.map((p) => courseMap[p].name).join("، ")
    : "لا توجد متطلبات سابقة";
  const nextNames = nextIds.length
    ? nextIds.map((n) => courseMap[n].name).join("، ")
    : "لا توجد مواد معتمدة عليها مباشرة";

  infoTitle.textContent = course.name;
  infoDetails.innerHTML = `<strong>المتطلبات السابقة:</strong> ${prereqNames}<br><strong>تفتح مواد:</strong> ${nextNames}`;
  closeBarBtn.style.display = "inline-block";
}

function clearSelection() {
  selectedId = null;
  document.querySelectorAll(".course-card").forEach((card) => {
    card.classList.remove("selected", "is-prereq", "is-next", "dimmed");
  });
  document.querySelectorAll(".link-path").forEach((path) => {
    path.classList.remove("active-prereq", "active-next", "dimmed");
    if (!linesVisible) path.classList.add("hidden-lines");
  });
  infoTitle.textContent = "اضغطي على أي مادة لعرض مسارها";
  infoDetails.textContent = "سيتم تظليل المتطلبات السابقة باللون الأحمر، والمواد التي تفتحها باللون الأخضر.";
  closeBarBtn.style.display = "none";
}

toggleLinesBtn.addEventListener("click", () => {
  linesVisible = !linesVisible;
  toggleLinesBtn.textContent = linesVisible ? "إخفاء الخطوط" : "إظهار الخطوط";
  if (!selectedId) {
    document.querySelectorAll(".link-path").forEach((path) => {
      path.classList.toggle("hidden-lines", !linesVisible);
    });
  }
});

resetBtn.addEventListener("click", clearSelection);
closeBarBtn.addEventListener("click", clearSelection);

window.addEventListener("resize", drawLinks);
window.addEventListener("load", drawLinks);
setTimeout(drawLinks, 150);
