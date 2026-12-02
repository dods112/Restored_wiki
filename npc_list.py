import json, os, time
import requests
from bs4 import BeautifulSoup

SRC = os.path.join("helmet_heroes_by_category", "NPCs", "npcs.json")
S = requests.Session()
S.headers["User-Agent"] = "HelmetHeroesWikiExporter/1.0 (fan project)"

with open(SRC, encoding="utf-8") as f:
    npcs = json.load(f)

out = []
for i, n in enumerate(npcs, 1):
    print(f"[{i}/{len(npcs)}] {n['name']}")
    out.append("=" * 60)
    out.append(n["name"])
    out.append("Purpose: " + (" ".join(n["description"][:3]) or "Not stated on wiki"))
    for k, v in n["info"].items():
        out.append(f"{k}: {v}")
    out.append("Items / lists on page:")
    try:
        r = S.get("https://helmet-heroes.fandom.com/api.php", timeout=30,
                  params={"action": "parse", "page": n["name"], "prop": "text",
                          "redirects": 1, "format": "json"})
        r.raise_for_status()
        soup = BeautifulSoup(r.json()["parse"]["text"]["*"], "html.parser")
        for t in soup.select("aside, .toc, .navbox, .mw-editsection, style, script"):
            t.decompose()
        found = []
        for el in soup.select("tr, li"):
            if el.name == "li" and el.find_parent("table"):
                continue
            if el.name == "tr":
                cells = [c.get_text(" ", strip=True) or (c.img.get("alt", "") if c.img else "")
                         for c in el.find_all(["th", "td"], recursive=False)]
                line = " | ".join(c for c in cells if c)
            else:
                line = el.get_text(" ", strip=True)
            if line:
                found.append("  - " + line)
        out += found or ["  (none listed)"]
    except Exception as e:
        out.append(f"  (could not load: {e})")
    time.sleep(0.3)

with open("npc_list.txt", "w", encoding="utf-8") as f:
    f.write("\n".join(out))
print("Saved npc_list.txt")
