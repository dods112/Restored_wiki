(function () {
  const CLASSES = [
    ["Warrior", "Melee", "\u2694\uFE0F"],
    ["Archer", "Ranged", "\uD83C\uDFF9"],
    ["Mage", "Magic", "\uD83D\uDD2E"],
    ["Cowboy", "Artillery", "\uD83E\uDD20"]
  ];

  function pick(name, original, tries) {
    const btn = [...document.querySelectorAll("button")]
      .find(b => !b.dataset.cls && [name, original].includes(b.textContent.trim()));
    if (btn) btn.click();
    else if (tries > 0) setTimeout(() => pick(name, original, tries - 1), 100);
  }

  function build() {
    const title = [...document.querySelectorAll("body *")]
      .find(e => !e.children.length && e.textContent.trim().toLowerCase() === "resources");
    if (!title) return;
    const box = title.parentElement;
    const sample = box.querySelector("a, button");
    if (!sample) return;
    const style = sample.className;
    title.textContent = "Classes";

    const links = CLASSES.map(([name, original, icon]) => {
      const a = document.createElement("a");
      a.href = "#weapons";
      a.className = style;
      a.dataset.cls = original;
      a.textContent = icon + "\u2003" + name;
      a.addEventListener("click", () => setTimeout(() => pick(name, original, 10), 50));
      return a;
    });
    box.replaceChildren(title, ...links);
  }

  new MutationObserver(build).observe(document.body, { childList: true, subtree: true });
  build();
})();
