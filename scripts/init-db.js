const db = require('../lib/db');
const bcrypt = require('bcryptjs');

function init() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS cars (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      make TEXT,
      model TEXT,
      year INTEGER,
      mileage INTEGER,
      price INTEGER,
      color TEXT,
      engine TEXT,
      fuel TEXT,
      imageUrl TEXT,
      detailUrl TEXT UNIQUE,
      scrapedAt DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      password TEXT
    );
  `);

  const adminUser = 'admin';
  const adminPass = 'admin123';
  const hashedPass = bcrypt.hashSync(adminPass, 10);

  const stmt = db.prepare('INSERT OR IGNORE INTO users (username, password) VALUES (?, ?)');
  stmt.run(adminUser, hashedPass);

  console.log('Database initialized successfully.');
  console.log('Admin user seeded: admin:admin123');
}

init();
