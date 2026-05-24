import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err.toString()));
  page.on('error', err => console.log('ERROR:', err.toString()));

  await page.goto('http://localhost:5174/app/graph', { waitUntil: 'networkidle0' });
  const html = await page.content();
  if (html.includes('Graph Plotting')) {
    console.log('Graph Plotting header found.');
  } else {
    console.log('Graph Plotting header NOT found.');
  }
  
  await browser.close();
})();
