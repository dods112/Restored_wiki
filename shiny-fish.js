(function () {
  const FILES = {"shinypeepfish":"helmet_heroes_by_category/Fishing/Shiny Peep Fish.png","shinyomate":"helmet_heroes_by_category/Fishing/Shiny Omate.png","shinyplantbacteria":"helmet_heroes_by_category/Fishing/Shiny Plant Bacteria.png","shinypootnick":"helmet_heroes_by_category/Fishing/Shiny Pootnick.png","shinyplantfungus":"helmet_heroes_by_category/Fishing/Shiny Plant Fungus.png","shinymushroomcoy":"helmet_heroes_by_category/Fishing/Shiny Mushroom Coy.png","shinylionfish":"helmet_heroes_by_category/Fishing/Shiny Lion Fish.png","shinylavareeffish":"helmet_heroes_by_category/Fishing/Shiny Lava Reef Fish.png","shinymetalguppy":"helmet_heroes_by_category/Fishing/Shiny Metal Guppy.png","shinymufungi":"helmet_heroes_by_category/Fishing/Shiny Mufungi.png","shinymudfish":"helmet_heroes_by_category/Fishing/Shiny Mud Fish.png","shinypuffer":"helmet_heroes_by_category/Fishing/Shiny Puffer.png","shinysnowfish":"helmet_heroes_by_category/Fishing/Shiny Snow Fish.png","shinysliver":"helmet_heroes_by_category/Fishing/Shiny Sliver.png","shinyspud":"helmet_heroes_by_category/Fishing/Shiny Spud.png","shinysubordinate":"helmet_heroes_by_category/Fishing/Shiny Subordinate.png","shinystagnantscum":"helmet_heroes_by_category/Fishing/Shiny Stagnant Scum.png","shinyshroomer":"helmet_heroes_by_category/Fishing/Shiny Shroomer.png","shinypumpkinshellfish":"helmet_heroes_by_category/Fishing/Shiny Pumpkin Shell Fish.png","shinypumphin":"helmet_heroes_by_category/Fishing/Shiny Pumphin.png","shinyrootfish":"helmet_heroes_by_category/Fishing/Shiny Root Fish.png","shinyshroomserpent":"helmet_heroes_by_category/Fishing/Shiny Shroom Serpent.png","shinysharktooth":"helmet_heroes_by_category/Fishing/Shiny Sharktooth.png","shinyswerm":"helmet_heroes_by_category/Fishing/Shiny Swerm.png","shinydarktadpole":"helmet_heroes_by_category/Fishing/Shiny Dark Tadpole.png","shinydarkreaper":"helmet_heroes_by_category/Fishing/Shiny Dark Reaper.png","shinyevilpupe":"helmet_heroes_by_category/Fishing/Shiny Evil Pupe.png","shinydarktoad":"helmet_heroes_by_category/Fishing/Shiny Dark Toad.png","shinybeholderguppy":"helmet_heroes_by_category/Fishing/Shiny Beholder Guppy.png","shinykrimper":"helmet_heroes_by_category/Fishing/Shiny Krimper.png","shinycoconutfish":"helmet_heroes_by_category/Fishing/Shiny Coconut Fish.png","shinyclipper":"helmet_heroes_by_category/Fishing/Shiny Clipper.png","shinyflipper":"helmet_heroes_by_category/Fishing/Shiny Flipper.png","shinyhertle":"helmet_heroes_by_category/Fishing/Shiny Hertle.png","shinyhairloom":"helmet_heroes_by_category/Fishing/Shiny Hairloom.png","shinyironminnow":"helmet_heroes_by_category/Fishing/Shiny Iron Minnow.png","shinyicefish":"helmet_heroes_by_category/Fishing/Shiny Ice Fish.png","shinyglopper":"helmet_heroes_by_category/Fishing/Shiny Glopper.png","shinyfurryfeen":"helmet_heroes_by_category/Fishing/Shiny Furry Feen.png","shinygreenspot":"helmet_heroes_by_category/Fishing/Shiny Greenspot.png","shinyglowshine":"helmet_heroes_by_category/Fishing/Shiny Glowshine.png"};
  const norm = t => String(t).toLowerCase().replace(/[^a-z0-9]/g, "");
  const css = document.createElement("style");
  css.textContent = `
    #shiny-fish h3{color:#d6a84b;margin:0 0 12px}
    .sf-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px}
    .sf-item{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;padding:14px;border-radius:16px;background:#1f2d26;border:1px solid #d6a84b55;color:#f2efe6;cursor:pointer}
    .sf-item:hover{border-color:#d6a84b}
    .sf-item img{width:72px;height:72px;object-fit:contain}
    .sf-item span{color:#d6a84b;font-size:13px}
  `;
  document.head.append(css);

  function build() {
    if (document.getElementById("shiny-fish")) return;
    const h = [...document.querySelectorAll("h2")].find(x => x.textContent.trim() === "Fish collection" && !x.closest("#mbox"));
    if (!h) return;
    const missing = [];
    const cards = FISH.map((f, i) => {
      const src = FILES[norm("Shiny " + f.name)];
      if (!src) { missing.push(f.name); return ""; }
      return `<div class="sf-item" data-sf="${i}">
        <img src="${encodeURI(src).replace(/#/g, "%23")}" alt="Shiny ${f.name}">
        <b>Shiny ${f.name}</b>
        <span>${f.shiny || ""}</span>
      </div>`;
    }).join("");
    if (missing.length) console.log("No shiny picture for:", missing.join(", "));
    const box = document.createElement("div");
    box.id = "shiny-fish";
    box.className = "sec";
    box.innerHTML = `<h2>Shiny fish</h2><div class="sf-grid">${cards}</div>`;
    (h.closest(".sec") || h).after(box);
  }

  new MutationObserver(build).observe(document.body, { childList: true, subtree: true });
  build();
})();
