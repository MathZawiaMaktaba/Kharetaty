const semesters = [
  {
    num: 1,
    label: "1 - الفصل الأول",
    courses: [
      { id: "CALC1", name: "حسبان 1", prereqs: [] },
      { id: "ANAGEOM", name: "هندسة تحليلية", prereqs: [] },
      { id: "FOUND1", name: "أسس رياضيات 1", prereqs: [] },
      { id: "AR1", name: "لغة عربية 1", prereqs: [] },
      { id: "EN1", name: "لغة إنجليزية 1", prereqs: [] },
      { id: "CS_INTRO", name: "مقدمة في علم الحاسوب", prereqs: [] }
    ]
  },
  {
    num: 2,
    label: "2 - الفصل الثاني",
    courses: [
      { id: "CALC2", name: "حسبان 2", prereqs: ["CALC1"] },
      { id: "SPAGEOM", name: "هندسة فضائية", prereqs: ["ANAGEOM"] },
      { id: "FOUND2", name: "أسس رياضيات 2", prereqs: ["FOUND1"] },
      { id: "AR2", name: "لغة عربية 2", prereqs: ["AR1"] },
      { id: "TERM_EN1", name: "مصطلحات إنجليزية 1", prereqs: ["EN1"] },
      { id: "STAT_INTRO", name: "مقدمة في علم الإحصاء", prereqs: ["CS_INTRO"] }
    ]
  },
  {
    num: 3,
    label: "3 - الفصل الثالث",
    courses: [
      { id: "CALC3", name: "حسبان 3", prereqs: ["CALC2"] },
      { id: "STATICS", name: "إستاتيكا", prereqs: ["CALC2"] },
      { id: "LIN1", name: "جبر خطي 1", prereqs: ["FOUND2"] },
      { id: "REAL1", name: "تحليل حقيقي 1", prereqs: ["FOUND2"] },
      { id: "MATH_STAT", name: "إحصاء رياضي", prereqs: ["STAT_INTRO"] },
      { id: "PROG", name: "برمجة حاسوب", prereqs: ["CS_INTRO"] }
    ]
  },
  {
    num: 4,
    label: "4 - الفصل الرابع",
    courses: [
      { id: "ODE1", name: "معادلات عادية 1", prereqs: ["CALC3"] },
      { id: "DYN", name: "ديناميكا", prereqs: ["STATICS"] },
      { id: "LIN2", name: "جبر خطي 2", prereqs: ["LIN1"] },
      { id: "REAL2", name: "تحليل حقيقي 2", prereqs: ["REAL1"] },
      { id: "VEC_CALC", name: "تحليل حقيقي متجهي", prereqs: ["CALC3"] }
    ]
  },
  {
    num: 5,
    label: "5 - الفصل الخامس",
    courses: [
      { id: "ODE2", name: "معادلات عادية 2", prereqs: ["ODE1"] },
      { id: "ANAMECH", name: "ميكانيكا تحليلية", prereqs: ["DYN"] },
      { id: "COMP1", name: "تحليل عقدي 1", prereqs: ["REAL2"] },
      { id: "ABS1", name: "جبر مجرد 1", prereqs: ["LIN2"] },
      { id: "NUM1", name: "تحليل عددي 1", prereqs: ["PROG"] }
    ]
  },
  {
    num: 6,
    label: "6 - الفصل السادس",
    courses: [
      { id: "PDE1", name: "معادلات جزئية 1", prereqs: ["ODE2"] },
      { id: "METH1", name: "طرق رياضية 1", prereqs: ["ODE2"] },
      { id: "COMP2", name: "تحليل عقدي 2", prereqs: ["COMP1"] },
      { id: "ABS2", name: "جبر مجرد 2", prereqs: ["ABS1"] },
      { id: "NUM2", name: "تحليل عددي 2", prereqs: ["NUM1"] }
    ]
  },
  {
    num: 7,
    label: "7 - الفصل السابع",
    courses: [
      { id: "INTEG", name: "معادلات تكاملية", prereqs: ["PDE1"] },
      { id: "METH2", name: "طرق رياضية 2", prereqs: ["METH1"] },
      { id: "TOPO1", name: "توبولوجي 1", prereqs: ["COMP2"] },
      { id: "ELEC1", name: "إختياري 1", prereqs: ["ABS2"] },
      { id: "NUM_APP", name: "تطبيقات عددية", prereqs: ["NUM2"] }
    ]
  },
  {
    num: 8,
    label: "8 - الفصل الثامن",
    courses: [
      { id: "PDE2", name: "معادلات جزئية 2", prereqs: ["INTEG"] },
      { id: "FLUID", name: "ميكانيكا الموائع", prereqs: ["METH2"] },
      { id: "TOPO2", name: "توبولوجي 2", prereqs: ["TOPO1"] },
      { id: "ELEC2", name: "إختياري 2", prereqs: ["ELEC1"] },
      { id: "GRAD", name: "مشروع تخرج", prereqs: ["NUM_APP"] }
    ]
  }
];

const board = document.getElementById("mapBoard");
const svg = document.getElementById("linksSvg");
const infoBar = document.getElementById("infoBar");
const resetBtn = document.getElementById("resetBtn");

const courseMap = new Map();
semesters.forEach(s => s.courses.forEach(c => courseMap.set(c.id, c)));

let selectedCourseId = null;

function renderBoard() {
  if (!board || !svg) return;

  board.querySelectorAll(".semester-row").forEach(row => row.remove());

  semesters.forEach(sem => {
    const row = document.createElement("div");
    row.className = "semester-row";

    const badge = document.createElement("div");
    badge.className = "semester-badge";
    badge.textContent = sem.label;
    row.appendChild(badge);

    sem.courses.forEach(course => {
      const card = document.createElement("div");
      card.className = "course-card";
      card.id = `card-${course.id}`;
      card.dataset.id = course.id;
      card.textContent = course.name;
      card.addEventListener("click", () => selectCourse(course.id));
      row.appendChild(card);
    });

    const missing = Math.max(0, 6 - sem.courses.length);
    for (let i = 0; i < missing; i++) {
      const spacer = document.createElement("div");
      row.appendChild(spacer);
    }

    board.appendChild(row);
  });

  requestAnimationFrame(drawLinks);
}

function drawLinks() {
  if (!board || !svg) return;

  svg.querySelectorAll(".link-path").forEach(p => p.remove());

  const boardRect = board.getBoundingClientRect();
  svg.setAttribute("width", board.scrollWidth);
  svg.setAttribute("height", board.scrollHeight);

  const prereqs = selectedCourseId ? getAllPrereqs(selectedCourseId) : null;
  const active = selectedCourseId ? new Set([selectedCourseId, ...prereqs]) : null;

  courseMap.forEach(course => {
    const target = document.getElementById(`card-${course.id}`);
    if (!target) return;
    const tRect = target.getBoundingClientRect();

    course.prereqs.forEach(preId => {
      const source = document.getElementById(`card-${preId}`);
      if (!source) return;
      const sRect = source.getBoundingClientRect();

      const x1 = sRect.left - boardRect.left + sRect.width / 2;
      const y1 = sRect.bottom - boardRect.top;

      const x2 = tRect.left - boardRect.left + tRect.width / 2;
      const y2 = tRect.top - boardRect.top;

      const dy = Math.max(20, (y2 - y1) * 0.5);
      const d = `M ${x1} ${y1} C ${x1} ${y1 + dy}, ${x2} ${y2 - dy}, ${x2} ${y2}`;

      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", d);
      path.setAttribute("class", "link-path");
      path.dataset.from = preId;
      path.dataset.to = course.id;

      if (active) {
        const isActive = active.has(preId) && active.has(course.id);
        path.classList.toggle("active", isActive);
        path.classList.toggle("dimmed", !isActive);
        path.setAttribute("marker-end", isActive ? "url(#arrow-active)" : "url(#arrow-default)");
      } else {
        path.setAttribute("marker-end", "url(#arrow-default)");
      }

      svg.appendChild(path);
    });
  });
}

function getAllPrereqs(id, visited = new Set()) {
  const course = courseMap.get(id);
  if (!course) return visited;
  for (const preId of course.prereqs) {
    if (!visited.has(preId)) {
      visited.add(preId);
      getAllPrereqs(preId, visited);
    }
  }
  return visited;
}

function selectCourse(id) {
  if (selectedCourseId === id) {
    resetView();
    return;
  }

  const course = courseMap.get(id);
  if (!course) return;

  selectedCourseId = id;
  const allPrereqs = getAllPrereqs(id);
  const active = new Set([id, ...allPrereqs]);
  const directPrereqs = course.prereqs
    .map(pid => courseMap.get(pid)?.name)
    .filter(Boolean);

  document.querySelectorAll(".course-card").forEach(card => {
    const cid = card.dataset.id;
    card.classList.remove("selected", "prereq", "dimmed");
    if (cid === id) card.classList.add("selected");
    else if (allPrereqs.has(cid)) card.classList.add("prereq");
    else card.classList.add("dimmed");
  });

  svg.querySelectorAll(".link-path").forEach(path => {
    const isActive = active.has(path.dataset.from) && active.has(path.dataset.to);
    path.classList.toggle("active", isActive);
    path.classList.toggle("dimmed", !isActive);
    path.setAttribute("marker-end", isActive ? "url(#arrow-active)" : "url(#arrow-default)");
  });

  if (!infoBar) return;

  if (allPrereqs.size === 0) {
    infoBar.innerHTML = `المادة: <span class="cur">${course.name}</span> — لا توجد متطلبات سابقة.`;
  } else {
    const directText = directPrereqs.join("، ");
    const chainText = [...allPrereqs]
      .map(pid => courseMap.get(pid)?.name)
      .filter(Boolean)
      .join(" ← ");
    infoBar.innerHTML =
      `المادة: <span class="cur">${course.name}</span> | ` +
      `المباشر: <span class="pre">${directText}</span> | ` +
      `السلسلة الكاملة (${allPrereqs.size}): <span class="pre">${chainText}</span>`;
  }
}

function resetView() {
  selectedCourseId = null;
  document.querySelectorAll(".course-card").forEach(c => c.classList.remove("selected", "prereq", "dimmed"));
  svg.querySelectorAll(".link-path").forEach(p => {
    p.classList.remove("active", "dimmed");
    p.setAttribute("marker-end", "url(#arrow-default)");
  });
  if (infoBar) {
    infoBar.textContent = "اضغط على أي مادة لإضاءة جميع المواد التي يجب دراستها قبلها.";
  }
}

if (resetBtn) {
  resetBtn.addEventListener("click", resetView);
}
window.addEventListener("resize", () => requestAnimationFrame(drawLinks));

if (typeof ResizeObserver !== "undefined" && board) {
  const observer = new ResizeObserver(() => requestAnimationFrame(drawLinks));
  observer.observe(board);
}

renderBoard();
