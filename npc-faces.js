(function () {
  const FACE = {"Bobby":"helmet_heroes_by_category/NPCs/Bobby.png","Craftman":"helmet_heroes_by_category/NPCs/Craftman.png","Dan":"helmet_heroes_by_category/NPCs/Dan.png","Ethan":"helmet_heroes_by_category/NPCs/Ethan.png","Hamlet":"helmet_heroes_by_category/NPCs/Hamlet.png","Hubert":"helmet_heroes_by_category/NPCs/Hubert.png","Isaac Jr":"helmet_heroes_by_category/NPCs/Isaac Jr.png","Isaac Sr":"helmet_heroes_by_category/NPCs/Isaac Sr.png","Jenkins":"helmet_heroes_by_category/NPCs/Jenkins.png","Scott":"helmet_heroes_by_category/NPCs/Scott.png","Shane Shield":"helmet_heroes_by_category/NPCs/Shane Shield.png","Toddwell":"helmet_heroes_by_category/NPCs/Toddwell.png","Wood Man Steve":"helmet_heroes_by_category/NPCs/Wood Man Steve.png"};
  const css = document.createElement("style");
  css.textContent = `
    .ng-body{display:flex;gap:16px;align-items:flex-start;padding-bottom:16px}
    .ng-body .ng-grid{flex:1;padding-bottom:0}
    .ng-face{width:180px;flex:none;box-sizing:border-box;padding:12px;border-radius:16px;background:#26352e;border:1px solid #d6a84b66;text-align:center;color:#d6a84b;font-weight:700}
    .ng-face img{display:block;width:100%;height:190px;object-fit:contain;margin-bottom:8px}
    @media(max-width:700px){.ng-body{flex-direction:column;align-items:stretch}.ng-face{margin:0 auto}}
  `;
  document.head.append(css);

  function decorate() {
    document.querySelectorAll("#npc-gear .ng-npc").forEach(d => {
      if (d.dataset.face) return;
      d.dataset.face = "1";
      const name = d.querySelector("summary").textContent.replace(/\s*\(\d+\)\s*$/, "").trim();
      const grid = d.querySelector(".ng-grid");
      if (!FACE[name] || !grid) return;
      const body = document.createElement("div");
      body.className = "ng-body";
      const face = document.createElement("div");
      face.className = "ng-face";
      const img = document.createElement("img");
      img.src = encodeURI(FACE[name]).replace(/#/g, "%23");
      img.alt = name;
      face.append(img, name);
      grid.before(body);
      body.append(face, grid);
    });
  }

  new MutationObserver(decorate).observe(document.body, { childList: true, subtree: true });
  decorate();
})();
