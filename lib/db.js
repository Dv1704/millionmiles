const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.resolve(process.cwd(), 'cars.db');
const db = new Database(dbPath);
db.pragma('journal_mode = WAL');

module.exports = db;
