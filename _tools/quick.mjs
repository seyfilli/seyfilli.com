// Quick visual check: frames during load, hero, sections, a case page, mobile.
import { chromium } from 'playwright';
const out = '_raw/qa'; const base = 'http://127.0.0.1:4400';
import fs from 'node:fs'; fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch();
const errs = [];
for (const [name, vp] of [['d', { width: 1440, height: 900 }], ['m', { width: 390, height: 844 }]]) {
  const p = await b.newPage({ viewport: vp });
  p.on('console', m => m.type() === 'error' && errs.push(name + ': ' + m.text()));
  p.on('pageerror', e => errs.push(name + ' pageerror: ' + e.message));
  await p.goto(base + '/');
  await p.waitForTimeout(700); await p.screenshot({ path: `${out}/${name}-00-loader.png` });
  await p.waitForTimeout(1500); await p.screenshot({ path: `${out}/${name}-01-opening.png` });
  await p.waitForTimeout(2200); await p.screenshot({ path: `${out}/${name}-02-hero.png` });
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let i = 1; i <= 7; i++) {
    await p.mouse.wheel(0, vp.height * 0.9); await p.waitForTimeout(1300);
    await p.screenshot({ path: `${out}/${name}-1${i}-scroll.png` });
  }
  await p.goto(base + '/isler/perde-erp/'); await p.waitForTimeout(3800);
  await p.screenshot({ path: `${out}/${name}-20-case.png` });
  for (let i = 1; i <= 3; i++) { await p.mouse.wheel(0, vp.height * 0.9); await p.waitForTimeout(1300); await p.screenshot({ path: `${out}/${name}-2${i}-case.png` }); }
  console.log(name, 'height', H);
  await p.close();
}
console.log(errs.join('\n') || 'no console errors');
await b.close();
