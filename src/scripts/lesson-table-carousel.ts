// Enhance the Markdown tables only after a complete card version is available.
// The original table remains available on desktop and when JavaScript is off.
export function enhanceLessonTables() {
  for (const table of document.querySelectorAll<HTMLTableElement>(".japanese-lesson table")) {
    const headers = Array.from(table.tHead?.rows[0]?.cells ?? []);
    const rows = Array.from(table.tBodies).flatMap(body => Array.from(body.rows));
    if (!headers.length || !rows.length || rows.some(row => row.cells.length !== headers.length)) continue;

    const carousel = document.createElement("section");
    carousel.className = "lesson-table-carousel";
    carousel.setAttribute("aria-label", table.caption?.textContent?.trim() || headers.map(header => header.textContent?.trim()).join("、"));
    const controls = document.createElement("div");
    controls.className = "lesson-carousel-controls";
    const previous = document.createElement("button");
    previous.type = "button";
    previous.textContent = "‹ 上一張";
    const next = document.createElement("button");
    next.type = "button";
    next.textContent = "下一張 ›";
    const counter = document.createElement("span");
    counter.className = "lesson-carousel-count";
    counter.setAttribute("aria-live", "polite");
    counter.setAttribute("aria-atomic", "true");
    controls.append(previous, counter, next);
    const cards = document.createElement("div");
    cards.className = "lesson-carousel-cards";
    const slides = rows.map(row => {
      const card = document.createElement("dl");
      card.className = "lesson-carousel-card";
      headers.forEach((header, index) => {
        const field = document.createElement("div");
        const label = document.createElement("dt");
        label.textContent = header.textContent;
        const value = document.createElement("dd");
        for (const child of row.cells[index].childNodes) value.append(child.cloneNode(true));
        field.append(label, value);
        card.append(field);
      });
      cards.append(card);
      return card;
    });
    let current = 0;
    function show(index: number) {
      current = Math.max(0, Math.min(index, slides.length - 1));
      slides.forEach((card, i) => { card.hidden = i !== current; });
      previous.disabled = current === 0;
      next.disabled = current === slides.length - 1;
      counter.textContent = `${current + 1} / ${slides.length}`;
    }
    previous.addEventListener("click", () => show(current - 1));
    next.addEventListener("click", () => show(current + 1));
    carousel.addEventListener("keydown", event => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      show(current + (event.key === "ArrowRight" ? 1 : -1));
    });
    let start: { x: number; y: number } | undefined;
    cards.addEventListener("touchstart", event => {
      start = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : undefined;
    }, { passive: true });
    cards.addEventListener("touchend", event => {
      if (!start) return;
      const end = event.changedTouches[0];
      const dx = end.clientX - start.x;
      const dy = end.clientY - start.y;
      start = undefined;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) show(current + (dx < 0 ? 1 : -1));
    }, { passive: true });
    cards.addEventListener("touchcancel", () => { start = undefined; }, { passive: true });
    carousel.append(controls, cards);
    show(0);
    table.after(carousel);
    table.classList.add("lesson-table-enhanced");
  }
}
