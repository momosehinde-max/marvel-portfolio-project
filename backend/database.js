const Database = require('better-sqlite3');
const path = require('path');

const dbPath = process.env.DB_PATH ||
  path.join(__dirname, 'portfolio.db');

const db = new Database(dbPath);


db.exec(`
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    messages TEXT NOT NULL
  )
`);

const columns = db.prepare('PRAGMA table_info(messages)').all();
const hasMessagesColumn = columns.some((column) => column.name === 'messages');
const hasMessageColumn = columns.some((column) => column.name === 'message');

if (!hasMessagesColumn && hasMessageColumn) {
  db.exec('ALTER TABLE messages RENAME COLUMN message TO messages');
}

console.log('Database and messages table ready');

module.exports = db;