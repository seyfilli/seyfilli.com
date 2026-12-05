// Runs a fixed list of UI steps on the ERP with the saved session.
// usage: node erp-steps.mjs steps.json [videoDir]
// step kinds: {go:path} {click:text, nth?} {clickSel:css} {fill:label|placeholder, value} {select:label, option}
//             {type:label, value} (slow typing for video) {wait:ms} {shot:name} {dump:true} {scroll:y}
//             {blur:css[]} (adds a CSS blur to sensitive elements) {smooth:pixels}
import { chromium } from 'playwright';
import fs from 'node:fs';
const [file, videoDir] = process.argv.slice(2);
const steps = JSON.parse(fs.readFileSync(file, 'utf8'));
const b = await chromium.launch();
const opts = { viewport: { width: 1440, height: 900 }, storageState: '_raw/erp-state.json' };
if (videoDir) opts.recordVideo = { dir: videoDir, size: { width: 1440, height: 900 } };
const ctx = await b.newContext(opts);
const p = await ctx.newPage();
let NTH = 0; const field = (label) => p.getByLabel(label, { exact: false }).or(p.getByPlaceholder(label)).nth(NTH);
const byLabelText = async (label) => {
  const l = p.locator('label', { hasText: label }).nth(NTH);
  const forId = await l.getAttribute('for').catch(() => null);
  if (forId) return p.locator('#' + CSS.escape(forId));
  return l.locator('xpath=following::*[self::input or self::select or self::textarea][1]');
};
global.CSS = { escape: s => s.replace(/([^a-zA-Z0-9_-])/g, '\$1') };
for (const s of steps) { NTH = s.nth || 0;
  try {
    if (s.go) await p.goto('https://yonetim.ikbalperde.com' + s.go, { waitUntil: 'networkidle' });
    else if (s.click) await p.getByText(s.click, { exact: !!s.exact }).nth(s.nth || 0).click();
    else if (s.clickSel) await p.locator(s.clickSel).nth(s.nth || 0).click();
    else if (s.fill) { const f = (await field(s.fill).count()) ? field(s.fill) : await byLabelText(s.fill); await f.fill(s.value); }
    else if (s.type) { const f = (await field(s.type).count()) ? field(s.type) : await byLabelText(s.type); await f.click(); await f.fill(''); await f.pressSequentially(s.value, { delay: 70 }); }
    else if (s.select) { const f = (await field(s.select).count()) ? field(s.select) : await byLabelText(s.select); await f.selectOption({ label: s.option }); }
    else if (s.wait) await p.waitForTimeout(s.wait);
    else if (s.scroll !== undefined) await p.mouse.wheel(0, s.scroll);
    else if (s.smooth) { for (let i = 0; i < Math.abs(s.smooth) / 8; i++) { await p.mouse.wheel(0, Math.sign(s.smooth) * 8); await p.waitForTimeout(16); } }
    else if (s.blurData) await p.evaluate(() => {
      // Blur real business data: table cells, money, phone numbers, person names in lists/cards.
      const st = document.createElement('style'); st.textContent = '.pf-blur{filter:blur(5px)!important}'; document.head.appendChild(st);
      document.querySelectorAll('main td, main li, main [draggable=true]').forEach(e => e.classList.add('pf-blur'));
      const walk = document.createTreeWalker(document.querySelector('main') || document.body, NodeFilter.SHOW_TEXT);
      const re = /₺|TL|\d{3,}|\d+[.,]\d+/;
      while (walk.nextNode()) { const t = walk.currentNode; if (re.test(t.textContent) && t.parentElement) t.parentElement.classList.add('pf-blur'); }
    });
    else if (s.blur) await p.addStyleTag({ content: s.blur.join(',') + '{filter:blur(6px)!important}' });
    else if (s.shot) await p.screenshot({ path: `_raw/erp/${s.shot}.png` });
    else if (s.dump) {
      const info = await p.evaluate(() => {
        const vis = e => !!(e.offsetWidth || e.offsetHeight);
        const inputs = [...document.querySelectorAll('input,select,textarea')].filter(vis).map(e => {
          const lab = (e.id && document.querySelector(`label[for="${e.id}"]`)?.innerText) || e.closest('label')?.innerText || e.getAttribute('placeholder') || e.name || e.previousElementSibling?.innerText || e.parentElement?.previousElementSibling?.innerText || '';
          return `${e.tagName.toLowerCase()}[${e.type}] "${lab.trim().replace(/\s+/g, ' ').slice(0, 40)}"` + (e.tagName === 'SELECT' ? ' {' + [...e.options].map(o => o.text).slice(0, 10).join('|') + '}' : '');
        });
        const buttons = [...new Set([...document.querySelectorAll('button,[role=tab]')].filter(vis).map(b => b.innerText.trim().replace(/\s+/g, ' ')).filter(Boolean))];
        return 'INPUTS:\n' + inputs.join('\n') + '\nBUTTONS: ' + buttons.join(' / ');
      });
      console.log(info);
    }
    console.log('ok', JSON.stringify(s).slice(0, 80));
  } catch (e) { console.log('FAIL', JSON.stringify(s).slice(0, 80), String(e.message).split('\n')[0]); if (!s.optional) break; }
}
await ctx.close(); await b.close();
