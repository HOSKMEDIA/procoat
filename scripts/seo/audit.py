#!/usr/bin/env python3
"""Page-by-page SEO audit of the static site (no network). Writes seo/SEO-AUDIT-DATA.json.
Exit code 1 when a critical issue is found (used as a QA gate in CI)."""
import os, re, glob, json, collections, html as H
from bs4 import BeautifulSoup
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")); os.chdir(ROOT)
BASE = "https://www.procoatconstructionllc.com"
red = {r["source"].rstrip("/") for r in json.load(open("vercel.json")).get("redirects", []) if "has" not in r} if os.path.exists("vercel.json") else set()
def clean(t): return re.sub(r"\s+", " ", H.unescape(t or "")).strip()
P = []
for f in sorted(glob.glob("**/index.html", recursive=True)):
    if f.startswith(("_next/", "scripts/", ".git/")): continue
    url = ("/" + os.path.dirname(f)) if os.path.dirname(f) else "/"
    s = open(f, encoding="utf-8").read(); soup = BeautifulSoup(s, "html.parser")
    can = soup.find("link", rel="canonical"); can = can.get("href", "") if can else ""
    rob = soup.find("meta", attrs={"name": "robots"}); noindex = bool(rob and "noindex" in rob.get("content", ""))
    idx = can.rstrip("/") == (BASE + url).rstrip("/") and not noindex and url.rstrip("/") not in red
    title = clean(soup.title.get_text()) if soup.title else ""
    md = soup.find("meta", attrs={"name": "description"}); desc = clean(md.get("content")) if md else ""
    main = soup.select_one("div.page-sections") or soup.body
    heads = [(int(h.name[1]), clean(h.get_text(" "))) for h in main.find_all(re.compile(r"^h[1-6]$")) if not h.find_parent(["footer", "nav"])]
    h1 = [t for l, t in heads if l == 1]
    jumps = [f"h{a}->h{b}" for (a, _), (b, _) in zip(heads, heads[1:]) if b > a + 1]
    empty_h = [f"h{l}" for l, t in heads if not t]
    text = clean(" ".join(x.get_text(" ") for x in main.find_all(["p", "li", "h2", "h3", "dd", "summary"]) if not x.find_parent(["footer", "nav", "form"])))
    words = len(text.split())
    imgs = soup.find_all("img"); noalt = [i.get("src", "")[:80] for i in imgs if i.get("alt") is None or not i.get("alt").strip()]
    nodim = sum(1 for i in imgs if not (i.get("width") and i.get("height")))
    links = [a.get("href", "") for a in soup.find_all("a")]
    ld_ok, ld_types = True, []
    for sc in soup.find_all("script", type="application/ld+json"):
        try:
            d = json.loads(sc.string or "")
            for n in (d.get("@graph") or [d]) if isinstance(d, dict) else d: ld_types.append(n.get("@type"))
        except Exception: ld_ok = False
    P.append(dict(url=url, file=f, indexable=idx, canonical=can, title=title, tlen=len(title), desc=desc, dlen=len(desc),
                  h1=h1, jumps=sorted(set(jumps)), empty_headings=empty_h, words=words, images=len(imgs), noalt=noalt, nodim=nodim,
                  links=links, ld_ok=ld_ok, ld_types=ld_types, text=text[:20000]))
I = [p for p in P if p["indexable"]]
tc = collections.Counter(p["title"].lower() for p in I); dc = collections.Counter(p["desc"].lower() for p in I)
inb = collections.Counter()
paths = {p["url"] for p in P}
for p in P:
    for a in set(p["links"]):
        a = a.replace(BASE, "").split("#")[0].split("?")[0].rstrip("/") or "/"
        if a.startswith("/") and a != p["url"]: inb[a] += 1
crit = 0
for p in P:
    iss = []
    if not p["indexable"]: p["issues"] = ["not indexable (redirect, noindex or non-self canonical)"]; continue
    if not p["title"]: iss.append("CRITICAL missing title"); crit += 1
    elif tc[p["title"].lower()] > 1: iss.append("duplicate title")
    if p["tlen"] > 65: iss.append(f"long title ({p['tlen']})")
    if p["tlen"] and p["tlen"] < 25: iss.append(f"short title ({p['tlen']})")
    if not p["desc"]: iss.append("missing meta description")
    elif dc[p["desc"].lower()] > 1: iss.append("duplicate meta description")
    elif p["dlen"] > 165: iss.append(f"long meta description ({p['dlen']})")
    elif p["dlen"] < 70: iss.append(f"short meta description ({p['dlen']})")
    if len(p["h1"]) != 1: iss.append(f"CRITICAL {len(p['h1'])} h1 headings"); crit += 1
    if p["jumps"]: iss.append("heading level skipped: " + ", ".join(p["jumps"]))
    if p["empty_headings"]: iss.append(f"{len(p['empty_headings'])} empty headings")
    if p["words"] < 300: iss.append(f"thin content ({p['words']} words)")
    if p["noalt"]: iss.append(f"{len(p['noalt'])} images missing alt")
    if not p["ld_ok"]: iss.append("CRITICAL invalid JSON-LD"); crit += 1
    if inb[p["url"]] == 0 and p["url"] != "/": iss.append("orphan (no internal links)")
    elif inb[p["url"]] < 3 and p["url"] != "/": iss.append(f"few internal links ({inb[p['url']]})")
    for a in set(p["links"]):
        b = a.replace(BASE, "").split("#")[0].split("?")[0]
        if b.startswith("/") and not b.startswith("//"):
            b2 = b.rstrip("/") or "/"
            if "." in b2.split("/")[-1]:
                if not os.path.exists(b2.lstrip("/")) and b2 not in red: iss.append(f"broken link {b}")
            elif b2 not in paths and b2 not in red: iss.append(f"CRITICAL broken link {b}"); crit += 1
    p["issues"] = iss; p["inbound"] = inb[p["url"]]
os.makedirs("seo", exist_ok=True)
json.dump(dict(pages=[{k: v for k, v in p.items() if k not in ("links", "text")} for p in P]), open("seo/SEO-AUDIT-DATA.json", "w"), indent=1)
summary = collections.Counter(re.sub(r"\s*\(.*|: .*| /.*", "", i).replace("CRITICAL ", "") for p in I for i in p["issues"])
print(f"pages {len(P)} indexable {len(I)} critical {crit}")
for k, v in summary.most_common(): print(f"  {v:4} {k}")
import sys; sys.exit(1 if crit else 0)
