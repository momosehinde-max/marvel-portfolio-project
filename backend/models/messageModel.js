
const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  messages: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('mesag', messageSchema);