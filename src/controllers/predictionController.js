// Prediction controller that analyzes PR risk via prediction service.
const predictions = require('../data/predictions');
const prService = require('../services/prService');
const { generatePrediction } = require('../services/predictionService');
const { sendSuccess, sendError } = require('../utils/responseHelper');

exports.analyzePrediction = async (req, res, next) => {
  try {
    const { prId } = req.body;
    const pr = prService.getPRById(prId);

    if (!pr) {
      return sendError(res, 'Pull request not found', 404);
    }

    const prediction = generatePrediction(pr);
    predictions.push(prediction);

    return sendSuccess(res, prediction, 'Prediction generated successfully', 201);
  } catch (error) {
    return next(error);
  }
};

exports.getPredictions = async (req, res, next) => {
  try {
    return sendSuccess(res, predictions, 'Predictions fetched successfully');
  } catch (error) {
    return next(error);
  }
};

exports.getPredictionById = async (req, res, next) => {
  try {
    const prediction = predictions.find((item) => item.id === req.params.id);

    if (!prediction) {
      return sendError(res, 'Prediction not found', 404);
    }

    return sendSuccess(res, prediction, 'Prediction fetched successfully');
  } catch (error) {
    return next(error);
  }
};
