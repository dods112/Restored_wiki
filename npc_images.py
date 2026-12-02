import json, os, re, subprocess, time
from urllib.parse import urlparse
import requests

WIKI = "https://helmet-heroes.fandom.com"
API = WIKI + "/api.php"
OUT = os.path.join("helmet_heroes_by_category", "NPCs")
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
S = requests.Session()
S.headers.update({
    "User-Agent": UA,
    "Accept": "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
    "Referer": WIKI + "/",
})
BAD = ("icon", "coin", "logo", "favicon", "site-")
MAGIC = (b"\x89PNG", b"GIF8", b"RIFF", b"\xff\xd8\xff")


def api(**p):
    p["format"] = "json"
    r = S.get(API, params=p, timeout=30)
    r.raise_for_status()
    return r.json()


def safe(name):
    return re.sub(r'[<>:"/\\|?*]', "_", name).strip()


def file_url(file_title):
    d = api(action="query", titles=file_title, prop="imageinfo", iiprop="url")
    for p in d["query"]["pages"].values():
        if "imageinfo" in p:
            return p["imageinfo"][0]["url"]
    return None


def find_image(title):
    d = api(action="query", titles=title, prop="pageimages", piprop="original", redirects=1)
    for p in d["query"]["pages"].values():
        if "original" in p:
            return p["original"]["source"]
    d = api(action="query", titles=title, prop="images", imlimit=50, redirects=1)
    files = []
    for p in d["query"]["pages"].values():
        files += [i["title"] for i in p.get("images", [])]
    files = [f for f in files if not any(b in f.lower() for b in BAD)]
    key = title.lower().replace(" ", "").replace("-", "")
    files.sort(key=lambda f: key not in f.lower().replace(" ", "").replace("_", "").replace("-", ""))
    for f in files[:3]:
        u = file_url(f)
        if u:
            return u
    return None


def is_image(b):
    return any(b.startswith(m) for m in MAGIC)


def download(url, base):
    clean = url.split("?")[0]
    ext = os.path.splitext(urlparse(clean).path.replace("/revision/latest", ""))[1].lower()
    if ext not in (".png", ".jpg", ".jpeg", ".gif", ".webp"):
        ext = ".png"
    fn = safe(base) + ext
    dest = os.path.join(OUT, fn)
    urls = [url, clean, clean + "?format=original"]
    last = "unknown"

    for u in urls:
        try:
            r = S.get(u, timeout=30)
            if r.status_code == 200 and is_image(r.content):
                with open(dest, "wb") as f:
                    f.write(r.content)
                return fn
            last = "status %s" % r.status_code
        except Exception as e:
            last = str(e)
        time.sleep(0.4)

    # fallback: Windows built-in curl.exe
    for u in urls:
        try:
            subprocess.run(
                ["curl.exe", "-s", "-f", "-L", "-A", UA, "-e", WIKI + "/", "-o", dest, u],
                check=True, timeout=60)
            with open(dest, "rb") as f:
                if is_image(f.read(8)):
                    return fn
            os.remove(dest)
        except Exception as e:
            last = "curl: %s" % e
    raise RuntimeError(last)


def save(npcs):
    with open(os.path.join(OUT, "npcs.json"), "w", encoding="utf-8") as f:
        json.dump(npcs, f, indent=2, ensure_ascii=False)
    with open(os.path.join(OUT, "npcs.js"), "w", encoding="utf-8") as f:
        f.write("const NPC_DATA = " + json.dumps(npcs, indent=2, ensure_ascii=False) + ";\n")


def main():
    npcs = json.load(open(os.path.join(OUT, "npcs.json"), encoding="utf-8"))
    got = 0
    try:
        for i, n in enumerate(npcs, 1):
            name = n["name"]
            if n.get("image") and os.path.exists(os.path.join(OUT, n["image"])):
                continue
            try:
                url = find_image(name)
                if not url:
                    print("[%d/%d] %s: no image on wiki" % (i, len(npcs), name))
                    continue
                n["image_url"] = url
                n["image"] = download(url, name)
                got += 1
                print("[%d/%d] %s: %s" % (i, len(npcs), name, n["image"]))
            except Exception as e:
                print("[%d/%d] %s: failed (%s)" % (i, len(npcs), name, e))
            time.sleep(0.3)
    finally:
        save(npcs)
    print("\nDownloaded %d images into %s" % (got, OUT))


main()
