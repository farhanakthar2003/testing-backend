// Webhook controller to process simulated GitHub PR lifecycle events.
const predictions = require('../data/predictions');
const prService = require('../services/prService');
const { generatePrediction } = require('../services/predictionService');
const { sendSuccess, sendError } = require('../utils/responseHelper');

function extractLinkedIssues(text) {
  if (!text) return [];
  const matches = text.match(/#\d+/g) || [];
  return [...new Set(matches)];
}

exports.handlePROpened = async (req, res, next) => {
  try {
    const { action, pull_request: pullRequest } = req.body;

    if (!action || !pullRequest || action !== 'opened') {
      return sendError(res, 'Invalid webhook payload for pr-opened', 400);
    }

    const normalizedPR = prService.createPR({
      id: `pr${pullRequest.id}`,
      repoId: pullRequest.base && pullRequest.base.repo && pullRequest.base.repo.id
        ? `r${pullRequest.base.repo.id}`
        : 'r1',
      title: pullRequest.title || 'Untitled PR',
      description: pullRequest.body || '',
      author: pullRequest.user && pullRequest.user.login ? pullRequest.user.login : 'github-user',
      targetBranch: pullRequest.base && pullRequest.base.ref ? pullRequest.base.ref : 'main',
      sourceBranch: pullRequest.head && pullRequest.head.ref ? pullRequest.head.ref : 'feature/unknown',
      linesAdded: pullRequest.additions || 0,
      linesDeleted: pullRequest.deletions || 0,
      filesChanged: pullRequest.changed_files || 0,
      hasConflicts: pullRequest.mergeable === false,
      reviewers: Array.isArray(pullRequest.requested_reviewers)
        ? pullRequest.requested_reviewers
            .map((reviewer) => reviewer && reviewer.login)
            .filter(Boolean)
        : [],
      linkedIssues: extractLinkedIssues(pullRequest.body),
      status: 'open'
    });

    const prediction = generatePrediction(normalizedPR);
    predictions.push(prediction);

    return sendSuccess(
      res,
      { received: true, prId: normalizedPR.id, predictionId: prediction.id },
      'Webhook processed successfully'
    );
  } catch (error) {
    return next(error);
  }
};

exports.handlePRUpdated = async (req, res, next) => {
  try {
    const { prId, changes } = req.body;

    if (!prId || !changes || typeof changes !== 'object') {
      return sendError(res, 'Invalid payload for pr-updated', 400);
    }

    const updated = prService.updatePR(prId, changes);
    if (!updated) {
      return sendError(res, 'Pull request not found', 404);
    }

    return sendSuccess(res, { updated: true, prId: updated.id }, 'Webhook update applied successfully');
  } catch (error) {
    return next(error);
  }
};

exports.handlePRClosed = async (req, res, next) => {
  try {
    const { prId, merged } = req.body;

    if (!prId || typeof merged !== 'boolean') {
      return sendError(res, 'Invalid payload for pr-closed', 400);
    }

    const updated = prService.updatePR(prId, { status: merged ? 'merged' : 'closed' });
    if (!updated) {
      return sendError(res, 'Pull request not found', 404);
    }

    return sendSuccess(res, { closed: true, prId: updated.id }, 'Webhook close applied successfully');
  } catch (error) {
    return next(error);
  }
};
