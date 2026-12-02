(function () {
  const norm = t => String(t).toLowerCase().replace(/[^a-z0-9]/g, "");
  const css = document.createElement("style");
  css.textContent = `
    #sfpop{position:fixed;inset:0;z-index:100000;background:#000b;display:flex;align-items:center;justify-content:center;padding:16px}
    .sfp-box{width:min(620px,100%);max-height:90vh;overflow:auto;box-sizing:border-box;padding:24px;border-radius:24px;border:1px solid #d6a84b88;background:#1f2d26;color:#f2efe6}
    .sfp-top{display:flex;gap:18px;align-items:center}
    .sfp-pic{width:110px;height:110px;flex:none;display:flex;align-items:center;justify-content:center;border-radius:20px;background:#17211d;border:1px solid #d6a84b66}
    .sfp-pic img{width:90px;height:90px;object-fit:contain}
    .sfp-top h2{margin:0 0 8px;color:#d6a84b}
    .sfp-tag{display:inline-block;padding:3px 12px;border-radius:999px;background:#d6a84b33;color:#d6a84b;font-size:13px;font-weight:700}
    .sfp-x{margin-left:auto;align-self:flex-start;width:40px;height:40px;border-radius:50%;border:1px solid #fff3;background:#17211d;color:#fff;font-size:20px;cursor:pointer}
    .sfp-stats{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;margin:20px 0}
    .sfp-stat{padding:12px 14px;border-radius:14px;background:#26352e;border-top:3px solid #d6a84b88}
    .sfp-stat small{display:block;opacity:.65;letter-spacing:1px;text-transform:uppercase;font-size:11px;margin-bottom:4px}
    .sfp-stat b{font-size:18px}
    .sfp-h{color:#d6a84b;letter-spacing:2px;text-transform:uppercase;font-size:13px;font-weight:700;margin:6px 0 10px}
    .sfp-chips{display:flex;flex-wrap:wrap;gap:8px}
    .sfp-chips span{padding:7px 12px;border-radius:10px;background:#26352e}
  `;
  document.head.append(css);
  const close = () => document.getElementById("sfpop")?.remove();

  function usedIn(shinyName) {
    const key = norm(shinyName), out = [];
    const scan = list => {
      try {
        list.forEach(it => {
          if (!it || !it.mats) return;
          const hit = it.mats.some(m => {
            let s = Array.isArray(m) ? m[0] : m;
            s = String(s).replace(/\s*x\s*\d+\s*$/i, "").replace(/^\s*\d+\s*x?\s+/i, "");
            return norm(s) === key;
          });
          if (hit && !out.includes(it.name)) out.push(it.name);
        });
      } catch {}
    };
    try { scan(WEAPONS); } catch {}
    try { scan(GEAR_DATA); } catch {}
    try { scan(RECIPES); } catch {}
    return out;
  }

  document.addEventListener("click", e => {
    const card = e.target.closest("[data-sf]");
    if (!card) return;
    const f = FISH[+card.dataset.sf];
    if (!f) return;
    close();
    const name = "Shiny " + f.name;
    const used = usedIn(name);
    const num = v => (v == null || v === "") ? "-" : Number(v).toLocaleString("en-US");
    const back = document.createElement("div");
    back.id = "sfpop";
    back.innerHTML = `<div class="sfp-box">
      <div class="sfp-top"><div class="sfp-pic"></div>
        <div><h2></h2><span class="sfp-tag">Shiny</span></div>
        <button type="button" class="sfp-x">&times;</button></div>
      <div class="sfp-stats">
        <div class="sfp-stat"><small>Heals</small><b>${num(f.heal)} HP</b></div>
        <div class="sfp-stat"><small>XP</small><b>${num(f.xp)}</b></div>
        <div class="sfp-stat"><small>Shiny bonus</small><b>${f.shiny || "-"}</b></div>
        <div class="sfp-stat"><small>Normal cost</small><b>${num(f.cost)}</b></div>
        <div class="sfp-stat"><small>Normal value</small><b>${num(f.value)}</b></div>
        <div class="sfp-stat"><small>Shiny worth</small><b>100x normal</b></div>
      </div>
      <div class="sfp-h">Used in crafting</div>
      <div class="sfp-chips"></div></div>`;
    back.querySelector("h2").textContent = name;
    const img = card.querySelector("img");
    if (img) back.querySelector(".sfp-pic").append(img.cloneNode());
    const chips = back.querySelector(".sfp-chips");
    if (used.length) used.forEach(n => { const s = document.createElement("span"); s.textContent = n; chips.append(s); });
    else { const s = document.createElement("span"); s.style.opacity = ".7"; s.textContent = "Not used in any listed recipe."; chips.append(s); }
    back.onclick = ev => { if (ev.target === back || ev.target.closest(".sfp-x")) close(); };
    document.body.append(back);
  });
  window.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
})();
