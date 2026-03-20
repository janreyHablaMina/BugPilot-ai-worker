const { chromium } = require('playwright');

async function scan(url) {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  const errors = [];
  const failedRequests = [];

  // Capture console errors
  page.on('console', msg => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });

  // Capture failed network requests
  page.on('response', res => {
    if (res.status() >= 400) {
      failedRequests.push({
        url: res.url(),
        status: res.status()
      });
    }
  });

  try {
    await page.goto(url, { waitUntil: 'load', timeout: 15000 });
  } catch (e) {
    errors.push('Page failed to load');
  }

  // Screenshot
  const screenshot = await page.screenshot({ fullPage: true });
  const screenshotBase64 = screenshot.toString('base64');

  await browser.close();

  return {
    success: true,
    errors,
    failedRequests,
    screenshot: screenshotBase64
  };
}

module.exports = scan;