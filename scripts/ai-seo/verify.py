#!/usr/bin/env python3
"""Live production check of the AI/SEO files and key pages with real curl requests.

Writes reports/ai-seo-report.md and reports/ai-seo-report.json. Exit code 1 if a check fails.
A spoofed user-agent is not the real crawler (real crawlers come from their own IP ranges),
so this shows how the site answers each user-agent string, not how the CDN treats verified bots.
"""
import subprocess, json, os, hashlib, datetime, sys

APEX = "https://procoatconstructionllc.com"  # Vercel redirects this to www
SITE = "https://www.procoatconstructionllc.com"  # primary domain
UAS = {
    "Chrome browser": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    "Googlebot": "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
    "Bingbot": "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)",
    "Applebot": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15 (Applebot/0.1; +http://www.apple.com/go/applebot)",
    "OAI-SearchBot": "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.3; +https://openai.com/searchbot",
    "ChatGPT-User": "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot",
    "GPTBot": "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.3; +https://openai.com/gptbot",
    "ClaudeBot": "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)",
    "Claude-SearchBot": "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Claude-SearchBot/1.0; +https://www.anthropic.com)",
    "Claude-User": "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Claude-User/1.0; +Claude-User@anthropic.com)",
    "PerplexityBot": "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)",
    "Perplexity-User": "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Perplexity-User/1.0; +https://perplexity.ai/perplexity-user)",
}
FILES = {  # path: (expected content-type prefix, body must start with)
    "/llms.txt": ("text/plain", "# ProCoat"),
    "/llms-full.txt": ("text/plain", "# ProCoat"),
    "/robots.txt": ("text/plain", "# robots.txt"),
    "/sitemap.xml": ("application/xml", "<?xml"),
    "/faq.json": ("application/json", "{"),
    "/llms-home.txt": ("text/plain", "# "),
    "/services/water-damage-insurance-claim-assistance/llms.txt": ("text/plain", "# "),
}
PAGES = ["/", "/about-us", "/contact-us", "/faq", "/services/247-emergency-water-damage-restoration",
         "/service-areas/vancouver-wa", "/service-areas/camas-wa", "/gallery", "/blog"]
REDIRECTS = {  # start url: expected final url
    APEX + "/llms.txt": SITE + "/llms.txt",
    APEX + "/": SITE + "/",
    SITE + "/service-areas/water-damage-restoration-camas-wa": SITE + "/service-areas/camas-wa",
    SITE + "/sitemap": SITE + "/sitemap.xml",
}


def curl(url, ua, follow):
    args = ["curl", "-sS", "--compressed", "--max-time", "30", "-A", ua, "-D", "/tmp/h", "-o", "/tmp/b",
            "-w", "%{http_code}|%{content_type}|%{num_redirects}|%{url_effective}"]
    if follow:
        args.append("-L")
    r = subprocess.run(args + [url], capture_output=True, text=True)
    code, ctype, nred, eff = (r.stdout.split("|") + ["", "", "", ""])[:4]
    heads = {}
    try:
        for line in open("/tmp/h", encoding="latin-1"):
            if ":" in line:
                k, v = line.split(":", 1)
                heads[k.strip().lower()] = v.strip()
    except FileNotFoundError:
        pass
    body = open("/tmp/b", "rb").read() if os.path.exists("/tmp/b") else b""
    return dict(url=url, status=code, ctype=ctype, redirects=int(nred or 0), final=eff, bytes=len(body),
                head=body[:60].decode("utf-8", "replace").replace("\n", " "), sha=hashlib.sha256(body).hexdigest(),
                mitigated=heads.get("x-vercel-mitigated", ""), xrobots=heads.get("x-robots-tag", ""),
                server=heads.get("server", ""), cache=heads.get("x-vercel-cache", ""), err=r.stderr.strip()[:120])


rows, fails = [], []


def record(r, issues):
    r["issues"] = issues
    rows.append(r)
    if issues:
        fails.append(r)


for path, (ct, start) in FILES.items():
    local_path = path.lstrip("/")
    local = open(local_path, "rb").read() if os.path.exists(local_path) else None
    for name, ua in UAS.items():
        r = curl(SITE + path, ua, follow=False)
        r.update(kind="file", agent=name)
        issues = []
        if r["status"] != "200": issues.append(f"status {r['status']}")
        if not r["ctype"].startswith(ct): issues.append(f"content-type {r['ctype']}")
        if "charset=utf-8" not in r["ctype"].lower(): issues.append("no utf-8 charset")
        if not r["head"].lstrip().startswith(start): issues.append("unexpected body")
        if r["head"].lstrip().lower().startswith(("<!doctype html", "<html")): issues.append("HTML fallback page")
        if r["mitigated"]: issues.append(f"bot protection: {r['mitigated']}")
        if r["xrobots"]: issues.append(f"x-robots-tag {r['xrobots']}")
        if local is not None and r["sha"] != hashlib.sha256(local).hexdigest():
            issues.append("live file differs from repo")
        record(r, issues)

for path in PAGES:
    for name in ("Chrome browser", "Googlebot", "OAI-SearchBot", "ChatGPT-User", "Claude-User", "PerplexityBot"):
        r = curl(SITE + path, UAS[name], follow=False)
        r.update(kind="page", agent=name)
        issues = []
        if r["status"] != "200": issues.append(f"status {r['status']}")
        if not r["ctype"].startswith("text/html"): issues.append(f"content-type {r['ctype']}")
        if r["mitigated"]: issues.append(f"bot protection: {r['mitigated']}")
        if r["xrobots"]: issues.append(f"x-robots-tag {r['xrobots']}")
        record(r, issues)

for url, want in REDIRECTS.items():
    for name in ("Chrome browser", "GPTBot", "Claude-User"):
        r = curl(url, UAS[name], follow=True)
        r.update(kind="redirect", agent=name)
        issues = []
        if r["status"] != "200": issues.append(f"final status {r['status']}")
        if r["final"].rstrip("/") != want.rstrip("/"): issues.append(f"ended at {r['final']}")
        if r["redirects"] > 1: issues.append(f"{r['redirects']} redirects (chain)")
        record(r, issues)

now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
sha = os.environ.get("GITHUB_SHA", "")[:7]
os.makedirs("reports", exist_ok=True)
json.dump(dict(time=now, commit=sha, rows=rows), open("reports/ai-seo-report.json", "w"), indent=1)
M = ["# AI SEO live check", "", f"Run: {now}  Commit: {sha}  Checks: {len(rows)}  Failures: {len(fails)}", "",
     "| Kind | URL | User-agent | Status | Content-Type | Redirects | Final URL | Bytes | Vercel cache | Issues |",
     "|---|---|---|---|---|---|---|---|---|---|"]
for r in rows:
    M.append(f"| {r['kind']} | {r['url']} | {r['agent']} | {r['status']} | {r['ctype']} | {r['redirects']} | "
             f"{r['final']} | {r['bytes']} | {r['cache']} | {'; '.join(r['issues']) or 'OK'} |")
open("reports/ai-seo-report.md", "w").write("\n".join(M) + "\n")
print("\n".join(M[:3]))
for r in fails:
    print("FAIL", r["kind"], r["url"], r["agent"], r["issues"])
sys.exit(1 if fails else 0)
