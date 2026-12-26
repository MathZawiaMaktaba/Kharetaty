const SEMESTERS = [
  { name: "الفصل الأول", courses: ["حسبان 1", "هندسة تحليلية", "أسس رياضيات 1", "لغة عربية 1", "لغة إنجليزية 1", "مقدمة في علم الحاسوب"] },
  { name: "الفصل الثاني", courses: ["حسبان 2", "هندسة فضائية", "أسس رياضيات 2", "لغة عربية 2", "مصطلحات إنجليزية 1", "مقدمة في علم الإحصاء"] },
  { name: "الفصل الثالث", courses: ["حسبان 3", "إستاتيكا", "جبر خطي 1", "تحليل حقيقي 1", "إحصاء رياضي", "برمجة حاسوب"] },
  { name: "الفصل الرابع", courses: ["معادلات عادية 1", "ديناميكا", "جبر خطي 2", "تحليل حقيقي 2", "تحليل متجهي"] },
  { name: "الفصل الخامس", courses: ["معادلات عادية 2", "ميكانيكا تحليلية", "تحليل عقدي 1", "جبر مجرد 1", "تحليل عددي 1"] },
  { name: "الفصل السادس", courses: ["معادلات جزئية 1", "طرق رياضية 1", "تحليل عقدي 2", "جبر مجرد 2", "تحليل عددي 2"] },
  { name: "الفصل السابع", courses: ["معادلات تكاملية", "طرق رياضية 2", "توبولوجي 1", "إختياري 1", "تطبيقات عددية"] },
  { name: "الفصل الثامن", courses: ["معادلات جزئية 2", "ميكانيكا الموائع", "توبولوجي 2", "إختياري 2", "مشروع تخرج"] }
];

const PREREQS = {
  // الفصل الأول
  "حسبان 1": [],
  "هندسة تحليلية": [],
  "أسس رياضيات 1": [],
  "لغة عربية 1": [],
  "لغة إنجليزية 1": [],
  "مقدمة في علم الحاسوب": [],

  // الفصل الثاني
  "حسبان 2": ["حسبان 1"],
  "هندسة فضائية": ["هندسة تحليلية"],
  "أسس رياضيات 2": ["أسس رياضيات 1"],
  "لغة عربية 2": ["لغة عربية 1"],
  "مصطلحات إنجليزية 1": ["لغة إنجليزية 1"],
  "مقدمة في علم الإحصاء": ["مقدمة في علم الحاسوب"],

  // الفصل الثالث
  "حسبان 3": ["حسبان 2"],
  "إستاتيكا": ["حسبان 2", "هندسة فضائية"],
  "جبر خطي 1": ["أسس رياضيات 2"],
  "تحليل حقيقي 1": ["أسس رياضيات 2"],
  "إحصاء رياضي": ["مقدمة في علم الإحصاء"],
  "برمجة حاسوب": ["مقدمة في علم الحاسوب"],

  // الفصل الرابع
  "معادلات عادية 1": ["حسبان 3"],
  "ديناميكا": ["إستاتيكا"],
  "جبر خطي 2": ["جبر خطي 1"],
  "تحليل حقيقي 2": ["تحليل حقيقي 1"],
  "تحليل متجهي": ["حسبان 3"],

  // الفصل الخامس
  "معادلات عادية 2": ["معادلات عادية 1"],
  "ميكانيكا تحليلية": ["معادلات عادية 1"],
  "تحليل عقدي 1": ["حسبان 3"],
  "جبر مجرد 1": ["جبر خطي 1"],
  "تحليل عددي 1": ["جبر خطي 2", "برمجة حاسوب"],

  // الفصل السادس
  "معادلات جزئية 1": ["معادلات عادية 2"],
  "طرق رياضية 1": ["معادلات عادية 2", "تحليل عقدي 1"],
  "تحليل عقدي 2": [],
  "جبر مجرد 2": ["جبر مجرد 1"],
  "تحليل عددي 2": ["تحليل عددي 1"],

  // الفصل السابع
  "معادلات تكاملية": ["معادلات جزئية 1", "جبر خطي 2"],
  "طرق رياضية 2": ["طرق رياضية 1", "معادلات جزئية 1"],
  "توبولوجي 1": ["تحليل حقيقي 2"],
  "إختياري 1": [],
  "تطبيقات عددية": ["تحليل عددي 2", "برمجة حاسوب"],

  // الفصل الثامن
  "معادلات جزئية 2": ["معادلات جزئية 1"],
  "ميكانيكا الموائع": ["ميكانيكا تحليلية"],
  "توبولوجي 2": ["توبولوجي 1"],
  "إختياري 2": [],
  "مشروع تخرج": []
};

const container = document.getElementById("semestersContainer");
const board = document.getElementById("mapBoard");
const svg = document.getElementById("linksSvg");
const infoBar = document.getElementById("infoBar");
const resetBtn = document.getElementById("resetBtn");
let selectedCourse = null;

SEMESTERS.forEach((sem) => {
  const row = document.createElement("div");
  row.className = "semester-row";

  const badge = document.createElement("div");
  badge.className = "semester-badge";
  badge.textContent = sem.name;
  row.appendChild(badge);

  sem.courses.forEach((course) => {
    const card = document.createElement("div");
    card.className = "course-card";
    card.dataset.course = course;
    card.textContent = course;
    card.addEventListener("click", () => {
      selectedCourse = selectedCourse === course ? null : course;
      applyHighlight();
    });
    row.appendChild(card);
  });

  container.appendChild(row);
});

function getAllPrereqs(course, visited = new Set()) {
  for (const pre of (PREREQS[course] || [])) {
    if (!visited.has(pre)) {
      visited.add(pre);
      getAllPrereqs(pre, visited);
    }
  }
  return visited;
}

function renderLinks() {
  const boardRect = board.getBoundingClientRect();
  svg.setAttribute("viewBox", `0 0 ${boardRect.width} ${boardRect.height}`);
  svg.querySelectorAll("path.link-path").forEach((p) => p.remove());

  const cards = new Map();
  board.querySelectorAll(".course-card").forEach((c) => cards.set(c.dataset.course, c));

  Object.entries(PREREQS).forEach(([to, fromList]) => {
    const toEl = cards.get(to);
    if (!toEl) return;
    const toRect = toEl.getBoundingClientRect();
    const x2 = toRect.left - boardRect.left + toRect.width / 2;
    const y2 = toRect.top - boardRect.top;

    fromList.forEach((from) => {
      const fromEl = cards.get(from);
      if (!fromEl) return;
      const fromRect = fromEl.getBoundingClientRect();
      const x1 = fromRect.left - boardRect.left + fromRect.width / 2;
      const y1 = fromRect.bottom - boardRect.top;
      const midY = (y1 + y2) / 2;

      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`);
      path.classList.add("link-path");
      path.setAttribute("marker-end", "url(#arrow)");
      path.dataset.from = from;
      path.dataset.to = to;
      svg.appendChild(path);
    });
  });
}

function applyHighlight() {
  const cards = board.querySelectorAll(".course-card");
  const paths = svg.querySelectorAll("path.link-path");

  if (!selectedCourse) {
    cards.forEach((c) => c.classList.remove("selected", "prereq", "dimmed"));
    paths.forEach((p) => {
      p.classList.remove("active", "dimmed");
      p.setAttribute("marker-end", "url(#arrow)");
    });
    if (infoBar) infoBar.textContent = "اضغط على أي مادة لعرض سلسلة المتطلبات السابقة لها.";
    return;
  }

  const prereqSet = getAllPrereqs(selectedCourse);
  const activeNodes = new Set([selectedCourse, ...prereqSet]);

  cards.forEach((c) => {
    const name = c.dataset.course;
    c.classList.remove("selected", "prereq", "dimmed");
    if (name === selectedCourse) c.classList.add("selected");
    else if (prereqSet.has(name)) c.classList.add("prereq");
    else c.classList.add("dimmed");
  });

  paths.forEach((p) => {
    const active = activeNodes.has(p.dataset.from) && activeNodes.has(p.dataset.to);
    p.classList.toggle("active", active);
    p.classList.toggle("dimmed", !active);
    p.setAttribute("marker-end", active ? "url(#arrow-active)" : "url(#arrow)");
  });

  const listText = prereqSet.size ? [...prereqSet].join("، ") : "لا توجد متطلبات سابقة";
  if (infoBar) {
    infoBar.innerHTML = `المادة: <span class="cur">${selectedCourse}</span> | المتطلبات السابقة: <span class="pre">${listText}</span>`;
  }
}

if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    selectedCourse = null;
    applyHighlight();
  });
}

window.addEventListener("resize", () => {
  renderLinks();
  applyHighlight();
});

requestAnimationFrame(() => {
  renderLinks();
  applyHighlight();
});
