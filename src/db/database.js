const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const scriptPath = path.join(__dirname, 'schema.sql');
const databasPath = path.join(__dirname, '..', '..', 'data', 'hymns.db');
const sql = fs.readFileSync(scriptPath, 'utf8');

const db = new Database(databasPath);

db.pragma('foreign_keys = ON');
db.exec(sql);

module.exports = db;