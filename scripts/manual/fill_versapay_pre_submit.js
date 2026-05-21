const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1800 } });
  page.setDefaultTimeout(25000);
  const url = 'https://jobs.lever.co/versapay/f3b8bfa3-55e9-4834-a9cc-c18449930d7b/apply';
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#application-form');

  const resumePath = '/home/node/.openclaw/media/inbound/Technical_Resume_1---7998fd4b-aefa-4303-89bc-5152fabc5ae2.pdf';
  await page.setInputFiles('input[name="resume"]', resumePath);
  await page.fill('input[name="name"]', 'Adriel Lopez');
  await page.fill('input[name="email"]', 'Adriel@sptechrepair.com');
  await page.fill('input[name="phone"]', '3035498538');

  const locationInput = page.locator('input[name="location"]');
  await locationInput.click();
  await locationInput.fill('Denver, CO, United States');
  await page.waitForTimeout(2500);
  const firstLocationResult = page.locator('.dropdown-results >> *').first();
  if (await firstLocationResult.count()) {
    await firstLocationResult.click().catch(async () => {
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('Enter');
    });
  } else {
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
  }
  await page.waitForTimeout(1000);

  await page.fill('input[name="org"]', 'Insight Global / PwC');

  // Work authorization: No sponsorship required.
  await page.locator('input[name="cards[24bae3c0-543c-46b5-a0d9-782eeb2ca133][field0]"][value="No"]').evaluate(el => { el.checked = true; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); });

  // Voluntary demographic survey: choose Prefer not to say where available.
  const radioGroups = await page.locator('input[type="radio"][name^="surveysResponses"]').evaluateAll(inputs => [...new Set(inputs.map(i => i.name))]);
  for (const name of radioGroups) {
    const group = page.locator(`input[type="radio"][name="${name}"]`);
    const count = await group.count();
    for (let i = 0; i < count; i++) {
      const input = group.nth(i);
      const id = await input.getAttribute('id');
      const value = await input.getAttribute('value');
      const labelText = id ? await page.locator(`label[for="${id}"]`).textContent().catch(() => '') : '';
      const parentText = await input.locator('xpath=ancestor::label[1]').textContent().catch(() => '');
      const combined = `${value || ''} ${labelText || ''} ${parentText || ''}`;
      if (/prefer not to say/i.test(combined)) {
        await input.evaluate(el => { el.checked = true; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); });
        break;
      }
    }
  }

  // Lever location autocomplete may clear in headless mode; set visible value for review.
  await page.locator('input[name="location"]').evaluate(el => { el.value = 'Denver, CO, United States'; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); });

  // Capture pre-submit review state. DO NOT click submit.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: '/home/node/.openclaw/workspace/versapay_pre_submit_top.png', fullPage: false });
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.screenshot({ path: '/home/node/.openclaw/workspace/versapay_pre_submit_bottom.png', fullPage: true });

  const state = await page.evaluate(() => ({
    name: document.querySelector('input[name="name"]')?.value,
    email: document.querySelector('input[name="email"]')?.value,
    phone: document.querySelector('input[name="phone"]')?.value,
    location: document.querySelector('input[name="location"]')?.value,
    selectedLocation: document.querySelector('input[name="selectedLocation"]')?.value,
    org: document.querySelector('input[name="org"]')?.value,
    resumeAttached: !!document.querySelector('input[name="resume"]')?.files?.length,
  }));
  const requiredMissing = await page.locator('#application-form input:required').evaluateAll(inputs => inputs.filter(i => {
    if (i.type === 'file') return !i.files || !i.files.length;
    return !i.value;
  }).map(i => i.name));
  const submitText = await page.locator('button[type="submit"], input[type="submit"]').evaluateAll(els => els.map(e => e.innerText || e.value || e.outerHTML));
  console.log(JSON.stringify({ url, state, requiredMissing, submitControls: submitText, screenshots: ['versapay_pre_submit_top.png','versapay_pre_submit_bottom.png'] }, null, 2));
  await browser.close();
})();
