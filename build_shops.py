import json, os, re, shutil

ROOT = "helmet_heroes_by_category"
imgs = {}
for folder, _, files in os.walk(ROOT):
    if os.path.basename(folder) == "NPCs":
        continue
    for f in files:
        stem, ext = os.path.splitext(f)
        if ext.lower() in (".png", ".jpg", ".gif", ".webp"):
            imgs.setdefault(stem.lower(), folder.replace("\\", "/") + "/" + f)

def pic(name):
    n = name.lower()
    return imgs.get(n) or imgs.get(n.replace("shiny ", "")) or imgs.get("pet " + n) or ""

shops, npc, head, craft, prev = {}, None, None, None, ""
lines = open("npc_list.txt", encoding="utf-8").read().splitlines()
for i, line in enumerate(lines):
    if line.startswith("====="):
        npc, head, craft = lines[i + 1], None, None
        shops[npc] = []
        continue
    if not npc or not line.startswith("  - "):
        continue
    t = line[4:].strip()
    cells = [c.strip() for c in t.split(" | ")]
    if "Name Test" in cells[0]:
        head, craft = [c.replace(" Test", "") for c in cells], None
    elif t.startswith("Crafting cost:"):
        craft = {"name": prev, "img": pic(prev), "info": [t], "mats": []}
        shops[npc].append(craft)
        head = None
    elif craft and len(cells) == 2 and re.search(r" x\d+$", cells[1]):
        name = cells[0].replace("File:", "").replace(".png", "")
        qty = cells[1].split()[-1]
        craft["mats"].append({"name": name + " " + qty, "img": pic(name)})
    elif head and len(cells) > 2:
        info = [f"{h}: {v}" for h, v in zip(head[1:], cells[1:])
                if h != "Shop" and v not in ("-", "0")]
        shops[npc].append({"name": cells[0], "img": pic(cells[0]), "info": info, "mats": []})
    prev = t

with open("npc-shops.js", "w", encoding="utf-8") as f:
    f.write("const NPC_SHOPS = " + json.dumps(shops, ensure_ascii=False) + ";\n")

open("npc-shop-popup.js", "w", encoding="utf-8").write(r'''
(function () {
  const modal = document.getElementById("modal"), box = document.getElementById("mbox");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const img = (src, size) => src ? `<img src="${encodeURI(src)}" alt="" style="width:${size}px;height:${size}px;object-fit:contain;vertical-align:middle;margin-right:8px">` : "";
  document.addEventListener("click", e => {
    if (e.target.closest("#shopx")) { modal.classList.add("hide"); return; }
    const card = e.target.closest(".npc-card");
    if (!card) return;
    e.stopImmediatePropagation();
    const name = card.querySelector("h3,h4").textContent.trim();
    const face = card.querySelector(".npc-art img");
    const npc = (typeof NPC_DATA !== "undefined" ? NPC_DATA : []).find(n => n.name === name);
    const items = NPC_SHOPS[name] || [];
    box.innerHTML = `<button class="mx" id="shopx">\u00d7</button>
      <h2>${face ? img(face.src, 90) : ""}${esc(name)}</h2>
      <p class="muted">${esc(npc ? npc.summary : "")}</p>` +
      (items.length ? items.map(it => `<div style="padding:10px 0;border-top:1px solid #ffffff22">
        ${img(it.img, 40)}<b>${esc(it.name)}</b>
        <div class="muted">${esc(it.info.join(" \u00b7 "))}</div>
        ${it.mats.map(m => `<span class="tag">${img(m.img, 22)}${esc(m.name)}</span>`).join(" ")}</div>`).join("")
      : `<p class="muted">No items listed for this NPC.</p>`);
    modal.classList.remove("hide");
  }, true);
})();
''')

shutil.copy("index.html", "index.html.shop.bak")
html = open("index.html", encoding="utf-8-sig").read()
for old in ("npc-click.js", "npc-pop-img.js"):
    html = html.replace(f'<script src="{old}"></script>', "")
if "npc-shop-popup.js" not in html:
    html = html.replace("</body>", '<script src="npc-shops.js"></script>\n<script src="npc-shop-popup.js"></script>\n</body>')
open("index.html", "w", encoding="utf-8").write(html)

print("NPCs with items:", sum(1 for v in shops.values() if v))
missing = sorted({x["name"] for v in shops.values() for x in v if not x["img"]})
print("Items without a picture:", len(missing))
print("\n".join(missing[:40]))
