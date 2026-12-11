# SEO Audit - procoatconstructionllc.com

Last run: 2026-12-11. Regenerate the data with `python3 scripts/seo/audit.py` (writes `seo/SEO-AUDIT-DATA.json`). Keyword map: `seo/KEYWORD-MAP.csv`.

## Summary

- Pages audited: 210 HTML pages, 188 indexable (self-canonical, not noindex, not redirected)
- Canonical host: https://www.procoatconstructionllc.com (Vercel primary domain; apex 308-redirects to it)
- Titles rewritten: 188 pages (brand suffix shortened to `| ProCoat`, city added to service pages, emojis and duplicate titles removed)
- Meta descriptions over 160 characters trimmed at a sentence or word boundary
- Images: 935 on indexable pages, 0 missing alt text, 228 without explicit width/height
- Structured data: one organization entity `https://www.procoatconstructionllc.com/#organization` on every page (was two different @ids), 24/7 opening hours, sameAs = Facebook, Instagram, Yelp, BBB (the profiles linked in the site footer), WebSite node on the homepage. All JSON-LD parses.

## Fixed in this pass

- Redirect loop caused by a www-to-apex rule fighting Vercel's apex-to-www domain redirect (site was unreachable ~10 minutes; rule removed and all canonicals moved to www)
- Canonical, og:url, JSON-LD, sitemap, robots.txt and llms files all point at the www host
- 20 duplicate city pages (`/service-areas/water-damage-restoration-<city>`) 301-redirect to `/service-areas/<city>`
- 16 links to project pages that never existed now go to /gallery; 3 broken service links inside blog posts fixed
- FAQ answers on 20 older pages are now in the HTML (were only in JSON-LD, so invisible without JavaScript)
- Heading structure: 111 pages skipped from h1 to h3; fixed on 108 (service detail headers h3->h2, blog call-to-action box no longer marked as a heading); 6 empty h3 tags removed; one h1 on home, gallery, projects, blog
- Brand name standardized to 'ProCoat' (332 files had 'Procoat')
- Internal links: 84 contextual 'Related guides' links from 27 city/service pages to matching blog posts; 'Nearby communities' links on 12 city pages to 15 newer city pages; 23 city-targeted blog posts now link to their city page; 11 newer services added to the footer
- Thank-you page set to noindex; broken Google logo and stylesheet references fixed

## Keyword cannibalization (needs Search Console data before URL changes)

These pages target the same service and city. Each blog post now links to the main page, but the clean fix is to merge the thin posts into the city page and 301-redirect them. Do that only after checking clicks/impressions in Search Console so no ranking page is removed.

- **water damage restoration | Vancouver, WA**: /blog/247-emergency-water-damage-restoration-vancouver-wa, /blog/emergency-water-damage-vancouver-wa, /blog/water-damage-restoration-faq-vancouver-wa, /, /service-areas/vancouver-wa
- **water damage restoration | Washougal, WA**: /blog/247-water-damage-restoration-washougal-wa, /blog/camas-washougal-water-damage-restoration-services, /blog/emergency-water-damage-services-washougal-wa, /blog/water-damage-restoration-washougal-wa-emergency-services, /service-areas/washougal-wa
- **water damage restoration | Battle Ground, WA**: /blog/emergency-water-damage-restoration-battle-ground-wa, /blog/water-damage-restoration-battle-ground-wa, /service-areas/battle-ground-wa
- **water damage restoration | **: /blog/emergency-water-damage-restoration-near-me, /blog/water-damage-restoration-services-near-me, /service-areas
- **water damage restoration | Longview, WA**: /blog/water-damage-restoration-faq-longview-wa, /blog/water-damage-restoration-longview-wa, /service-areas/longview-wa
- **water damage restoration | Woodland, WA**: /blog/water-damage-restoration-woodland-24-7-emergency, /blog/water-damage-restoration-woodland-wa, /service-areas/woodland-wa
- **water damage restoration | Camas, WA**: /blog/emergency-hose-bib-leak-repair-camas-wa, /service-areas/camas-wa
- **water damage restoration | Brush Prairie, WA**: /blog/water-damage-restoration-brush-prairie-wa, /service-areas/brush-prairie-wa
- **water damage restoration | Ridgefield, WA**: /blog/water-damage-restoration-faqs-ridgefield-wa, /service-areas/ridgefield-wa
- **water damage restoration | Hazel Dell, WA**: /blog/water-damage-restoration-hazel-dell-wa, /service-areas/hazel-dell-wa
- **water damage restoration | Hockinson, WA**: /blog/water-damage-restoration-hockinson-wa-answers-homeowners, /service-areas/hockinson-wa
- **water damage restoration | Kalama, WA**: /blog/water-damage-restoration-kalama-wa, /service-areas/kalama-wa
- **water damage restoration | Kelso, WA**: /blog/water-damage-restoration-kelso-wa, /service-areas/kelso-wa
- **water damage restoration | La Center, WA**: /blog/water-damage-restoration-la-center-wa-guide, /service-areas/la-center-wa
- **water damage restoration | Portland, OR**: /blog/water-damage-restoration-portland-or-guide, /service-areas/portland-or
- **water damage restoration | Salmon Creek, WA**: /blog/water-damage-restoration-salmon-creek-wa, /service-areas/salmon-creek-wa

## Remaining issues by priority

### Critical
- None found by the automated audit (0 broken links, 0 missing titles/h1, 0 invalid JSON-LD).

### High

- Connect Google Search Console and share access: needed to see indexed pages, Google-selected canonicals, crawl errors and which pages already get traffic before merging duplicate blog posts
- Confirm Google Business Profile details match the site exactly: name, address 1719 SE Blairmont Dr, phone (360) 910-6249, hours 24/7, primary category, website URL (use https://www.procoatconstructionllc.com/ with a UTM tag)
- Provide the Oregon CCB license number (site says licensed in Oregon; only the WA number #PROCOCR781DM is published)
- Merge the 16 thin blog posts (under 300 words) listed below into stronger pages or expand them with real job details
- Analytics: no Google Analytics 4 / Tag Manager tag was found in the page HTML. Confirm whether tracking is installed elsewhere; if not, add GA4 with call-click and form-submit events

Thin pages: `/blog/camas-flood-damage-cleanup-structural-drying-services` (235 words), `/blog/ceiling-water-leak-prevention-tips` (196 words), `/blog/emergency-water-damage-restoration-hazel-dell-wa` (147 words), `/blog/emergency-water-damage-restoration-washougal` (257 words), `/blog/felida-wa-water-damage-cleanup` (176 words), `/blog/fisher-landing-water-damage-restoration` (265 words), `/blog/house-flooded-action-plan` (212 words), `/blog/kelso-wa-water-damage-cleanup-flood-restoration` (209 words), `/blog/la-center-water-damage-repair-fast-recovery` (140 words), `/blog/stop-water-damage-now-call-for-help` (203 words), `/blog/vancouver-wa-water-damage-restoration` (228 words), `/blog/water-damage-restoration-vancouver-wa` (221 words), `/blog/water-damage-services-salmon-creek` (222 words), `/contact-us` (154 words), `/gallery` (26 words), `/reviews` (0 words)

### Medium

- Real project case studies: the 16 old project URLs never had pages. Write up 5-10 real jobs (city, damage type, what was done, timeline, before/after photos, no customer addresses)
- About page E-E-A-T: owner name and photo, team, years in business, IICRC certifications if held (the site currently says 'IICRC-aligned', not certified), insurance carrier/bonding details
- AggregateRating (5.0 from 76 reviews) is on 209 pages. Confirm it matches the Google profile and keep it current; Google does not show stars for a business's own reviews of itself, so it adds little
- 228 images have no width/height attributes (layout shift risk); convert large JPEG/PNG photos to WebP/AVIF
- Run PageSpeed Insights on the homepage, a service page and a city page for real Core Web Vitals (could not be run from this environment)
- 70 pages have fewer than 3 internal links pointing to them (mostly older blog posts)

### Low

- 3 hub pages (/blog, /contact-us, /service-areas) jump from h1 to h3
- 4 titles are 66-67 characters (fine, but may truncate on mobile)
- /projects duplicates /gallery (canonical already points to /gallery); consider redirecting /projects to /gallery and updating the nav link
- Fire/smoke damage and mold remediation pages: only create them if ProCoat actually offers these services

## Automated QA

- `scripts/seo/audit.py` runs on every push (GitHub Actions) and fails on critical issues: missing title or h1, invalid JSON-LD, broken internal links.
- `scripts/ai-seo/verify.py` runs after every deploy and weekly: real curl requests to the live site with browser and AI-crawler user-agents. Report: branch `ai-seo-reports`.
- `scripts/ai-seo/generate.py` rebuilds llms.txt, llms-full.txt, per-page llms.txt, sitemap.xml and robots.txt on every push.

## Page-by-page

| URL | Title length | Meta length | Words | Inbound links | Issues |
|---|---|---|---|---|---|
| /about-us | 56 | 154 | 4487 | 208 | OK |
| /blog/247-emergency-water-damage-restoration-sw-wa-portland | 39 | 149 | 672 | 3 | OK |
| /blog/247-emergency-water-damage-restoration-vancouver-wa | 56 | 108 | 469 | 3 | OK |
| /blog/247-water-damage-restoration-washougal-wa | 51 | 109 | 495 | 7 | OK |
| /blog/burst-pipe-water-damage-cleanup-washougal | 46 | 126 | 303 | 3 | OK |
| /blog/burst-pipe-water-damage-vancouver-wa | 46 | 124 | 687 | 3 | OK |
| /blog/camas-flood-damage-cleanup-structural-drying-services | 58 | 144 | 235 | 3 | thin content (235 words) |
| /blog/camas-wa-water-damage-cleanup-24-7-trust | 59 | 151 | 467 | 6 | OK |
| /blog/camas-washougal-water-damage-restoration-services | 58 | 124 | 855 | 2 | few internal links (2) |
| /blog/can-i-choose-my-own-water-damage-restoration-company | 63 | 108 | 657 | 1 | few internal links (1) |
| /blog/ceiling-water-leak-prevention-tips | 56 | 140 | 196 | 2 | thin content (196 words); few internal links (2) |
| /blog/clark-county-wa-water-damage-restoration-faqs | 57 | 146 | 1009 | 1 | few internal links (1) |
| /blog/clark-county-water-damage-restoration-services | 56 | 128 | 788 | 1 | few internal links (1) |
| /blog/condo-water-damage-who-pays-washington | 53 | 152 | 765 | 1 | few internal links (1) |
| /blog/cowlitz-county-wa-water-damage-restoration | 45 | 145 | 546 | 1 | few internal links (1) |
| /blog/crawl-space-flooding-water-damage-cleanup-services | 62 | 155 | 590 | 2 | few internal links (2) |
| /blog/crawl-space-water-leak-signs | 67 | 92 | 736 | 2 | long title (67); few internal links (2) |
| /blog/does-homeowners-insurance-cover-burst-pipes-washington | 65 | 155 | 877 | 4 | OK |
| /blog/does-insurance-cover-water-damage-vancouver-wa | 60 | 154 | 623 | 3 | OK |
| /blog/does-procoat-help-with-water-damage-insurance-claims | 63 | 157 | 842 | 2 | few internal links (2) |
| /blog/emergency-ceiling-water-damage-repair-vancouver-portland | 56 | 158 | 837 | 5 | OK |
| /blog/emergency-hose-bib-leak-repair-camas-wa | 53 | 144 | 764 | 3 | OK |
| /blog/emergency-water-damage-kelso-wa-insurance-dryout-cleanup | 49 | 114 | 592 | 3 | OK |
| /blog/emergency-water-damage-restoration-battle-ground-wa | 57 | 120 | 641 | 3 | OK |
| /blog/emergency-water-damage-restoration-fishers-landing-wa | 54 | 150 | 716 | 3 | OK |
| /blog/emergency-water-damage-restoration-guide | 50 | 140 | 721 | 2 | few internal links (2) |
| /blog/emergency-water-damage-restoration-hazel-dell-wa | 55 | 141 | 147 | 2 | thin content (147 words); few internal links (2) |
| /blog/emergency-water-damage-restoration-hokinson-wa | 54 | 152 | 643 | 1 | few internal links (1) |
| /blog/emergency-water-damage-restoration-near-me | 52 | 123 | 1180 | 7 | OK |
| /blog/emergency-water-damage-restoration-orchards-wa | 52 | 138 | 583 | 2 | few internal links (2) |
| /blog/emergency-water-damage-restoration-salmon-creek-wa | 57 | 136 | 604 | 2 | few internal links (2) |
| /blog/emergency-water-damage-restoration-services | 53 | 147 | 446 | 1 | few internal links (1) |
| /blog/emergency-water-damage-restoration-vancouver-wa | 52 | 126 | 599 | 2 | few internal links (2) |
| /blog/emergency-water-damage-restoration-washougal-wa | 59 | 129 | 1173 | 2 | few internal links (2) |
| /blog/emergency-water-damage-restoration-washougal | 50 | 152 | 257 | 2 | thin content (257 words); few internal links (2) |
| /blog/emergency-water-damage-services-washougal-wa | 58 | 143 | 665 | 2 | few internal links (2) |
| /blog/emergency-water-damage-vancouver-wa-cleanup | 54 | 115 | 697 | 2 | few internal links (2) |
| /blog/emergency-water-damage-vancouver-wa | 62 | 144 | 668 | 2 | few internal links (2) |
| /blog/emergency-water-removal-battle-ground-wa | 55 | 153 | 1083 | 2 | few internal links (2) |
| /blog/emergency-water-removal-longview-wa | 45 | 141 | 516 | 7 | OK |
| /blog/emergency-water-removal-woodland-wa | 45 | 137 | 625 | 2 | few internal links (2) |
| /blog/felida-wa-water-damage-cleanup | 51 | 146 | 176 | 2 | thin content (176 words); few internal links (2) |
| /blog/felida-wa-water-damage-restoration-flood-cleanup | 44 | 147 | 393 | 3 | OK |
| /blog/first-24-hours-after-water-damage-insurance-checklist | 64 | 149 | 749 | 2 | few internal links (2) |
| /blog/fisher-landing-water-damage-restoration | 49 | 148 | 265 | 2 | thin content (265 words); few internal links (2) |
| /blog/flood-cleanup-vancouver-wa-emergency-services | 36 | 151 | 431 | 3 | OK |
| /blog/flood-vs-water-damage-insurance-clark-county | 57 | 153 | 716 | 3 | OK |
| /blog/free-water-damage-inspection-24-7-response | 54 | 141 | 909 | 1 | few internal links (1) |
| /blog/hazel-dell-wa-water-damage-cleanup-fast-response | 58 | 150 | 592 | 2 | few internal links (2) |
| /blog/hidden-water-damage-warning-signs-homeowners | 49 | 130 | 784 | 2 | few internal links (2) |
| /blog/house-flooded-action-plan | 46 | 109 | 212 | 2 | thin content (212 words); few internal links (2) |
| /blog | 67 | 102 | 2438 | 209 | long title (67); heading level skipped: h1->h3 |
| /blog/kelso-wa-water-damage-cleanup-flood-restoration | 46 | 138 | 209 | 3 | thin content (209 words) |
| /blog/la-center-water-damage-repair-fast-recovery | 54 | 134 | 140 | 2 | thin content (140 words); few internal links (2) |
| /blog/post-flood-steps-homeowners-vancouver-wa | 54 | 105 | 922 | 2 | few internal links (2) |
| /blog/prevent-water-damage-essential-tips | 49 | 117 | 805 | 1 | few internal links (1) |
| /blog/rapid-appliance-leak-cleanup-water-restoration | 58 | 139 | 604 | 7 | OK |
| /blog/roof-leak-water-damage-restoration-vancouver-wa | 57 | 160 | 1250 | 3 | OK |
| /blog/salmon-creek-water-damage-restoration-flood-cleanup | 50 | 153 | 366 | 2 | few internal links (2) |
| /blog/sewage-backup-cleanup-vancouver-wa-portland | 44 | 157 | 1028 | 2 | few internal links (2) |
| /blog/sewage-backup-cleanup-vancouver-wa | 62 | 157 | 1044 | 2 | few internal links (2) |
| /blog/stop-water-damage-now-call-for-help | 57 | 117 | 203 | 1 | thin content (203 words); few internal links (1) |
| /blog/sudden-vs-gradual-water-damage-insurance | 64 | 160 | 711 | 4 | OK |
| /blog/toilet-overflow-cleanup-camas-wa | 55 | 158 | 798 | 2 | few internal links (2) |
| /blog/toilet-overflow-cleanup-clark-county-wa | 50 | 128 | 421 | 1 | few internal links (1) |
| /blog/vancouver-wa-water-damage-restoration | 47 | 152 | 228 | 1 | thin content (228 words); few internal links (1) |
| /blog/washougal-wa-water-damage-cleanup | 47 | 157 | 301 | 1 | few internal links (1) |
| /blog/water-damage-burst-pipe-restoration-wa | 45 | 148 | 899 | 2 | few internal links (2) |
| /blog/water-damage-claim-denied-what-to-do-washington-oregon | 63 | 154 | 801 | 2 | few internal links (2) |
| /blog/water-damage-cleanup-kelso-wa-emergency-response | 39 | 152 | 563 | 2 | few internal links (2) |
| /blog/water-damage-felida-wa-crawl-space-burst-pipe | 48 | 145 | 608 | 3 | OK |
| /blog/water-damage-insurance-claim-guide-vancouver-wa-2026 | 56 | 153 | 1124 | 4 | OK |
| /blog/water-damage-insurance-claim-portland-oregon-2026 | 65 | 156 | 803 | 3 | OK |
| /blog/water-damage-issues-salmon-creek-wa | 58 | 127 | 901 | 2 | few internal links (2) |
| /blog/water-damage-la-center-wa-burst-pipe-cleanup | 50 | 154 | 634 | 3 | OK |
| /blog/water-damage-restoration-battle-ground-wa | 51 | 152 | 941 | 2 | few internal links (2) |
| /blog/water-damage-restoration-brush-prairie-wa | 51 | 133 | 1494 | 2 | few internal links (2) |
| /blog/water-damage-restoration-camas-wa | 53 | 150 | 349 | 2 | few internal links (2) |
| /blog/water-damage-restoration-emergency-cleanup-repair-services | 50 | 145 | 1037 | 1 | few internal links (1) |
| /blog/water-damage-restoration-faq-longview-wa | 46 | 159 | 1116 | 2 | few internal links (2) |
| /blog/water-damage-restoration-faq-southwest-wa-portland | 38 | 156 | 1445 | 2 | few internal links (2) |
| /blog/water-damage-restoration-faq-vancouver-wa | 52 | 94 | 771 | 2 | few internal links (2) |
| /blog/water-damage-restoration-faqs-ridgefield-wa | 48 | 154 | 951 | 2 | few internal links (2) |
| /blog/water-damage-restoration-hazel-dell-wa | 58 | 132 | 672 | 2 | few internal links (2) |
| /blog/water-damage-restoration-hockinson-wa-answers-homeowners | 47 | 157 | 971 | 2 | few internal links (2) |
| /blog/water-damage-restoration-kalama-wa | 52 | 154 | 624 | 2 | few internal links (2) |
| /blog/water-damage-restoration-kelso-wa | 43 | 154 | 663 | 2 | few internal links (2) |
| /blog/water-damage-restoration-la-center-wa-guide | 47 | 151 | 948 | 2 | few internal links (2) |
| /blog/water-damage-restoration-la-center-wa | 44 | 138 | 674 | 3 | OK |
| /blog/water-damage-restoration-longview-kelso-issues-costs | 57 | 135 | 780 | 3 | OK |
| /blog/water-damage-restoration-longview-wa | 50 | 141 | 818 | 2 | few internal links (2) |
| /blog/water-damage-restoration-portland-or-guide | 46 | 117 | 759 | 8 | OK |
| /blog/water-damage-restoration-qa-longview-wa | 49 | 136 | 847 | 3 | OK |
| /blog/water-damage-restoration-salmon-creek-wa | 60 | 137 | 732 | 2 | few internal links (2) |
| /blog/water-damage-restoration-services-near-me | 51 | 120 | 994 | 2 | few internal links (2) |
| /blog/water-damage-restoration-vancouver-wa | 49 | 141 | 221 | 2 | thin content (221 words); few internal links (2) |
| /blog/water-damage-restoration-washougal-wa-emergency-services | 50 | 150 | 407 | 1 | few internal links (1) |
| /blog/water-damage-restoration-woodland-24-7-emergency | 48 | 156 | 709 | 2 | few internal links (2) |
| /blog/water-damage-restoration-woodland-wa | 50 | 142 | 782 | 2 | few internal links (2) |
| /blog/water-damage-services-salmon-creek | 57 | 137 | 222 | 2 | thin content (222 words); few internal links (2) |
| /contact-us | 54 | 153 | 154 | 208 | heading level skipped: h1->h3; thin content (154 words) |
| /faq | 56 | 147 | 2493 | 172 | OK |
| /gallery | 66 | 139 | 26 | 209 | long title (66); thin content (26 words) |
| / | 55 | 149 | 4916 | 214 | OK |
| /reviews | 67 | 155 | 0 | 208 | long title (67); thin content (0 words) |
| /service-areas/aloha-or | 44 | 152 | 1548 | 5 | OK |
| /service-areas/barberton-wa | 63 | 145 | 1965 | 3 | OK |
| /service-areas/battle-ground-wa | 52 | 152 | 2217 | 244 | OK |
| /service-areas/beaverton-or | 58 | 160 | 608 | 213 | OK |
| /service-areas/boring-or | 45 | 136 | 1439 | 4 | OK |
| /service-areas/brush-prairie-wa | 52 | 148 | 2060 | 220 | OK |
| /service-areas/camas-wa | 44 | 153 | 2479 | 245 | OK |
| /service-areas/cascade-park-wa | 61 | 133 | 2016 | 5 | OK |
| /service-areas/cedar-mill-or | 49 | 153 | 1617 | 4 | OK |
| /service-areas/clackamas-or | 58 | 157 | 615 | 210 | OK |
| /service-areas/corbett-or | 63 | 153 | 1516 | 3 | OK |
| /service-areas/damascus-or | 47 | 138 | 1479 | 4 | OK |
| /service-areas/fairview-or | 47 | 129 | 723 | 210 | OK |
| /service-areas/felida-wa | 45 | 159 | 2061 | 230 | OK |
| /service-areas/fishers-landing-wa | 65 | 151 | 1668 | 3 | OK |
| /service-areas/five-corners-wa | 51 | 148 | 1998 | 208 | OK |
| /service-areas/gladstone-or | 48 | 152 | 1672 | 6 | OK |
| /service-areas/gresham-or | 56 | 130 | 674 | 213 | OK |
| /service-areas/happy-valley-or | 51 | 157 | 1715 | 8 | OK |
| /service-areas/hazel-dell-wa | 64 | 147 | 2021 | 229 | OK |
| /service-areas/hillsboro-or | 58 | 120 | 1277 | 212 | OK |
| /service-areas/hockinson-wa | 64 | 143 | 1997 | 215 | OK |
| /service-areas | 58 | 155 | 576 | 66 | heading level skipped: h1->h3 |
| /service-areas/kalama-wa | 55 | 154 | 820 | 216 | OK |
| /service-areas/kelso-wa | 54 | 153 | 843 | 235 | OK |
| /service-areas/la-center-wa | 64 | 153 | 2142 | 220 | OK |
| /service-areas/lake-oswego-or | 60 | 159 | 665 | 210 | OK |
| /service-areas/lake-shore-wa | 64 | 146 | 2000 | 3 | OK |
| /service-areas/longview-wa | 57 | 156 | 920 | 237 | OK |
| /service-areas/meadow-glade-wa | 51 | 148 | 2008 | 3 | OK |
| /service-areas/milwaukie-or | 58 | 157 | 676 | 214 | OK |
| /service-areas/minnehaha-wa | 64 | 146 | 1974 | 5 | OK |
| /service-areas/mount-vista-wa | 65 | 156 | 1992 | 3 | OK |
| /service-areas/oak-grove-or | 48 | 152 | 1458 | 3 | OK |
| /service-areas/orchards-wa | 62 | 152 | 1992 | 219 | OK |
| /service-areas/oregon-city-or | 60 | 152 | 731 | 211 | OK |
| /service-areas/parkrose-or | 63 | 148 | 1410 | 2 | few internal links (2) |
| /service-areas/portland-or | 57 | 159 | 2934 | 225 | OK |
| /service-areas/ridgefield-wa | 65 | 149 | 2020 | 245 | OK |
| /service-areas/salmon-creek-wa | 51 | 149 | 2126 | 245 | OK |
| /service-areas/sandy-or | 44 | 152 | 1634 | 4 | OK |
| /service-areas/sifton-wa | 45 | 149 | 1550 | 2 | few internal links (2) |
| /service-areas/tigard-or | 44 | 129 | 658 | 209 | OK |
| /service-areas/troutdale-or | 58 | 157 | 723 | 213 | OK |
| /service-areas/tualatin-or | 57 | 131 | 648 | 210 | OK |
| /service-areas/vancouver-wa | 58 | 157 | 3367 | 262 | OK |
| /service-areas/walnut-grove-wa | 51 | 154 | 2062 | 5 | OK |
| /service-areas/washougal-wa | 63 | 154 | 2079 | 245 | OK |
| /service-areas/west-linn-or | 65 | 154 | 1796 | 5 | OK |
| /service-areas/wood-village-or | 51 | 145 | 1639 | 5 | OK |
| /service-areas/woodland-wa | 62 | 147 | 1991 | 233 | OK |
| /service-areas/yacolt-wa | 45 | 149 | 2015 | 2 | few internal links (2) |
| /services/247-emergency-water-damage-restoration | 55 | 145 | 1838 | 261 | OK |
| /services/allstate-water-damage-claim-help | 59 | 152 | 1523 | 208 | OK |
| /services/appliance-leak-water-damage-cleanup | 62 | 121 | 1473 | 225 | OK |
| /services/basement-flood-cleanup | 58 | 136 | 708 | 210 | OK |
| /services/burst-pipe-water-damage-repair | 62 | 149 | 1252 | 233 | OK |
| /services/ceiling-water-damage-repair | 63 | 139 | 1345 | 208 | OK |
| /services/commercial-water-damage-restoration | 62 | 137 | 1422 | 208 | OK |
| /services/crawl-space-water-damage-restoration | 63 | 145 | 2094 | 255 | OK |
| /services/drywall-repair-after-water-damage | 60 | 106 | 1889 | 213 | OK |
| /services/emergency-water-extraction-pump-out | 61 | 143 | 1515 | 241 | OK |
| /services/flood-damage-cleanup-services | 52 | 127 | 978 | 236 | OK |
| /services/flooring-install-after-water-damage | 61 | 122 | 1618 | 214 | OK |
| /services/hardwood-floor-water-damage-drying | 59 | 131 | 1707 | 208 | OK |
| /services/hvac-ac-condensate-leak-water-damage | 63 | 151 | 1348 | 208 | OK |
| /services/kitchen-bathroom-rebuild-after-water-damage | 55 | 160 | 1420 | 209 | OK |
| /services/kitchen-bathroom-remodeling-services | 52 | 156 | 1122 | 208 | OK |
| /services/roof-leak-water-damage-restoration | 61 | 141 | 647 | 237 | OK |
| /services/sewage-backup-cleanup-sanitization | 61 | 122 | 725 | 251 | OK |
| /services/shower-tub-leak-water-damage-repair | 57 | 157 | 1325 | 208 | OK |
| /services/slab-leak-water-damage-restoration | 59 | 149 | 1296 | 208 | OK |
| /services/state-farm-water-damage-claim-help | 61 | 156 | 1610 | 208 | OK |
| /services/storm-rain-water-intrusion-cleanup | 63 | 123 | 684 | 211 | OK |
| /services/structural-drying-dehumidification | 63 | 125 | 3590 | 218 | OK |
| /services/sump-pump-failure-water-damage-cleanup | 60 | 152 | 1241 | 208 | OK |
| /services/toilet-overflow-water-damage-cleanup | 57 | 152 | 1321 | 208 | OK |
| /services/wall-drywall-water-damage-repair | 61 | 155 | 1669 | 208 | OK |
| /services/water-damage-insurance-claim-assistance | 60 | 158 | 1616 | 208 | OK |
| /services/water-damage-reconstruction-services | 54 | 157 | 1419 | 227 | OK |
| /services/water-heater-leak-water-damage-cleanup | 60 | 155 | 1383 | 208 | OK |
| /services/water-leak-detection-moisture-mapping | 64 | 151 | 1478 | 208 | OK |
| /services/wet-carpet-flooring-removal | 64 | 128 | 1359 | 209 | OK |
