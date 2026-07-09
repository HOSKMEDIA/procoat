const fs = require('fs/promises');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = __dirname;
const BLOG_INDEX = path.join(ROOT, 'blog', 'index.html');
const LIVE_ORIGIN = 'https://procoatconstructionllc.com';

function uniqueBlogRoutes(html) {
  const matches = [...html.matchAll(/href="(\/blog\/[a-z0-9-]+)"/gi)];
  const routes = [];
  for (const match of matches) {
    const route = match[1];
    if (!routes.includes(route)) {
      routes.push(route);
    }
  }
  return routes;
}

function outputPathForRoute(route) {
  const clean = route.replace(/^\/+/, '');
  return path.join(ROOT, clean, 'index.html');
}

async function crawl() {
  const html = await fs.readFile(BLOG_INDEX, 'utf8');
  const routes = uniqueBlogRoutes(html);

  console.log(`Found ${routes.length} blog article routes`);

  const browser = await chromium.launch({ headless: true });
  let saved = 0;

  try {
    for (const route of routes) {
      const page = await browser.newPage({
        viewport: { width: 1440, height: 1400 },
      });
      const url = `${LIVE_ORIGIN}${route}`;
      const outFile = outputPathForRoute(route);

      try {
        const response = await page.goto(url, { waitUntil: 'networkidle' });
        await page.waitForTimeout(3000);
        const content = await page.content();
        await fs.mkdir(path.dirname(outFile), { recursive: true });
        await fs.writeFile(outFile, content, 'utf8');
        saved += 1;
        console.log(
          `[${saved}/${routes.length}] Saved ${route} -> ${path.relative(ROOT, outFile)} (${response ? response.status() : 'no-status'})`
        );
      } finally {
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }

  console.log(`Blog article files saved: ${saved}`);
}

crawl().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
