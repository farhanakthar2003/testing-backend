// Public webhook routes for simulated GitHub events.
const express = require('express');
const webhookController = require('../controllers/webhookController');

const router = express.Router();

router.post('/pr-opened', webhookController.handlePROpened);
router.post('/pr-updated', webhookController.handlePRUpdated);
router.post('/pr-closed', webhookController.handlePRClosed);

module.exports = router;
