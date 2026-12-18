const filter = document.querySelector("#question-filter");
filter.addEventListener("change", () => {
  for (const card of document.querySelectorAll("[data-q]")) {
    card.hidden = filter.value !== "all" && card.dataset.q !== filter.value;
  }
});
