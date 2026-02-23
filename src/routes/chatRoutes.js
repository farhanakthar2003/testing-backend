// Chat routes protected by JWT authentication middleware.
const express = require('express');
const chatController = require('../controllers/chatController');
const authMiddleware = require('../middlewares/authMiddleware');
const validateRequest = require('../middlewares/validateRequest');

const router = express.Router();

router.use(authMiddleware);
router.post('/send', validateRequest(['userId', 'message', 'model']), chatController.sendMessage);
router.get('/session/:sessionId', chatController.getSessionChats);
router.delete('/:id', chatController.deleteChat);

module.exports = router;
