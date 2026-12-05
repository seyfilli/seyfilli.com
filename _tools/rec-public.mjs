// Record a smooth scroll-through of a public page. usage: node rec-public.mjs <url> <outdir> [mobile]
import { chromium } from 'playwright';
const [url, out, mobile] = process.argv.slice(2);
const vp = mobile ? { width: 430, height: 932 } : { width: 1440, height: 900 };
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1, recordVideo: { dir: out, size: vp }, isMobile: !!mobile, hasTouch: !!mobile });
const p = await ctx.newPage();
await p.goto(url, { waitUntil: 'networkidle' }).catch(()=>{});
await p.waitForTimeout(2500);
const H = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight);
const steps = Math.min(H, 6000);
for (let y = 0; y <= steps; y += 6) { await p.evaluate(v => scrollTo(0, v), y); await p.waitForTimeout(16); }
await p.waitForTimeout(1500);
await p.screenshot({ path: out + '/full.png', fullPage: true }).catch(()=>{});
await ctx.close(); await b.close();
