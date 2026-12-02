(function () {
  const modal = document.getElementById("modal");
  const mbox = document.getElementById("mbox");
  if (!modal || !mbox) return;

  const LOG_NPCS = ["Wood Man Steve", "Wood Man Tim"];

  const SEEDS = [
    ["Palm Tree Seed","Palm Tree Log",100,35,["Wooden Plains","Palm Forest","Heath's Training Ground","High Greens","Bouncer's Cave"]],
    ["Purple Tree Seed","Purple Tree Log",120,42,["Wastelands Entrance","Beholder Lookout","Kreetus's Lair"]],
    ["Weeping Willow Seed","Weeping Willow Log",250,88,["Plant Swamp"]],
    ["Dead Tree Seed","Dead Tree Log",180,63,["Haunted Woods"]],
    ["Blue Mushroom Seed","Blue Mushroom Log",120,42,["Blue Shroom Den","Mushroom Village","Shroom Passage","Mushroom Train Station"]],
    ["Red Mushroom Seed","Red Mushroom Log",100,35,["Mushroom Alley","Mush Front"]],
    ["Goof Tree Seed","Goof Tree Log",85,30,["Fairytale Woods","Fairyville"]],
    ["Chestnut Tree Seed","Chestnut Tree Log",115,40,["Arena Entrance","Sparring Ground","PVP Forest","GVG Woodlands"]],
    ["Pine Tree Seed","Pine Tree Log",135,47,["Deep Forest","Craftman Falls"]],
    ["Jungle Tree Seed","Jungle Tree Log",140,49,["Carnelia's Woods","Lotus Eye Bog"]],
    ["Robot Tree Seed","Robot Tree Log",140,49,["Robo City","Light Highway"]],
    ["Tropical Tree Seed","Tropical Tree Log",190,67,["Petropolis","Elandra Island"]],
    ["Thorn Tree Seed","Thorn Tree Log",300,105,["Repguana Sanction"]],
    ["Snowy Tree Seed","Snowy Tree Log",170,60,["Cold Front","Snowy Flats"]]
  ];

  const CRAFTS = [
    ["Enforcer Helmet",3800000,["Thorn Wood x3","Pine Block x2","Chestnut Wood x1","Willow Wood x2","Palm Tree Wood x4","Mud Fish x3"]],
    ["Enforcer Armor",4055000,["Thorn Wood x2","Pine Block x5","Chestnut Wood x5","Willow Wood x1","Palm Tree Wood x3","Mud Fish x1"]],
    ["Enforcer Legs",3850000,["Thorn Wood x1","Pine Block x5","Chestnut Wood x2","Willow Wood x4","Palm Tree Wood x2","Mud Fish x1"]],
    ["Frozen Mithril Axe",6400000,["Snow Covered Wood x6","Robot Bar x2","Snow Fish x5","Ice Fish x2","Shiny Ice Fish x2"]],
    ["God Dagger",3100000,["Shiny Sliver x2"]],
    ["Phantom Wand",2600000,["Puffer x4","Shiny Shroom Serpent x1","Stagnant Scum x1","Purple Sheet Wood x5"]],
    ["Phantom Staff",3700000,["Purple Sheet Wood x5","Hertle Violet x4","Chestnut Wood x1","Shiny swerm x1"]],
    ["Divine Bow",35500000,["Shiny Flipper x6","Shiny Plant Fungos x3"]],
    ["Mithril Shield",4000000000,["Tree of Red x1","Tree of pink x3","Manggo tree x4","Magma coy x7"]]
  ];

  // which NPC gets which list (change a name here to move a list)
  const NPC_INFO = { "Craftman": "seeds", "Craft-Man": "seeds", "Scott": "crafts" };

  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmt = n => Number(n).toLocaleString("en-US");
  const coin = typeof COIN !== "undefined" ? COIN : "";

  function logList() {
    if (typeof LOGS === "undefined") return "<p class='muted'>No log data found.</p>";
    return `<div class="xl">` + LOGS.map((l, i) =>
      `<button data-open="logs:${i}">${esc(l.refined || l.name || ("Log " + (i + 1)))}</button>`).join("") +
      `</div><p class="muted" style="margin-top:10px">Click a log to see where it comes from.</p>`;
  }

  function seedList() {
    return `<h3>Seeds for sale</h3>` + SEEDS.map(s =>
      `<div class="npc-recipe"><b>${esc(s[0])}</b><span class="gold">${coin}Buy ${fmt(s[2])} / Sell ${fmt(s[3])}</span>
        <div class="npc-mats"><span class="mat">Grows: ${esc(s[1])}</span></div>
        <div class="npc-mats">${s[4].map(l => `<span class="mat">${esc(l)}</span>`).join("")}</div></div>`).join("");
  }

  function craftList() {
    return `<h3>Crafts</h3>` + CRAFTS.map(c =>
      `<div class="npc-recipe"><b>${esc(c[0])}</b><span class="gold">${coin}${fmt(c[1])}</span>
        <div class="npc-mats">${c[2].map(m => `<span class="mat">${esc(m)}</span>`).join("")}</div></div>`).join("");
  }

  function open(card) {
    const n = ((card.querySelector("h3,h4") || {}).textContent || "").trim();
    const img = card.querySelector(".npc-art img");
    const rows = [...card.querySelectorAll(".npc-body .row")].map(r => r.innerText.replace(/\s+/g, " ").trim());
    const text = [...card.querySelectorAll(".npc-body > *:not(h3):not(h4):not(.row)")].map(e => e.textContent.trim()).filter(Boolean).join(" ");

    let list = "";
    if (LOG_NPCS.includes(n)) list += `<h3>Refined logs</h3>` + logList();
    if (NPC_INFO[n] === "seeds") list += seedList();
    if (NPC_INFO[n] === "crafts") list += craftList();
    if (!list) list = `<p class="muted">No list for this NPC yet.</p>`;

    mbox.innerHTML = `<button class="mx" id="npcx" aria-label="Close">\u00d7</button>
      <div class="mhead">${img ? `<img class="npc-pop-img" src="${img.src}" alt="">` : ""}<div><h2>${esc(n)}</h2>${rows.map(r => `<span class="tag">${esc(r)}</span>`).join(" ")}</div></div>
      ${text ? `<p class="muted">${esc(text)}</p>` : ""}${list}`;
    modal.classList.remove("hide");
  }

  document.addEventListener("click", e => {
    if (e.target.closest("#npcx")) { modal.classList.add("hide"); return; }
    if (e.target.closest(".npc-card button, .npc-card a")) return;
    const card = e.target.closest(".npc-card");
    if (card) open(card);
  });
})();
