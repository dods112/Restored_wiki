import json, os, re, time
from urllib.parse import quote
import requests
from bs4 import BeautifulSoup

WIKI = "https://helmet-heroes.fandom.com"
API = WIKI + "/api.php"
CATEGORY = "Category:Non_Player_Characters"
OUT = os.path.join("helmet_heroes_by_category", "NPCs")
SKIP = {"Non Player Characters", "NPC", "NPCs"}  # hub/redirect pages, not real NPCs

os.makedirs(OUT, exist_ok=True)
S = requests.Session()
S.headers["User-Agent"] = "HelmetHeroesWikiExporter/1.0 (fan project)"


def api(**p):
    p["format"] = "json"
    r = S.get(API, params=p, timeout=30)
    r.raise_for_status()
    return r.json()


def category_members():
    titles, cont = [], {}
    while True:
        d = api(action="query", list="categorymembers", cmtitle=CATEGORY,
                cmlimit=500, cmnamespace=0, **cont)
        titles += [m["title"] for m in d["query"]["categorymembers"]]
        if "continue" not in d:
            return titles
        cont = d["continue"]


def safe(name):
    return re.sub(r'[<>:"/\\|?*]', "_", name).strip()


def clean_img(url):
    if not url:
        return None
    if url.startswith("//"):
        url = "https:" + url
    return url.split("/revision/")[0] if "/revision/" in url else url


def parse_page(title):
    d = api(action="parse", page=title, prop="text|categories", redirects=1,
            disableeditsection=1)
    if "parse" not in d:
        return None
    p = d["parse"]
    soup = BeautifulSoup(p["text"]["*"], "html.parser")

    info = {}
    for it in soup.select(".pi-item.pi-data"):
        lab = it.select_one(".pi-data-label")
        val = it.select_one(".pi-data-value")
        if lab and val:
            info[lab.get_text(" ", strip=True)] = val.get_text(" ", strip=True)

    img = soup.select_one(".pi-image img") or soup.select_one("figure img")
    img_url = None
    if img:
        img_url = clean_img(img.get("data-src") or img.get("src"))

    for t in soup.select("aside, table, .toc, .mw-editsection, style, script"):
        t.decompose()
    paras = [x.get_text(" ", strip=True) for x in soup.select("p")]
    paras = [x for x in paras if x]

    cats = [c["*"].replace("_", " ") for c in p.get("categories", [])
            if "hidden" not in c]
    return {
        "name": p["title"],
        "url": WIKI + "/wiki/" + quote(p["title"].replace(" ", "_")),
        "summary": paras[0] if paras else "",
        "description": paras,
        "info": info,
        "categories": cats,
        "image_url": img_url,
    }


def download(url, base):
    try:
        r = S.get(url, timeout=30)
        r.raise_for_status()
    except Exception as e:
        print("   image failed:", e)
        return None
    ct = r.headers.get("content-type", "")
    ext = ".png" if "png" in ct else ".gif" if "gif" in ct else ".webp" if "webp" in ct else ".jpg" if "jpeg" in ct else ".png"
    fn = safe(base) + ext
    with open(os.path.join(OUT, fn), "wb") as f:
        f.write(r.content)
    return fn


def main():
    titles = [t for t in category_members() if t not in SKIP]
    print(f"Found {len(titles)} pages")
    seen, npcs = set(), []
    for i, t in enumerate(titles, 1):
        print(f"[{i}/{len(titles)}] {t}")
        try:
            n = parse_page(t)
        except Exception as e:
            print("   failed:", e)
            continue
        if not n or n["name"] in seen:
            continue
        seen.add(n["name"])
        n["image"] = download(n["image_url"], n["name"]) if n["image_url"] else None
        npcs.append(n)
        time.sleep(0.3)  # be polite to Fandom

    npcs.sort(key=lambda x: x["name"].lower())
    with open(os.path.join(OUT, "npcs.json"), "w", encoding="utf-8") as f:
        json.dump(npcs, f, indent=2, ensure_ascii=False)
    with open(os.path.join(OUT, "npcs.js"), "w", encoding="utf-8") as f:
        f.write("const NPC_DATA = " + json.dumps(npcs, indent=2, ensure_ascii=False) + ";\n")
    print(f"\nDone: {len(npcs)} NPCs saved to {OUT}")


main()
