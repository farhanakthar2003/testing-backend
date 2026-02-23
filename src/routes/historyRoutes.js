// History routes protected by JWT authentication middleware.
const express = require('express');
const historyController = require('../controllers/historyController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(authMiddleware);
router.get('/session/:sessionId', historyController.getHistoryBySession);
router.get('/:userId', historyController.getHistoryByUser);
router.delete('/:sessionId', historyController.deleteSession);

module.exports = router;
