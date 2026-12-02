const db = require('../database');

function get(req, res) {
  try {
    const respo = db.prepare('SELECT * FROM messages').all();

    res.json({
      messag: respo
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to get messages',
      error: error.message
    });
  }
}

function send(req, res) {
  try {
    const { name, email, messages } = req.body;

    const insert = db.prepare(`
      INSERT INTO messages (name, email, messages)
      VALUES (?, ?, ?)
    `);

    const result = insert.run(name, email, messages);

    res.status(201).json({
      message: 'Message sent successfully',
      id: result.lastInsertRowid
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to send message',
      error: error.message
    });
  }
}

function delet(req, res) {
  try {
    const id = req.params.id;

    const result = db.prepare(
      'DELETE FROM messages WHERE id = ?'
    ).run(id);

    res.status(200).json({
      message: 'Deleted successfully',
      changes: result.changes
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete message',
      error: error.message
    });
  }
}

module.exports = {
  get,
  send,
  delet
};