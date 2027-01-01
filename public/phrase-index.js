(() => {
  const search = document.querySelector("#reverse-search");
  const input = search.querySelector("input");
  const normalize = text => text.normalize("NFKC").toLowerCase().replace(/\s/g, "");
  const groups = Array.from(document.querySelectorAll(".phrase-browse section"), section => ({
    section,
    rows: Array.from(section.querySelectorAll("a"), link => [link, normalize(link.textContent)]),
  }));
  function filter() {
    const query = normalize(input.value);
    let total = 0;
    for (const { section, rows } of groups) {
      let count = 0;
      for (const [link, text] of rows) {
        link.hidden = !text.includes(query);
        if (!link.hidden) count++;
      }
      section.hidden = !count;
      section.querySelector("small").textContent = count;
      total += count;
    }
    search.querySelector("p").textContent = !query ? "" : total ? total + "件見つかりました" : "該当する表現がありません。別の言葉で検索してください。";
  }
  input.addEventListener("input", filter);
  for (const button of search.querySelectorAll("button")) {
    button.addEventListener("click", () => {
      input.value = button.textContent;
      filter();
    });
  }
  search.hidden = false;
  window.addEventListener("pageshow", filter);
  filter();
})();
