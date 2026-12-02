(function () {
  const IMG = {"thornotaur":"helmet_heroes_by_category/Pets/Pet Thornotaur.png","gibler":"helmet_heroes_by_category/Pets/Pet Gibler.png","marshraptor":"helmet_heroes_by_category/Pets/Pet Marshraptor.png","rexosaur":"helmet_heroes_by_category/Pets/Pet Rexosaur.png","gobloid":"helmet_heroes_by_category/Pets/Pet Gobloid.png","ozacode":"helmet_heroes_by_category/Pets/Pet Ozacode.png","boopular":"helmet_heroes_by_category/Pets/Pet Boopular.png","bunyan":"helmet_heroes_by_category/Pets/Pet Bunyan.png","spooker":"helmet_heroes_by_category/Pets/Pet Spooker.png","aparashee":"helmet_heroes_by_category/Pets/Pet Aparashee.png","pengman":"helmet_heroes_by_category/Pets/Pet Pengman.png","chippy":"helmet_heroes_by_category/Pets/Pet Chippy.png","stalkerjr":"helmet_heroes_by_category/Pets/Pet Stalker Jr.png","quarbler":"helmet_heroes_by_category/Pets/Pet Quarbler.png","nightterror":"helmet_heroes_by_category/Pets/Pet Night Terror.png","ozich":"helmet_heroes_by_category/Pets/Pet Ozich.png","tebroni":"helmet_heroes_by_category/Pets/Pet Tebroni.png","charpo":"helmet_heroes_by_category/Pets/Pet Charpo.png","abomino":"helmet_heroes_by_category/Pets/Pet Abomino.png","petri":"helmet_heroes_by_category/Pets/Pet Petri.png","boopis":"helmet_heroes_by_category/Pets/Pet Boopis.png","moronicus":"helmet_heroes_by_category/Pets/Pet Moronicus.png","roblost":"helmet_heroes_by_category/Pets/Pet Roblost.png","fritterz":"helmet_heroes_by_category/Pets/Pet Fritterz.png","nooter":"helmet_heroes_by_category/Pets/Pet Nooter.png","robotix":"helmet_heroes_by_category/Pets/Pet Robotix.png","gobakhan":"helmet_heroes_by_category/Pets/Pet Gobakhan.png","tebra":"helmet_heroes_by_category/Pets/Pet Tebra.png","babybounce":"helmet_heroes_by_category/Pets/Pet Baby Bounce.png","goncho":"helmet_heroes_by_category/Pets/Pet Goncho.png","frawn":"helmet_heroes_by_category/Pets/Pet Frawn.png","pablet":"helmet_heroes_by_category/Pets/Pet Pablet.png","tarma":"helmet_heroes_by_category/Pets/Pet Tarma.png","marshy":"helmet_heroes_by_category/Pets/Pet Marshy.png","jackopump":"helmet_heroes_by_category/Pets/Pet Jackopump.png","stalkling":"helmet_heroes_by_category/Pets/Pet Stalkling.png","ritardo":"helmet_heroes_by_category/Pets/Pet Ritardo.png","teemore":"helmet_heroes_by_category/Pets/Pet Teemore.png","pumperoni":"helmet_heroes_by_category/Pets/Pet Pumperoni.png","frinshaw":"helmet_heroes_by_category/Pets/Pet Frinshaw.png","thumper":"helmet_heroes_by_category/Pets/Pet Thumper.png","pumpman":"helmet_heroes_by_category/Pets/Pet Pumpman.png","dwimplepike":"helmet_heroes_by_category/Pets/Pet Dwimplepike.png","rabeeto":"helmet_heroes_by_category/Pets/Pet Rabeeto.png","quackman":"helmet_heroes_by_category/Pets/Pet Quackman.png","fisky":"helmet_heroes_by_category/Pets/Pet Fisky.png","tebrumpt":"helmet_heroes_by_category/Pets/Pet Tebrumpt.png","squatch":"helmet_heroes_by_category/Pets/Pet Squatch.png","odiot":"helmet_heroes_by_category/Pets/Pet Odiot.png","quackster":"helmet_heroes_by_category/Pets/Pet Quackster.png","chesterz":"helmet_heroes_by_category/Pets/Pet Chesterz.png","ozark":"helmet_heroes_by_category/Pets/Pet Ozark.png","pallock":"helmet_heroes_by_category/Pets/Pet Pallock.png","yeterz":"helmet_heroes_by_category/Pets/Pet Yeterz.png","marshruto":"helmet_heroes_by_category/Pets/Pet Marshruto.png","technotron":"helmet_heroes_by_category/Pets/Pet Technotron.png","charnatto":"helmet_heroes_by_category/Pets/Pet Charnatto.png","petruski":"helmet_heroes_by_category/Pets/Pet Petruski.png","topper":"helmet_heroes_by_category/Pets/Pet Topper.png","narito":"helmet_heroes_by_category/Pets/Pet Narito.png"};
  // Optional real stats for evolved forms, for example:
  // "Tebroni": { power: 10, hp: 30, def: 5, dex: 6 }
  const EXTRA = {};
  const ARROW = "\u2192";
  const st = document.createElement("style");
  st.textContent = `
    .card .head:has(.evo-chain){flex-direction:column!important;align-items:center!important;gap:14px!important;text-align:center}
    .card .head:has(.evo-chain)>:first-child{display:none!important}
    .card .head:has(.evo-chain)>div{width:100%}
    .evo-chain button{flex-direction:column!important;gap:4px!important;padding:8px 10px!important;transition:transform .15s,border-color .15s,box-shadow .15s}
    .evo-chain button:hover{transform:translateY(-3px);border-color:#d6a84b!important}
    .evo-chain button:last-of-type{border-color:#d6a84b!important;box-shadow:0 0 12px #d6a84b44}
    .evo-chain button span{font-size:12px;opacity:.75;white-space:nowrap}
  `;
  document.head.append(st);
  const norm = t => String(t).toLowerCase().replace(/[^a-z0-9]/g, "");
  const src = n => IMG[norm(n)] ? encodeURI(IMG[norm(n)]).replace(/#/g, "%23") : "";
  const num = n => Number(n).toLocaleString("en-US");

  function el(tag, css, text) {
    const e = document.createElement(tag);
    if (css) e.style.cssText = css;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function pic(name, size) {
    const s = src(name);
    if (!s) return null;
    const i = el("img", "width:" + size + "px;height:" + size + "px;object-fit:contain;flex:none");
    i.src = s; i.alt = ""; i.loading = "lazy";
    return i;
  }
  function closePop() { document.getElementById("evopop")?.remove(); }

  function openPop(p, form) {
    closePop();
    const names = [p.name, p.evo2, p.evo3];
    const name = names[form];
    const st = Object.assign({ power: p.power, hp: p.hp, def: p.def, dex: p.dex }, EXTRA[name] || {});
    const back = el("div", "position:fixed;inset:0;z-index:100000;background:#000b;display:flex;align-items:center;justify-content:center;padding:16px");
    back.id = "evopop";
    const box = el("div", "color-scheme:dark;width:min(560px,100%);max-height:90vh;overflow:auto;box-sizing:border-box;padding:24px;border-radius:24px;border:1px solid #d6a84b88;background:#1f2d26;color:#f2efe6");
    const top = el("div", "display:flex;justify-content:space-between;align-items:center");
    const x = el("button", "width:40px;height:40px;border-radius:50%;border:1px solid #fff3;background:#17211d;color:#fff;font-size:20px;cursor:pointer", "\u00d7");
    x.type = "button"; x.onclick = closePop;
    top.append(el("h2", "margin:0;color:#d6a84b", name), x);

    const big = pic(name, 160);
    const hero = el("div", "display:flex;justify-content:center;margin:18px 0");
    if (big) hero.append(big);

    const tags = el("div", "display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-bottom:16px");
    const tag = t => tags.append(el("span", "padding:6px 12px;border-radius:10px;background:#17211d;font-size:15px", t));
    tag(form === 2 ? "Final form" : "Form " + (form + 1) + " of 3");
    if (form > 0) tag("Evolves at level " + (form === 1 ? 30 : 60));
    if (form === 0) tag("Base form");
    tag("Floor " + p.floor);
    if (p.ride) tag("Ridable");

    const grid = el("div", "display:grid;grid-template-columns:repeat(2,1fr);gap:12px");
    [["Power", st.power], ["Health", st.hp], ["Defense", st.def], ["Dexterity", st.dex], ["Price", "$" + num(p.price)], ["Ridable", p.ride ? "Yes" : "No"]]
      .forEach(([k, v]) => {
        const c = el("div", "padding:14px;border-radius:14px;background:#26352e;border:1px solid #fff2");
        c.append(el("div", "opacity:.7;font-size:14px", k), el("b", "font-size:22px", v));
        grid.append(c);
      });

    box.append(top, hero, tags, grid);
    if (form > 0 && !EXTRA[name]) {
      box.append(el("p", "opacity:.65;font-size:14px;margin:14px 0 0", "These are the pet's listed stats. Evolving raises them in game."));
    }
    box.append(el("h3", "margin:18px 0 6px;color:#d6a84b", "Modes"), el("p", "margin:0;opacity:.85", p.modes));
    back.append(box);
    back.onclick = e => { if (e.target === back) closePop(); };
    document.body.append(back);
  }

  function chain(p, size, labels) {
    const wrap = el("div", labels ? "display:flex;flex-wrap:wrap;align-items:center;gap:8px" : "display:flex;flex-wrap:nowrap;align-items:center;justify-content:center;gap:6px;width:100%"); if (!labels) wrap.className = "evo-chain";
    [p.name, p.evo2, p.evo3].forEach((n, i) => {
      if (i) wrap.append(el("span", "opacity:.7;font-size:" + (labels ? 14 : 18) + "px", labels ? ARROW + " Lv " + (i === 1 ? 30 : 60) + " " + ARROW : ARROW));
      const b = el("button", "display:inline-flex;align-items:center;gap:8px;padding:6px 10px;border-radius:12px;border:1px solid #d6a84b66;background:#17211d;color:inherit;font:inherit;cursor:pointer");
      b.type = "button"; b.title = "Show " + n;
      const im = pic(n, size);
      if (im) b.append(im); if (!labels) b.append(el("span", "", i === 0 ? "Base" : i === 1 ? "Lv 30" : "Lv 60 \u00b7 Final"));
      if (labels) b.append(n);
      b.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); openPop(p, i); });
      wrap.append(b);
    });
    return wrap;
  }

  const flat = t => t.replace(/\s+/g, " ").trim();
  function decorate() {
    if (typeof PETS === "undefined") return;
    const h2 = document.querySelector("#mbox .mhead h2");
    if (h2) {
      const p = PETS.find(x => x.name === flat(h2.textContent));
      document.querySelectorAll("#mbox .xl").forEach(xl => {
        if (!p || xl.dataset.evo) return;
        xl.dataset.evo = "1";
        xl.replaceChildren(chain(p, 56, true));
      });
    }
    document.querySelectorAll(".card .sub").forEach(sub => {
      if (sub.dataset.evo || !sub.textContent.includes(ARROW)) return;
      const t = flat(sub.textContent);
      const p = PETS.find(x => t === x.name + " " + ARROW + " " + x.evo2 + " " + ARROW + " " + x.evo3);
      if (!p) return;
      sub.dataset.evo = "1";
      sub.replaceChildren(chain(p, 64, false));
    });
  }

  new MutationObserver(decorate).observe(document.body, { childList: true, subtree: true });
  window.addEventListener("keydown", e => { if (e.key === "Escape") closePop(); });
  decorate();

  if (typeof PETS !== "undefined") {
    const miss = [...new Set(PETS.flatMap(p => [p.name, p.evo2, p.evo3]))].filter(n => !IMG[norm(n)]);
    if (miss.length) console.log("Pets without a picture:", miss.join(", "));
  }
})();
