// History controller for reading and deleting in-memory session history.
const history = require('../data/history');
const { sendSuccess, sendError } = require('../utils/responseHelper');

exports.getHistoryByUser = async (req, res, next) => {
  try {
    const userHistory = history.filter((item) => item.userId === req.params.userId);
    return sendSuccess(res, userHistory, 'User history fetched successfully');
  } catch (error) {
    return next(error);
  }
};

exports.getHistoryBySession = async (req, res, next) => {
  try {
    const sessionHistory = history.find((item) => item.sessionId === req.params.sessionId);

    if (!sessionHistory) {
      return sendError(res, 'Session history not found', 404);
    }

    return sendSuccess(res, sessionHistory, 'Session history fetched successfully');
  } catch (error) {
    return next(error);
  }
};

exports.deleteSession = async (req, res, next) => {
  try {
    const sessionIndex = history.findIndex((item) => item.sessionId === req.params.sessionId);

    if (sessionIndex === -1) {
      return sendError(res, 'Session history not found', 404);
    }

    const deletedSession = history.splice(sessionIndex, 1)[0];
    return sendSuccess(res, deletedSession, 'Session history deleted successfully');
  } catch (error) {
    return next(error);
  }
};
