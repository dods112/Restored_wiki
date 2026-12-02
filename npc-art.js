(function () {
  const DIR = "helmet_heroes_by_category/NPCs/";
  const EXT = [".png", ".jpg", ".webp", ".gif"];
  const ALIAS = { "Craftman": "Craft-Man" };
  let obs;

  function loadChain(img, name, card) {
    const names = [name, ALIAS[name]].filter(Boolean);
    const tries = [];
    names.forEach(n => EXT.forEach(e => tries.push(DIR + encodeURIComponent(n) + e)));
    let i = 0;
    img.onerror = () => {
      i++;
      if (i < tries.length) img.src = tries[i];
      else { card.classList.add("npc-noimg"); img.parentElement.remove(); }
    };
    img.src = tries[0];
  }

  function enhance() {
    const main = document.getElementById("main");
    if (!main) return;
    if (obs) obs.disconnect();
    main.querySelectorAll("h2").forEach(h2 => {
      if (!/npc/i.test(h2.textContent)) return;
      const sec = h2.closest(".sec") || h2.parentElement;
      sec.querySelectorAll("h3, h4").forEach(h => {
        if (h.closest(".npc-card")) return;
        const card = h.parentElement;
        if (!card || card === sec || card.dataset.npc) return;
        if (card.querySelectorAll("h3, h4").length !== 1) return;
        card.dataset.npc = "1";
        const name = h.textContent.trim();
        const body = document.createElement("div");
        body.className = "npc-body";
        while (card.firstChild) body.appendChild(card.firstChild);
        const wrap = document.createElement("div");
        wrap.className = "npc-art";
        const img = document.createElement("img");
        img.alt = name;
        wrap.appendChild(img);
        card.classList.add("npc-card");
        card.appendChild(wrap);
        card.appendChild(body);
        loadChain(img, name, card);
      });
    });
    start();
  }

  function start() {
    const main = document.getElementById("main");
    if (!main) return;
    if (!obs) {
      let t;
      obs = new MutationObserver(() => { clearTimeout(t); t = setTimeout(enhance, 80); });
    }
    obs.observe(main, { childList: true, subtree: true });
  }

  window.addEventListener("DOMContentLoaded", enhance);
  enhance();
})();
