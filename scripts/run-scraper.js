const { runScraper } = require('../lib/scraper');

async function main() {
  await runScraper(20);
  process.exit(0);
}

main();
