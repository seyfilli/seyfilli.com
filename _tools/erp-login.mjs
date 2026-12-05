// Visible browser; the user signs in. The session is saved to _raw/erp-state.json (gitignored, deleted when done).
import { chromium } from 'playwright';
const b = await chromium.launch({ headless: false });
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto('https://yonetim.ikbalperde.com/');
console.log('Waiting for sign-in...');
const t0 = Date.now();
while (Date.now() - t0 < 20 * 60 * 1000) {
  await page.waitForTimeout(2000);
  if (!/vitrin|login|giris/i.test(page.url()) && await page.locator('text=Dashboard').count()) break;
}
await ctx.storageState({ path: '_raw/erp-state.json' });
console.log('Saved session for', new URL(page.url()).pathname);
await b.close();
