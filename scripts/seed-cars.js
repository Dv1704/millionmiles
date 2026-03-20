const db = require('../lib/db');

const dummyCars = [
  { make: 'Toyota', model: 'Camry', year: 2022, mileage: 15000, price: 2500000, imageUrl: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=400', detailUrl: 'https://example.com/camry' },
  { make: 'Honda', model: 'Civic', year: 2021, mileage: 20000, price: 2100000, imageUrl: 'https://images.unsplash.com/photo-1599912027806-cfec9f5944b6?q=80&w=400', detailUrl: 'https://example.com/civic' },
  { make: 'Nissan', model: 'Altima', year: 2023, mileage: 5000, price: 2800000, imageUrl: 'https://images.unsplash.com/photo-1616422285623-13ff0167c95c?q=80&w=400', detailUrl: 'https://example.com/altima' },
  { make: 'Toyota', model: 'Corolla', year: 2020, mileage: 35000, price: 1800000, imageUrl: 'https://images.unsplash.com/photo-1590362891175-373f66817757?q=80&w=400', detailUrl: 'https://example.com/corolla' },
  { make: 'Honda', model: 'Accord', year: 2022, mileage: 12000, price: 2700000, imageUrl: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?q=80&w=400', detailUrl: 'https://example.com/accord' }
];

function seed() {
  const stmt = db.prepare(`
    INSERT OR IGNORE INTO cars (make, model, year, mileage, price, imageUrl, detailUrl)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  for (const car of dummyCars) {
    stmt.run(car.make, car.model, car.year, car.mileage, car.price, car.imageUrl, car.detailUrl);
  }

  console.log('Dummy data seeded.');
}

seed();
