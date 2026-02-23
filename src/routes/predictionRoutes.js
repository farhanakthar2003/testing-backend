// Prediction routes with strict rate limiting for analysis endpoint.
const express = require('express');
const predictionController = require('../controllers/predictionController');
const authMiddleware = require('../middlewares/authMiddleware');
const validateRequest = require('../middlewares/validateRequest');
const { strictPredictionLimiter } = require('../middlewares/rateLimiter');

const router = express.Router();

router.use(authMiddleware);
router.get('/', predictionController.getPredictions);
router.get('/:id', predictionController.getPredictionById);
router.post(
  '/analyze',
  strictPredictionLimiter,
  validateRequest(['prId']),
  predictionController.analyzePrediction
);

module.exports = router;
