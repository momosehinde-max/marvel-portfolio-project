const express = require('express');
const { get, send,delet } = require('../controllers/messageController');

const router = express.Router();

router.get('/', get);
router.post('/send', send);
router.delete('/send/:id', delet);

module.exports = router;