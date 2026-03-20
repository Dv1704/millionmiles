const puppeteer = require('puppeteer');
const db = require('./db');
const { translate } = require('./translation'); 

const LIST_URL = 'https://www.carsensor.net/usedcar/index.html';

async function scrapePage(page = 1) {
  let browser;
  try {
    browser = await puppeteer.launch({
      executablePath: '/usr/bin/google-chrome',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const pageObj = await browser.newPage();
    await pageObj.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36');
    
    // Set viewport to desktop for easier scraping
    await pageObj.setViewport({ width: 1280, height: 800 });
    
    const url = `${LIST_URL}?PAGE=${page}`;
    console.log(`Scraping page ${page}: ${url}`);
    
    await pageObj.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await pageObj.waitForSelector('.cassette.js_listTableCassette', { timeout: 15000 });

    const rawCars = await pageObj.evaluate(() => {
      const results = [];

      document.querySelectorAll('.cassette.js_listTableCassette').forEach(el => {
        const link = el.querySelector('.cassetteMain__link');
        const detailUrl = link ? new URL(link.getAttribute('href'), 'https://www.carsensor.net').toString() : '';

        const img = el.querySelector('img');
        const altText = img?.alt?.trim() || '';

        // Extract make + model from the image alt text (e.g., "日産 デイズ 660 X ...")
        const [make = 'Unknown', ...modelParts] = altText.split(/\s+/);
        const model = modelParts.join(' ') || el.querySelector('.cassetteMain__title')?.innerText.trim() || 'Unknown';

        const labelToField = {
          '走行距離': 'mileage',
          '年式': 'year',
          'Aプラン': 'price',
          'Bプラン': 'price'
        };

        const dts = Array.from(el.querySelectorAll('dt'));
        const info = dts.reduce((acc, dt) => {
          const label = dt.innerText.trim();
          const field = labelToField[label];
          if (!field) return acc;
          const value = dt.nextElementSibling?.innerText.trim() || '';
          acc[field] = value;
          return acc;
        }, {});

        const yearText = info.year || '0';
        const mileageText = info.mileage || '0';
        const priceText = info.price || '';

        let imageUrl = img ? (img.getAttribute('data-original') || img.getAttribute('src') || '') : '';
        if (imageUrl && imageUrl.startsWith('//')) {
          imageUrl = `https:${imageUrl}`;
        }

        results.push({
          make,
          model,
          year: parseInt(yearText) || 0,
          mileage: parseInt(mileageText.replace(/[^0-9]/g, '')) || 0,
          price: parseFloat(priceText.replace(/[^0-9.]/g, '')) * 10000 || 0,
          imageUrl,
          detailUrl
        });
      });

      return results;
    });

    return rawCars.map(car => ({
      ...car,
      make: translate(car.make, 'make'),
      model: translate(car.model, 'model')
    }));
  } catch (error) {
    console.error(`Error scraping page ${page}:`, error.message);
    return [];
  } finally {
    if (browser) await browser.close();
  }
}

async function runScraper(limit = 20) {
  console.log('Starting scraper...');
  let page = 1;
  let totalSaved = 0;

  while (totalSaved < limit) {
    const cars = await scrapePage(page);
    if (cars.length === 0) {
      console.log('No more cars found or error occurred.');
      break;
    }

    const stmt = db.prepare(`
      INSERT OR IGNORE INTO cars (make, model, year, mileage, price, imageUrl, detailUrl)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    for (const car of cars) {
      if (totalSaved >= limit) break;
      const result = stmt.run(car.make, car.model, car.year, car.mileage, car.price, car.imageUrl, car.detailUrl);
      if (result.changes > 0) {
        totalSaved++;
      }
    }

    page++;
    if (page > 5) break; 
  }

  console.log(`Scraper finished. Saved ${totalSaved} cars.`);
}

module.exports = { runScraper };
