const editorials = [
  {
    title: "The Fragile Shield",
    subtitle: "Ozone depletion",
    author: "Ananya Nair",
    className: "Grade 10",
    pdf: "assets/pdfs/magazinefinaltest1.pdf",
    previewImage: "assets/previews/magazinefinaltest1.png",
    previewText: "The Earth's biosphere is shielded from the full intensity of solar ultraviolet (UV) radiation by a remarkably sparse layer of triatomic oxygen molecules situated high within the stratosphere. This structure, commonly known as the ozone layer, serves as a fundamental planetary filter. Without it, the high-energy wavelengths of solar radiation would systematically dismantle the molecular bonds of nucleic acids and proteins, rendering terrestrial life untenable."
  },
  {
    title: "The Quantum Threat to Modern Cryptography",
    subtitle: "Shor's algorithm and post-quantum security",
    author: "Arjun Menon",
    className: "Grade 10",
    pdf: "assets/pdfs/magazinefinaltest2.pdf",
    previewImage: "assets/previews/magazinefinaltest2.png",
    previewText: "The modern global economy relies on a foundational layer of mathematics to protect sensitive digital infrastructure. Every financial transaction, encrypted communication channel, corporate database, and military command system depends on cryptographic algorithms to guarantee confidentiality, integrity, and authenticity."
  },
  {
    title: "The Fabric of Spacetime",
    subtitle: "Newtonian mechanics to general relativity",
    author: "Ishaan Rao",
    className: "Grade 9",
    pdf: "assets/pdfs/magazinefinaltest3.pdf",
    previewImage: "assets/previews/magazinefinaltest3.png",
    previewText: "For nearly two centuries, the universe operated like a massive, predictable clockwork machine. This view was anchored by Sir Isaac Newton's formulation of universal gravitation, which perfectly explained the falling of an apple and the orbiting of planets with a single, elegant mathematical framework."
  },
  {
    title: "Cellular Renegades",
    subtitle: "Cancer biology and oncology",
    author: "Meera Krishnan",
    className: "Grade 10",
    pdf: "assets/pdfs/magazinefinaltest4.pdf",
    previewImage: "assets/previews/magazinefinaltest4.png",
    previewText: "Cancer is not a single disease, but a vast collection of more than two hundred distinct clinical conditions sharing a singular, lethal hallmark: the uncoupling of cellular proliferation from physiological regulatory control."
  },
  {
    title: "From Mysticism to Matrix",
    subtitle: "Atomic architecture and the periodic table",
    author: "Dev Varma",
    className: "Grade 9",
    pdf: "assets/pdfs/magazinefinaltest5.pdf",
    previewImage: "assets/previews/magazinefinaltest5.png",
    previewText: "The modern periodic table of elements is not merely a classification chart hanging on laboratory walls; it is a profound map of subatomic reality. It organizes the foundational building blocks of matter in a way that reveals the deepest laws of quantum mechanics, atomic structure, and chemical reactivity."
  },
  {
    title: "The Algorithmic Engine of Life",
    subtitle: "Darwinism and molecular evolution",
    author: "Riya Thomas",
    className: "Grade 10",
    pdf: "assets/pdfs/magazinefinaltest6.pdf",
    previewImage: "assets/previews/magazinefinaltest6.png",
    previewText: "For millennia, the staggering diversity of terrestrial life and the precise adaptation of organisms to their environments were viewed as static phenomena. Organisms were widely believed to be immutable, designed explicitly for their respective ecological niches."
  },
  {
    title: "The Unseen Force",
    subtitle: "Electrostatics, electrochemistry, and civilization",
    author: "Kabir Iyer",
    className: "Grade 10",
    pdf: "assets/pdfs/magazinefinaltest7.pdf",
    previewImage: "assets/previews/magazinefinaltest7.png",
    previewText: "Of all the fundamental forces governing the universe, none has reshaped human civilization as profoundly as electromagnetism. Today, electricity is so seamlessly integrated into daily life that it is treated like an invisible utility, available at the flip of a switch."
  },
  {
    title: "The Symbiotic Nexus",
    subtitle: "Complexity, thermodynamics, and life",
    author: "Nandini Pillai",
    className: "Grade 9",
    pdf: "assets/pdfs/magazinefinaltest8.pdf",
    previewImage: "assets/previews/magazinefinaltest8.png",
    previewText: "Life is the most complex physical phenomenon in the known universe. For centuries, science struggled to define what separates a living organism from an inanimate rock or a collection of dead chemicals. Early thinkers attributed the spark of life to a mystical, unmeasurable force."
  }
];

const imageContexts = [
  "A visual note on observation: science begins when the eye stops rushing and starts comparing shape, shade, and pattern.",
  "This plate holds the quiet side of curiosity, where form and color become a record of patient attention.",
  "A classroom gallery belongs in a science magazine because imagination is often the first draft of discovery.",
  "The composition studies balance, contrast, and structure, the same habits used when reading a diagram or specimen.",
  "The page is kept uninterrupted so the artwork can be seen as a full magazine spread, not as a skipped attachment.",
  "The gallery section slows the edition down after the editorials and gives the reader space to look.",
  "Science and art meet here through proportion, texture, and the discipline of noticing small changes.",
  "The final image closes the visual section with the same rule as the rest of the magazine: turn the page and see it properly."
];

const paintings = Array.from({ length: 8 }, (_, index) => {
  const number = index + 1;
  return {
    title: `Visual Plate ${number}`,
    pdf: `assets/pdfs/${number}.pdf`,
    previewImage: `assets/previews/${number}.png`,
    context: imageContexts[index]
  };
});

const pages = [
  { kind: "cover", section: "cover" },
  { kind: "masthead", section: "cover" },
  { kind: "acknowledgement", section: "cover" },
  { kind: "contents", section: "cover" },
  ...editorials.map((item, index) => ({ kind: "editorial", section: "editorials", item, number: index + 1 })),
  { kind: "imageIntro", section: "images" },
  ...paintings.map((item, index) => ({ kind: "painting", section: "images", item, number: index + 1 })),
  { kind: "closing", section: "images" }
];

const sectionTargets = {
  cover: 0,
  editorials: 4,
  images: 12
};

let spreadStart = 0;
let isAnimating = false;
const expandedArticles = new Set();

const book = document.getElementById("book");
const leftPage = document.getElementById("leftPage");
const rightPage = document.getElementById("rightPage");
const turningSheet = document.getElementById("turningSheet");
const pageLabel = document.getElementById("pageLabel");
const progressBar = document.getElementById("progressBar");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function pageTemplate(page) {
  if (!page) {
    return `<div class="cover"><span class="cover-kicker">Blank</span></div>`;
  }

  if (page.kind === "cover") {
    return `
      <div class="cover">
        <div class="cover-art"><span>K</span></div>
        <span class="cover-kicker">First digital edition</span>
        <h1>Krithathmika</h1>
        <div class="cover-rule"></div>
        <p>A classical Indian school science magazine, built as a digital book with editorials, visual plates, and page-by-page reading.</p>
      </div>
    `;
  }

  if (page.kind === "masthead") {
    return `
      <span class="section-kicker">Editorial board</span>
      <h2>Chief Editor and Board</h2>
      <div class="ornament-band"></div>
      <div class="credit-card">
        <strong>Chief Editor</strong>
        <p>Hridjay, Grade 10</p>
      </div>
      <ul class="board-list">
        <li><strong>Science Editorial Board</strong><br>Student-led research, structure, and article selection.</li>
        <li><strong>Design Board</strong><br>Digital layout, page flow, and visual presentation.</li>
        <li><strong>Teacher Mentors</strong><br>Guidance, review, and academic support.</li>
      </ul>
      <p>This edition is presented as the first digital issue of Krithathmika.</p>
    `;
  }

  if (page.kind === "acknowledgement") {
    return `
      <span class="section-kicker">Acknowledgement</span>
      <h2>With thanks</h2>
      <div class="ack-card">
        <p>We acknowledge the teachers and school leadership who supported the first digital edition of Krithathmika by providing guidance, time, and the platform to publish student work.</p>
      </div>
      <div class="ack-card">
        <p>Special acknowledgement to the editorial board for shaping the magazine into a readable scientific collection, and to the contributors whose curiosity gives this issue its life.</p>
      </div>
      <p><strong>Chief Editor:</strong> Hridjay, Grade 10</p>
    `;
  }

  if (page.kind === "contents") {
    return `
      <span class="section-kicker">Contents</span>
      <h2>Inside this edition</h2>
      <ul class="contents-list">
        ${editorials.map((item, index) => `<li><strong>${index + 1}. ${item.title}</strong><br>${item.author}, ${item.className}</li>`).join("")}
      </ul>
      <p>The image section follows the editorials. Use the Images button above to fast-flip there like turning through a real book.</p>
    `;
  }

  if (page.kind === "editorial") {
    const isExpanded = expandedArticles.has(page.number);
    if (isExpanded) {
      return `
        <div class="article-full">
          <span class="section-kicker">Editorial ${page.number}</span>
          <h2>${page.item.title}</h2>
          <div class="meta-line"><span>${page.item.author}</span><span>${page.item.className}</span></div>
          <button class="close-full" type="button" data-close="${page.number}">Close full article</button>
          <iframe class="pdf-reader" src="${page.item.pdf}" title="${page.item.title} full article"></iframe>
        </div>
      `;
    }

    return `
      <span class="section-kicker">Editorial ${page.number}</span>
      <div class="editorial-layout">
        <img class="preview-sheet" src="${page.item.previewImage}" alt="${page.item.title} PDF preview">
        <div>
          <h2>${page.item.title}</h2>
          <div class="meta-line"><span>${page.item.author}</span><span>${page.item.className}</span></div>
          <p><strong>${page.item.subtitle}</strong></p>
          <p>${page.item.previewText}</p>
          <button class="read-more" type="button" data-read="${page.number}">Read Full Article</button>
        </div>
      </div>
    `;
  }

  if (page.kind === "imageIntro") {
    return `
      <span class="section-kicker">Image section</span>
      <h2>Paintings and visual plates</h2>
      <div class="ornament-band"></div>
      <p>This section is meant to be seen page by page. No read-more button, no shortcut panel, no pop-up. Turn the pages and let each visual hold its own space.</p>
      <div class="context-card"><strong>Why it is here</strong>Scientific imagination needs diagrams, sketches, patience, and the habit of looking carefully. These pages keep that visual side of science inside the magazine.</div>
    `;
  }

  if (page.kind === "painting") {
    return `
      <div class="painting-page">
        <span class="section-kicker">Visual Plate ${page.number}</span>
        <h2>${page.item.title}</h2>
        <img class="painting-sheet" src="${page.item.previewImage}" alt="${page.item.title}">
        <div class="context-card"><strong>Context</strong>${page.item.context}</div>
      </div>
    `;
  }

  return `
    <div class="cover">
      <span class="cover-kicker">End of edition</span>
      <h2>Krithathmika</h2>
      <div class="cover-rule"></div>
      <p>Chief Editor: Hridjay, Grade 10. Use the top bar to flip back to the cover, editorials, or image section.</p>
    </div>
  `;
}

function isSinglePageMode() {
  return window.matchMedia("(max-width: 860px)").matches;
}

function normalizeSpread(index) {
  const clamped = Math.max(0, Math.min(index, pages.length - 1));
  if (isSinglePageMode()) {
    return clamped;
  }
  return clamped % 2 === 0 ? clamped : clamped - 1;
}

function renderSheet(target, index) {
  target.innerHTML = pageTemplate(pages[index]);
  target.dataset.pageIndex = String(index);
}

function renderSpread(start = spreadStart) {
  spreadStart = normalizeSpread(start);
  if (isSinglePageMode()) {
    leftPage.innerHTML = "";
    renderSheet(rightPage, spreadStart);
  } else {
    renderSheet(leftPage, spreadStart);
    renderSheet(rightPage, spreadStart + 1);
  }
  attachPageActions();
  updateChrome();
}

function visiblePageIndexes() {
  if (isSinglePageMode()) {
    return [spreadStart];
  }
  return [spreadStart, Math.min(spreadStart + 1, pages.length - 1)];
}

function updateChrome() {
  const [first, second] = visiblePageIndexes();
  pageLabel.textContent = isSinglePageMode() || first === second
    ? `Page ${first + 1} of ${pages.length}`
    : `Pages ${first + 1}-${second + 1} of ${pages.length}`;
  progressBar.style.width = `${((second + 1) / pages.length) * 100}%`;
  prevBtn.disabled = spreadStart === 0 || isAnimating;
  nextBtn.disabled = spreadStart >= pages.length - 1 || isAnimating;
  document.querySelectorAll(".nav-actions button").forEach((button) => {
    const target = button.dataset.target;
    const visibleSections = visiblePageIndexes().map((index) => pages[index]?.section);
    button.classList.toggle("active", visibleSections.includes(target));
  });
}

function attachPageActions() {
  [leftPage, rightPage].forEach((root) => {
    root.querySelectorAll("[data-read]").forEach((button) => {
      button.addEventListener("click", () => {
        expandedArticles.add(Number(button.dataset.read));
        renderSpread(spreadStart);
      });
    });

    root.querySelectorAll("[data-close]").forEach((button) => {
      button.addEventListener("click", () => {
        expandedArticles.delete(Number(button.dataset.close));
        renderSpread(spreadStart);
      });
    });
  });
}

function targetForDirection(direction) {
  const step = isSinglePageMode() ? 1 : 2;
  return normalizeSpread(spreadStart + (direction === "next" ? step : -step));
}

function turn(direction, fast = false) {
  if (isAnimating) {
    return Promise.resolve();
  }

  const target = targetForDirection(direction);
  if (target === spreadStart) {
    return Promise.resolve();
  }

  const oldLeft = leftPage.innerHTML;
  const oldRight = rightPage.innerHTML;
  isAnimating = true;
  updateChrome();

  renderSpread(target);

  book.classList.toggle("jumping", fast);
  turningSheet.innerHTML = direction === "next" ? oldRight : oldLeft;
  turningSheet.className = `turning-sheet ${direction === "next" ? "turn-next" : "turn-prev"}`;

  return new Promise((resolve) => {
    window.setTimeout(() => {
      turningSheet.className = "turning-sheet";
      turningSheet.innerHTML = "";
      book.classList.remove("jumping");
      isAnimating = false;
      updateChrome();
      resolve();
    }, fast ? 210 : 590);
  });
}

async function jumpToSection(section) {
  const target = normalizeSpread(sectionTargets[section]);
  if (target === spreadStart) {
    return;
  }

  while (spreadStart !== target) {
    await turn(spreadStart < target ? "next" : "prev", true);
  }
}

prevBtn.addEventListener("click", () => turn("prev"));
nextBtn.addEventListener("click", () => turn("next"));
document.querySelector(".turn-zone-left").addEventListener("click", () => turn("prev"));
document.querySelector(".turn-zone-right").addEventListener("click", () => turn("next"));

document.querySelectorAll(".nav-actions button").forEach((button) => {
  button.addEventListener("click", () => jumpToSection(button.dataset.target));
});

window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    turn("next");
  }
  if (event.key === "ArrowLeft") {
    turn("prev");
  }
});

let touchStartX = null;
book.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].clientX;
}, { passive: true });

book.addEventListener("touchend", (event) => {
  if (touchStartX === null) {
    return;
  }
  const delta = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(delta) > 45) {
    turn(delta < 0 ? "next" : "prev");
  }
  touchStartX = null;
}, { passive: true });

window.addEventListener("resize", () => renderSpread(spreadStart));

renderSpread(0);
