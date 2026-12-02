(function () {
  const box = document.getElementById("mbox");
  const css = document.createElement("style");
  css.textContent = `
    #mbox.shop{padding:24px!important;box-sizing:border-box}
    .shop h2{display:flex;align-items:center;gap:12px;margin:0}
    .shop-search{display:block;width:100%;box-sizing:border-box;margin:8px 0 14px;padding:11px 14px;border-radius:10px;border:1px solid #d6a84b66;background:#17211d;color:inherit;font:inherit}
    .shop-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}
    .shop-item{padding:14px;border-radius:14px;border:1px solid #ffffff1f;background:#ffffff08}
    .shop-item>img{width:46px!important;height:46px!important}
    .shop-chips{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}
    .shop-chips span{padding:3px 8px;border-radius:7px;background:#0005;font-size:12px}
    .shop-chips .buy{color:#e5b955;border:1px solid #d6a84b66;font-weight:700}`;
  document.head.appendChild(css);

  function decorate() {
    const close = box.querySelector("#shopx");
    box.classList.toggle("shop", !!close);
    if (!close || box.querySelector(".shop-grid")) return;
    const items = [...box.children].filter(el => el.tagName === "DIV");
    if (!items.length) return;

    const search = document.createElement("input");
    search.className = "shop-search";
    search.placeholder = "Search " + items.length + " items...";
    const grid = document.createElement("div");
    grid.className = "shop-grid";
    box.append(search, grid);

    items.forEach(item => {
      item.removeAttribute("style");
      item.className = "shop-item";
      const info = item.querySelector(".muted");
      if (info) {
        const chips = document.createElement("div");
        chips.className = "shop-chips";
        info.textContent.split(" \u00b7 ").forEach(t => {
          const chip = document.createElement("span");
          if (/Buy|Crafting cost/.test(t)) chip.className = "buy";
          chip.textContent = t.replace("price/", "");
          chips.appendChild(chip);
        });
        info.replaceWith(chips);
      }
      grid.appendChild(item);
    });

    search.oninput = () => items.forEach(item => {
      item.style.display = item.textContent.toLowerCase().includes(search.value.toLowerCase()) ? "" : "none";
    });
  }

  new MutationObserver(decorate).observe(box, { childList: true });
})();
