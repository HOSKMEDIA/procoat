#!/usr/bin/env python3
"""Regenerate the AI/SEO files for the ProCoat static site.

Writes: /llms.txt, /llms-full.txt, /llms-home.txt, <page>/llms.txt (missing ones),
/sitemap.xml and /robots.txt. Deletes per-page llms.txt files whose page is gone.

Pages are included only if they are indexable: self-canonical, not noindex and
not the source of a redirect in vercel.json. Business facts come from
scripts/ai-seo/business.json, so nothing in the output is invented.

Run from the repo root:  python3 scripts/ai-seo/generate.py   (needs beautifulsoup4)
Runs automatically on every push to master (.github/workflows/ai-seo-files.yml).
"""
import os, re, glob, json, subprocess, collections, html as H
from bs4 import BeautifulSoup

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
os.chdir(ROOT)
B = json.load(open("scripts/ai-seo/business.json"))
BASE = B["website"].rstrip("/")
PHONE = B["phone"]
SKIP = ("_next/", ".git/", "scripts/", "node_modules/")


def clean(t):
    return re.sub(r"\s+", " ", H.unescape(t or "")).strip()


def redirect_sources():
    try:
        return {r["source"].rstrip("/") for r in json.load(open("vercel.json")).get("redirects", []) if "has" not in r}
    except FileNotFoundError:
        return set()


def lastmod(path):
    try:
        d = subprocess.run(["git", "log", "-1", "--format=%cs", "--", path], capture_output=True, text=True).stdout.strip()
        return d or None
    except Exception:
        return None


# ---------- page discovery ----------
REDIR = redirect_sources()
PAGES = []  # dicts
for p in sorted(glob.glob("**/index.html", recursive=True)):
    if p.startswith(SKIP):
        continue
    url = "/" + p[: -len("index.html")].rstrip("/")
    url = "/" if url == "/" else url
    s = open(p, encoding="utf-8").read()
    soup = BeautifulSoup(s, "html.parser")
    can = soup.find("link", rel="canonical")
    can = (can.get("href") or "").strip() if can else ""
    if can.startswith("/"):
        can = BASE + can
    robots = soup.find("meta", attrs={"name": "robots"})
    noindex = bool(robots and "noindex" in (robots.get("content") or "").lower())
    self_can = can.rstrip("/") == (BASE + url).rstrip("/")
    indexable = self_can and not noindex and url.rstrip("/") not in REDIR
    title = clean(soup.title.get_text()) if soup.title else url
    md = soup.find("meta", attrs={"name": "description"})
    desc = clean(md.get("content")) if md else ""
    PAGES.append(dict(path=p, url=url, soup=soup, title=title, desc=desc, indexable=indexable))

IDX = [x for x in PAGES if x["indexable"]]
EXCLUDED = [x["url"] for x in PAGES if not x["indexable"]]


def kind(u):
    if u == "/":
        return "home"
    for k in ("/services/", "/service-areas/", "/blog/", "/projects/"):
        if u.startswith(k):
            return k.strip("/")
    return "main"


# ---------- page text extraction ----------
def body_md(soup):
    main = soup.select_one("div.page-sections") or soup.body
    main = BeautifulSoup(str(main), "html.parser")
    for bad in main.select("script,style,svg,noscript,nav,footer,form,[data-pc-topbanner],.widget-container"):
        bad.decompose()
    lines, seen = [], set()
    for el in main.find_all(["h1", "h2", "h3", "h4", "p", "li", "summary", "blockquote", "dd"]):
        if el.name == "li" and el.find(["p", "li"]):
            continue
        if el.name == "p" and el.find_parent(["li", "summary"]):
            continue
        t = clean(el.get_text(" "))
        if len(t) < 3 or t.lower() in ("learn more about this service", "view city page", "read article", "read more"):
            continue
        if el.name == "h1":
            continue
        line = {"h2": f"## {t}", "h3": f"### {t}", "h4": f"### {t}", "summary": f"### {t}", "li": f"- {t}"}.get(el.name, t)
        if line not in seen:
            seen.add(line)
            lines.append(line)
    h1 = main.find("h1")
    return (clean(h1.get_text(" ")) if h1 else None), lines


for x in PAGES:
    x["h1"], x["lines"] = body_md(x["soup"])
    x["h1"] = x["h1"] or x["title"].split(" | ")[0]

FACTS = [
    f"- Official name: {B['name']}",
    f"- Phone (24/7): {PHONE}",
    f"- Email: {B['email']}",
    f"- Address: {B['address']}",
    f"- Hours: {B['hours']}",
    f"- Emergency service: {B['emergency']}",
    f"- Service area: {B['service_area']}",
] + [f"- Credential: {c}" for c in B["credentials"]] + [
    f"- Insurance claims: {B['insurance']}",
    f"- Website: {BASE}/",
] + [f"- Social profile: {u}" for u in B["social"]]


# ---------- per-page llms.txt (create missing, delete orphans) ----------
def page_llms(x):
    out = [f"# {x['h1']}", ""]
    if x["desc"]:
        out += [f"> {x['desc']}", ""]
    out += [f"URL: {BASE}{x['url'] if x['url'] != '/' else '/'}", f"Business: {B['name']}, {B['address']}", f"Phone (24/7): {PHONE}", ""]
    out += [("\n" + l + "\n") if l.startswith("#") else l for l in x["lines"]]
    out += ["", "## Contact", "", f"Call {PHONE} (24/7) or visit {BASE}/contact-us", ""]
    return re.sub(r"\n{3,}", "\n\n", "\n".join(out))


created = removed = 0
for x in PAGES:
    if x["url"] == "/":
        open("llms-home.txt", "w", encoding="utf-8").write(page_llms(x))
        continue
    t = os.path.join(os.path.dirname(x["path"]), "llms.txt")
    if x["indexable"] and not os.path.exists(t):
        open(t, "w", encoding="utf-8").write(page_llms(x))
        created += 1
    if not x["indexable"] and os.path.exists(t):
        os.remove(t)
        removed += 1
for t in glob.glob("**/llms.txt", recursive=True):
    if t != "llms.txt" and not t.startswith(SKIP) and not os.path.exists(os.path.join(os.path.dirname(t), "index.html")):
        os.remove(t)
        removed += 1


def summary_url(x):
    return f"{BASE}/llms-home.txt" if x["url"] == "/" else f"{BASE}{x['url']}/llms.txt"


# ---------- /llms.txt (index, llmstxt.org format) ----------
by = collections.defaultdict(list)
for x in IDX:
    by[kind(x["url"])].append(x)
U = {x["url"]: x for x in IDX}


def link(x, label=None):
    t = label or x["title"].split(" | ")[0].split(" - ")[0]
    d = f": {x['desc']}" if x["desc"] else ""
    return f"- [{t}]({BASE}{x['url'] if x['url'] != '/' else '/'}){d}"


L = [f"# {B['name']}", "", f"> {B['description']}", "", "## Business facts", ""] + FACTS + [
    "",
    f"Every page also has a plain-text version at its URL followed by /llms.txt (homepage: {BASE}/llms-home.txt). "
    f"The complete text of the site is in {BASE}/llms-full.txt. Sitemap: {BASE}/sitemap.xml. FAQ data: {BASE}/faq.json.",
    "",
    "## Key pages",
    "",
]
for u, label in B["key_pages"]:
    if u in U:
        L.append(link(U[u], label))
L += ["", "## Insurance claim help", ""] + [link(U[u]) for u in B["insurance_pages"] if u in U]
L += ["", "## Services", ""] + [link(x) for x in by["services"] if x["url"] not in B["insurance_pages"]]
L += ["", "## Service areas", ""] + [link(x) for x in by["service-areas"]]
if by["projects"]:
    L += ["", "## Projects", ""] + [link(x) for x in by["projects"]]
L += ["", "## Optional", "", f"- [Complete site text]({BASE}/llms-full.txt): every page in one plain-text file",
      f"- [FAQ as JSON]({BASE}/faq.json): structured questions and answers"] + [link(x) for x in by["blog"] if x["url"] != "/blog"]
open("llms.txt", "w", encoding="utf-8").write("\n".join(L) + "\n")

# ---------- /llms-full.txt ----------
# drop boilerplate lines that repeat across many pages (nav blurbs, CTAs, reviews widgets)
freq = collections.Counter(l for x in IDX for l in set(x["lines"]))
LIMIT = 6


def page_block(x):
    keep = [l for l in x["lines"] if freq[l] < LIMIT or x["url"] in ("/", "/faq", "/about-us")]
    out = [f"### {x['h1']}", "", f"Source: {BASE}{x['url'] if x['url'] != '/' else '/'}"]
    if x["desc"]:
        out.append(f"Summary: {x['desc']}")
    out.append("")
    out += [re.sub(r"^#+ ", "#### ", l) for l in keep]
    return "\n".join(out)


F = [f"# {B['name']} - complete site text", "", f"> {B['description']}", "",
     "This file contains the text of every public page on the website, grouped by topic, with a link to each source page. "
     "Text that repeats on many pages (menus, calls to action, review widgets) appears only once.", "",
     "## Business facts", ""] + FACTS + [""]
order = [("Company overview", [U[u] for u in ("/", "/about-us", "/reviews", "/contact-us") if u in U]),
         ("Frequently asked questions", [U[u] for u in ("/faq",) if u in U]),
         ("Insurance claim help", [U[u] for u in B["insurance_pages"] if u in U]),
         ("Services", [x for x in by["services"] if x["url"] not in B["insurance_pages"]]),
         ("Service areas", by["service-areas"]),
         ("Projects and gallery", [U[u] for u in ("/gallery",) if u in U] + by["projects"]),
         ("Guides and articles", [x for x in by["blog"]])]
used = set()
for name, xs in order:
    xs = [x for x in xs if x["url"] not in used]
    if not xs:
        continue
    F += [f"## {name}", ""]
    for x in xs:
        used.add(x["url"])
        F += [page_block(x), ""]
rest = [x for x in IDX if x["url"] not in used]
if rest:
    F += ["## Other pages", ""] + [page_block(x) + "\n" for x in rest]
open("llms-full.txt", "w", encoding="utf-8").write(re.sub(r"\n{3,}", "\n\n", "\n".join(F)) + "\n")

# ---------- page head: advertise plain-text version ----------
for x in PAGES:
    s = open(x["path"], encoding="utf-8").read()
    if not x["indexable"] and x["url"] != "/":
        s2 = re.sub(r'<link rel="alternate" type="text/plain" title="LLM summary" href="[^"]*">\s*', "", s)
        if s2 != s:
            open(x["path"], "w", encoding="utf-8").write(s2)
        continue
    href = summary_url(x).replace(BASE, "")
    if 'title="LLM summary"' not in s:
        s = s.replace("</head>", f'<link rel="alternate" type="text/plain" title="LLM summary" href="{href}"></head>', 1)
        open(x["path"], "w", encoding="utf-8").write(s)

# ---------- sitemap.xml ----------
sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
for x in IDX:
    loc = BASE + ("/" if x["url"] == "/" else x["url"])
    lm = lastmod(x["path"])
    sm += ["  <url>", f"    <loc>{loc}</loc>"] + ([f"    <lastmod>{lm}</lastmod>"] if lm else []) + ["  </url>"]
sm.append("</urlset>")
open("sitemap.xml", "w", encoding="utf-8").write("\n".join(sm) + "\n")

# ---------- robots.txt ----------
GROUPS = [
    ("Search engines", ["Googlebot", "Bingbot", "Applebot", "DuckDuckBot"]),
    ("AI search indexing (decides whether the site can appear in AI search answers)", ["OAI-SearchBot", "Claude-SearchBot", "PerplexityBot"]),
    ("AI user-requested retrieval (a person asked an assistant to read a page)", ["ChatGPT-User", "Claude-User", "Perplexity-User"]),
    ("AI model training (allowed by owner decision; change Allow to Disallow to opt out of training only)",
     ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot"]),
]
R = ["# robots.txt for procoatconstructionllc.com", "# Every crawler may read the whole site. Nothing is blocked.", "",
     "User-agent: *", "Allow: /", ""]
for label, agents in GROUPS:
    R += [f"# {label}"] + [f"User-agent: {a}" for a in agents] + ["Allow: /", ""]
R += [f"Sitemap: {BASE}/sitemap.xml", "", f"# Plain-text guide for AI assistants: {BASE}/llms.txt",
      f"# Complete site text: {BASE}/llms-full.txt", ""]
open("robots.txt", "w", encoding="utf-8").write("\n".join(R))

print(f"indexable pages: {len(IDX)}  excluded: {len(EXCLUDED)} {EXCLUDED}")
print(f"per-page llms created: {created}  removed: {removed}")
print(f"llms.txt {os.path.getsize('llms.txt')//1024}KB  llms-full.txt {os.path.getsize('llms-full.txt')//1024}KB  sitemap urls: {len(IDX)}")
