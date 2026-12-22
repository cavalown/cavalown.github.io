export function enhanceStudySearch() {
    const search = document.querySelector<HTMLInputElement>("#lesson-search");
    if (search) {
      const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-lesson-card]"));
      search.addEventListener("input", () => {
        const query = search.value.trim().toLowerCase();
        let visible = 0;
        for (const card of cards) {
          card.hidden = !card.dataset.search?.includes(query);
          if (!card.hidden) visible++;
        }
        document.querySelector("#lesson-count")!.textContent = `共 ${visible} 天`;
        (document.querySelector("#lesson-no-results") as HTMLElement).hidden = visible > 0;
      });
    }
}
