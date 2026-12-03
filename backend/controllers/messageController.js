const pool = require('../config/postgres');

async function get(req, res) {
  try {
    const result = await pool.query(
      'SELECT * FROM messages ORDER BY id DESC'
    );

    res.json({
      messag: result.rows
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to get messages',
      error: error.message
    });
  }
}

async function send(req, res) {
  try {
    const { name, email, messages } = req.body;

    const result = await pool.query(
      `INSERT INTO messages (name, email, messages)
       VALUES ($1, $2, $3)
       RETURNING id`,
      [name, email, messages]
    );

    res.status(201).json({
      message: 'Message sent successfully',
      id: result.rows[0].id
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to send message',
      error: error.message
    });
  }
}

async function delet(req, res) {
  try {
    const id = req.params.id;

    const result = await pool.query(
      'DELETE FROM messages WHERE id = $1',
      [id]
    );

    res.status(200).json({
      message: 'Deleted successfully',
      changes: result.rowCount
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