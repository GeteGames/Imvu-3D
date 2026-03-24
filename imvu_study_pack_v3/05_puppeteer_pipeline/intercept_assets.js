const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: false });
  const page = await browser.newPage();

  await page.evaluateOnNewDocument(() => {
    window.__assetUrls = [];

    const originalFetch = window.fetch;
    window.fetch = async function(...args) {
      const url = args[0];
      if (typeof url === 'string' && /asset-server|look|avatar|wasm/i.test(url)) {
        console.log('[ASSET/FLOW]', url);
        window.__assetUrls.push(url);
      }
      return originalFetch.apply(this, args);
    };

    const origDraw = WebGLRenderingContext.prototype.drawElements;
    WebGLRenderingContext.prototype.drawElements = function(...args) {
      return origDraw.apply(this, args);
    };
  });

  const lookId = '61865498';
  await page.goto(`https://www.imvu.com/next/avatar/look/${lookId}/`, {
    waitUntil: 'networkidle2'
  });

  await page.waitForTimeout(10000);
  const urls = await page.evaluate(() => window.__assetUrls);
  console.log(JSON.stringify(urls, null, 2));

  await browser.close();
})();
