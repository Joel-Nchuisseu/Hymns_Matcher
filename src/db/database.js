const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');
const getDate = require('../utils/date.js');

const scriptPath = path.join(__dirname, 'schema.sql');
const databasePath = path.join(__dirname, '..', '..', 'data', 'hymns.db');
const dataPath = path.join(__dirname, '..', '..', 'data');

fs.mkdirSync(dataPath, {recursive: true});
const sql = fs.readFileSync(scriptPath, 'utf8');
const db = new Database(databasePath);

db.pragma('foreign_keys = ON');
db.exec(sql);
console.log(`[${getDate()}] Base de données démarré`);

module.exports = db;