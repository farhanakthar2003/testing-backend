// Pull request controller that delegates data operations to the PR service.
const prService = require('../services/prService');
const { sendSuccess, sendError } = require('../utils/responseHelper');

exports.getPRs = async (req, res, next) => {
  try {
    const prs = prService.getAllPRs(req.query);
    return sendSuccess(res, prs, 'Pull requests fetched successfully');
  } catch (error) {
    return next(error);
  }
};

exports.getPRById = async (req, res, next) => {
  try {
    const pr = prService.getPRById(req.params.id);
    if (!pr) {
      return sendError(res, 'Pull request not found', 404);
    }

    return sendSuccess(res, pr, 'Pull request fetched successfully');
  } catch (error) {
    return next(error);
  }
};

exports.createPR = async (req, res, next) => {
  try {
    const created = prService.createPR(req.body);
    return sendSuccess(res, created, 'Pull request created successfully', 201);
  } catch (error) {
    return next(error);
  }
};

exports.updatePR = async (req, res, next) => {
  try {
    const updated = prService.updatePR(req.params.id, req.body);
    if (!updated) {
      return sendError(res, 'Pull request not found', 404);
    }

    return sendSuccess(res, updated, 'Pull request updated successfully');
  } catch (error) {
    return next(error);
  }
};

exports.deletePR = async (req, res, next) => {
  try {
    const deleted = prService.deletePR(req.params.id);
    if (!deleted) {
      return sendError(res, 'Pull request not found', 404);
    }

    return sendSuccess(res, deleted, 'Pull request deleted successfully');
  } catch (error) {
    return next(error);
  }
};
