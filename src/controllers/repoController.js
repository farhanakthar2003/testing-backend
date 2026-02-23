// Repository controller that uses repo service methods.
const repoService = require('../services/repoService');
const { sendSuccess, sendError } = require('../utils/responseHelper');

exports.getRepos = async (req, res, next) => {
  try {
    return sendSuccess(res, repoService.getAllRepos(), 'Repositories fetched successfully');
  } catch (error) {
    return next(error);
  }
};

exports.getRepoById = async (req, res, next) => {
  try {
    const repo = repoService.getRepoById(req.params.id);

    if (!repo) {
      return sendError(res, 'Repository not found', 404);
    }

    return sendSuccess(res, repo, 'Repository fetched successfully');
  } catch (error) {
    return next(error);
  }
};

exports.addRepo = async (req, res, next) => {
  try {
    const repo = repoService.addRepo(req.body);
    return sendSuccess(res, repo, 'Repository added successfully', 201);
  } catch (error) {
    return next(error);
  }
};

exports.getRepoRiskSummary = async (req, res, next) => {
  try {
    const summary = repoService.getRepoRiskSummary(req.params.id);

    if (!summary) {
      return sendError(res, 'Repository not found', 404);
    }

    return sendSuccess(res, summary, 'Repository risk summary fetched successfully');
  } catch (error) {
    return next(error);
  }
};
