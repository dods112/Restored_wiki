(function () {
  const fix = n => n === "Craft-Man" ? "Craftman" : n;
  const css = document.createElement("style");
  css.textContent = `
    .ng-jump{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}
    .ng-npc{margin:10px 0;border:1px solid #fff2;border-radius:16px;background:#17211d;padding:0 16px}
    .ng-npc summary{cursor:pointer;padding:14px 0;color:#d6a84b;font-size:20px;font-weight:700}
    .ng-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:14px;padding-bottom:16px}
    .ng-item{display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;padding:14px;border-radius:16px;background:#1f2d26;border:1px solid #fff2;color:#f2efe6;cursor:pointer}
    .ng-item:hover{border-color:#d6a84b}
    .ng-pic{height:76px;display:flex;align-items:center;justify-content:center}
    .ng-pic img,.ng-pic svg{width:72px!important;height:72px!important;object-fit:contain}
    .ng-item span{color:#d6a84b}
  `;
  document.head.append(css);

  function collect() {
    const seen = new Map(), groups = {};
    const add = (it, npc, type, index) => {
      if (!npc) return;
      npc = fix(npc);
      const key = it.name.toLowerCase().trim();
      if (seen.has(key)) {
        if (seen.get(key) !== npc) console.log("Check crafter:", it.name, "-", seen.get(key), "or", npc);
        return;
      }
      seen.set(key, npc);
      let pic = "";
      if (typeof IMG[type] === "function") pic = IMG[type](it);
      else {
        const t = document.createElement("div");
        t.innerHTML = DB[type].card(it);
        pic = t.querySelector("img,svg")?.outerHTML || "";
      }
      (groups[npc] = groups[npc] || []).push({ name: it.name, cost: it.cost, pic, open: index < 0 ? "" : type + ":" + index });
    };
    WEAPONS.forEach((w, i) => { if (w.mats && w.mats.length) add(w, w.shop, "weapons", i); });
    GEAR_DATA.forEach(g => { if (g.mats && g.mats.length) add(g, g.shop, "gear", DB.gear.items.findIndex(x => x.name === g.name)); });
    RECIPES.forEach((r, i) => add(r, r.npc, "recipes", i));
    return groups;
  }

  function build() {
    if (document.getElementById("npc-gear")) return;
    const h = [...document.querySelectorAll("h2")].find(x => x.textContent.trim() === "Recipes" && !x.closest("#mbox"));
    if (!h) return;
    const groups = collect();
    const box = document.createElement("div");
    box.id = "npc-gear";
    box.className = "sec";
    box.innerHTML = `<h2>Equipment by NPC (${Object.keys(groups).length} crafters)</h2>` +
      Object.keys(groups).sort().map(n => `<details class="ng-npc" open><summary>${n} (${groups[n].length})</summary>
        <div class="ng-grid">${groups[n].map(r => `<div class="ng-item" data-open="${r.open}">
          <div class="ng-pic">${r.pic}</div><b>${r.name}</b>
          <span>${r.cost ? "$" + Number(r.cost).toLocaleString("en-US") : ""}</span>
        </div>`).join("")}</div></details>`).join("");
    (h.closest(".sec") || h).before(box);
  }

  new MutationObserver(build).observe(document.body, { childList: true, subtree: true });
  build();
})();
