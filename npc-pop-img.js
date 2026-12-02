(function () {
  const mbox = document.getElementById("mbox");
  if (!mbox) return;
  const BASE = "helmet_heroes_by_category/";
  const EXT = [".png", ".webp", ".jpg", ".gif"];
  const ALL = ["Chopping","Crafting","Fishing","Miscellaneous","Helmets","Armors","Leggings","Shields","Shoes_Boots","Melee_Weapons","Magic_Weapons","Ranged_Weapons","Artillery_Weapons","Food","Pets","Monsters"];
  const cache = new Map();

  function folders(name) {
    const n = name.toLowerCase();
    let first = [];
    if (/helmet/.test(n)) first = ["Helmets"];
    else if (/armor/.test(n)) first = ["Armors"];
    else if (/legs/.test(n)) first = ["Leggings"];
    else if (/shield/.test(n)) first = ["Shields"];
    else if (/axe|dagger|sword/.test(n)) first = ["Melee_Weapons"];
    else if (/wand|staff/.test(n)) first = ["Magic_Weapons"];
    else if (/bow/.test(n)) first = ["Ranged_Weapons"];
    else if (/seed|log|wood|block|cube|bar|sheet/.test(n)) first = ["Chopping", "Crafting"];
    else if (/fish|puffer|flipper|serpent|coy/.test(n)) first = ["Fishing"];
    return first.concat(ALL.filter(f => !first.includes(f)));
  }

  function variants(name) {
    const v = [name, name.replace(/^Shiny /, "")];
    v.push(name.replace(/ Seed$/, " Seed"), name.replace(/ Log$/, ""));
    return [...new Set(v)];
  }

  function attach(img, name) {
    if (cache.has(name)) {
      const hit = cache.get(name);
      if (hit) img.src = hit; else img.remove();
      return;
    }
    const tries = [];
    folders(name).forEach(f => variants(name).forEach(n => EXT.forEach(e =>
      tries.push(BASE + f + "/" + encodeURIComponent(n) + e))));
    let i = 0;
    img.onload = () => cache.set(name, img.src);
    img.onerror = () => {
      i++;
      if (i < tries.length) img.src = tries[i];
      else { cache.set(name, null); img.remove(); }
    };
    img.src = tries[0];
  }

  function add(el, name, big) {
    if (!name || el.querySelector(".pimg")) return;
    const img = document.createElement("img");
    img.className = "pimg" + (big ? " big" : "");
    img.alt = "";
    el.insertBefore(img, el.firstChild);
    attach(img, name);
  }

  function decorate() {
    if (!mbox.querySelector("#npcx")) return;

    mbox.querySelectorAll(".npc-recipe > b").forEach(b => add(b, b.textContent.trim(), true));

    mbox.querySelectorAll(".npc-mats .mat").forEach(m => {
      const t = m.textContent.trim();
      let name = null;
      const g = t.match(/^Grows:\s*(.+)$/);
      const x = t.match(/^(.*?)\s+x\d+$/);
      if (g) name = g[1];
      else if (x) name = x[1];
      if (name) add(m, name, false);
    });

    mbox.querySelectorAll(".xl button").forEach(b => add(b, b.textContent.trim(), false));
  }

  new MutationObserver(decorate).observe(mbox, { childList: true });
})();
