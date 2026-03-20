const db = require('../lib/db');
const { translate } = require('../lib/translation');

async function migrate() {
  console.log('Starting migration of existing Japanese car data...');
  
  const cars = db.prepare('SELECT * FROM cars').all();
  let updatedCount = 0;
  
  const updateStmt = db.prepare(`
    UPDATE cars 
    SET make = ?, model = ? 
    WHERE id = ?
  `);
  
  for (const car of cars) {
    const translatedMake = translate(car.make, 'make');
    const translatedModel = translate(car.model, 'model');
    
    if (translatedMake !== car.make || translatedModel !== car.model) {
      updateStmt.run(translatedMake, translatedModel, car.id);
      updatedCount++;
    }
  }
  
  console.log(`Migration finished. Updated ${updatedCount} cars.`);
}

migrate().catch(console.error);
