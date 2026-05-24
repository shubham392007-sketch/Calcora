import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err.toString()));
  page.on('error', err => console.log('ERROR:', err.toString()));

  await page.goto('http://localhost:5174/app/matrix', { waitUntil: 'networkidle0' });
  const html = await page.content();
  if (html.includes('Matrix Operations')) {
    console.log('Matrix header found.');
  } else {
    console.log('Matrix header NOT found.');
  }
  
  await browser.close();
})();
