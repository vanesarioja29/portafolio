document.documentElement.classList.remove("no-js");
/* ============================================================
   CONFIGURACIÓN PERSONAL
   Completa estos datos y guarda. Si dejas un enlace vacío (""),
   el botón correspondiente se oculta solo: nunca habrá enlaces rotos.
   ============================================================ */
const CONFIG = {
  links: {
    "github-profile":   "https://github.com/vanesarioja29",
    "github-residuos":  "https://github.com/vanesarioja29/proyecto_grupo2",
    "github-reto-docker": "https://github.com/vanesarioja29/reto-docker",
    "github-mockmate":  "https://github.com/vanesarioja29/mockmate",
    "github-skills":    "https://github.com/vanesarioja29/skills-introduction-to-github",
    "github-pinsearch": "https://github.com/VictorRiveraT/T-picos-de-Machine", // repo del equipo (verifica que abra sin iniciar sesión)
    "github-plm":       "https://github.com/VictorRiveraT/Hiraoka-Services-Portal-PLM",
    "github-paralelo":  "https://github.com/die-go12/parallel-image-processing",
    "github-safefry":   "https://github.com/VictorRiveraT/Proyectos-de-Ingenier-a-1",
    "github-glaciagua": "https://github.com/VictorRiveraT/GlaciAgua",
    "github-bi":        ""   // repo o carpeta de los dashboards (si existe)
  },
  // Testimonios opcionales. Déjalo vacío [] para ocultar la sección.
  // Ejemplo: { texto: "Vanesa lideró al equipo con orden y claridad.", autor: "Nombre, cargo o relación" }
  testimonios: []
};

/* ---------- Enlaces configurables ---------- */
document.querySelectorAll("[data-link]").forEach((el) => {
  const url = CONFIG.links[el.dataset.link];
  if (url) {
    el.href = url;
    el.target = "_blank";
    el.rel = "noopener";
    el.hidden = false;
  }
});

/* ---------- Testimonios ---------- */
if (CONFIG.testimonios.length) {
  const box = document.getElementById("testimonios");
  const list = document.getElementById("testimonios-lista");
  CONFIG.testimonios.forEach(({ texto, autor }) => {
    const q = document.createElement("blockquote");
    q.textContent = "“" + texto + "”";
    const c = document.createElement("cite");
    c.textContent = autor;
    q.appendChild(c);
    list.appendChild(q);
  });
  box.hidden = false;
}

/* ---------- Menú móvil ---------- */
const toggle = document.querySelector(".nav__toggle");
const menu = document.getElementById("menu");
toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
});
menu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

/* ---------- Aparición suave al hacer scroll ---------- */
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12 }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("in"));
}

/* ---------- Sección activa en el menú ---------- */
const links = [...menu.querySelectorAll("a")];
const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
if ("IntersectionObserver" in window) {
  const so = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
        }
      }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => so.observe(s));
}

/* ---------- Filtro de proyectos por área ---------- */
const filterBtns = [...document.querySelectorAll(".filter")];
const cards = [...document.querySelectorAll("#lista-proyectos .project")];
const emptyMsg = document.getElementById("sin-proyectos");

function applyFilter(area) {
  let visibles = 0;
  cards.forEach((card) => {
    const show = area === "all" || card.dataset.areas.split(" ").includes(area);
    card.hidden = !show;
    if (show) {
      visibles++;
      card.classList.add("in");
    }
  });
  filterBtns.forEach((b) => {
    const on = b.dataset.filter === area;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-pressed", String(on));
  });
  emptyMsg.hidden = visibles > 0;
}
filterBtns.forEach((b) => b.addEventListener("click", () => applyFilter(b.dataset.filter)));

// Enlaces del bloque "Mi enfoque profesional" que abren la sección filtrada
document.querySelectorAll("[data-filter-link]").forEach((a) =>
  a.addEventListener("click", () => applyFilter(a.dataset.filterLink))
);
