const db = require('./database');

const columns = db.prepare('PRAGMA table_info(messages)').all();
const hasMessageColumn = columns.some((column) => column.name === 'message');
const hasMessagesColumn = columns.some((column) => column.name === 'messages');

if (hasMessageColumn && !hasMessagesColumn) {
  db.exec('ALTER TABLE messages RENAME COLUMN message TO messages');
  console.log('Column renamed successfully');
} else {
  console.log('messages column is already up to date');
}