let poems = [];
let index = 0;
let startY = 0;
let moved = false;

const titleEl = document.getElementById("title");
const poemEl = document.getElementById("poem");
const noteEl = document.getElementById("note");
const dateEl = document.getElementById("date");
const book = document.getElementById("book");

fetch("poems.json")
  .then(res => res.json())
  .then(data => {
    poems = data;
    showPoem();
  });

function showPoem() {
  book.classList.add("fade");

  setTimeout(() => {
    const p = poems[index];
    titleEl.textContent = p.title;
    poemEl.textContent = p.poem;
    noteEl.textContent = p.note || "";
    dateEl.textContent = p.date || "";
    book.scrollTop = 0;
    book.classList.remove("fade");
  }, 300);
}

book.addEventListener("touchstart", e => {
  startY = e.touches[0].clientY;
  moved = false;
});

book.addEventListener("touchmove", e => {
  if (Math.abs(e.touches[0].clientY - startY) > 10) {
    moved = true;
  }
});

book.addEventListener("touchend", () => {
  if (!moved) nextPoem();
});

book.addEventListener("click", () => {
  nextPoem();
});

function nextPoem() {
  index = (index + 1) % poems.length;
  showPoem();
}
