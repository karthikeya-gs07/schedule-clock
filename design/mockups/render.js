const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1206, height: 1487 }, deviceScaleFactor: 2 });
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://' + require('path').resolve(__dirname, 'red-mode-mockup.html')); await p.waitForTimeout(2500);
  await p.screenshot({ path: require('path').resolve(__dirname, 'red-mode-mockup.png') });
  const f = p.frames()[1]; console.log('frame title:', await f.evaluate(()=>[dTitle.textContent, dRange.textContent, upcoming().map(e=>e.title+':'+e.lane).join(', ')].join(' | ')), errs);
  await b.close();
})();
