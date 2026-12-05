import { chromium } from 'playwright';
const b = await chromium.launch();
for (const [n, vp] of [['d', { width: 1440, height: 900 }], ['m', { width: 390, height: 844 }]]) {
  const p = await b.newPage({ viewport: vp, reducedMotion: 'reduce' });
  await p.goto('http://127.0.0.1:4400/isler/perde-erp/'); await p.waitForTimeout(1500);
  const y = await p.evaluate(() => document.querySelector('.cs__craft').getBoundingClientRect().top + scrollY);
  await p.evaluate(v => scrollTo(0, v), y); await p.waitForTimeout(800);
  await p.screenshot({ path: `_raw/qa/craft-${n}.png`, fullPage: false });
  await p.evaluate(v => scrollTo(0, v + innerHeight * 1.6), y); await p.waitForTimeout(800);
  await p.screenshot({ path: `_raw/qa/craft-${n}2.png` });
}
await b.close();
