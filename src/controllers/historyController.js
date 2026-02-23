// History controller for reading and deleting in-memory session history.
const history = require('../data/history');

exports.getHistoryByUser = async (req, res, next) => {
  try {
    const userHistory = history.filter((item) => item.userId === req.params.userId);

    return res.status(200).json({
      success: true,
      data: userHistory,
      message: 'User history fetched successfully'
    });
  } catch (error) {
    return next(error);
  }
};

exports.getHistoryBySession = async (req, res, next) => {
  try {
    const sessionHistory = history.find((item) => item.sessionId === req.params.sessionId);

    if (!sessionHistory) {
      return res.status(404).json({
        success: false,
        data: null,
        message: 'Session history not found'
      });
    }

    return res.status(200).json({
      success: true,
      data: sessionHistory,
      message: 'Session history fetched successfully'
    });
  } catch (error) {
    return next(error);
  }
};

exports.deleteSession = async (req, res, next) => {
  try {
    const sessionIndex = history.findIndex((item) => item.sessionId === req.params.sessionId);

    if (sessionIndex === -1) {
      return res.status(404).json({
        success: false,
        data: null,
        message: 'Session history not found'
      });
    }

    const deletedSession = history.splice(sessionIndex, 1)[0];

    return res.status(200).json({
      success: true,
      data: deletedSession,
      message: 'Session history deleted successfully'
    });
  } catch (error) {
    return next(error);
  }
};
