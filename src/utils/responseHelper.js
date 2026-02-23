// Shared response helpers for consistent API output shapes.
function sendSuccess(res, data, message, statusCode = 200) {
  return res.status(statusCode).json({
    success: true,
    data,
    message
  });
}

function sendError(res, message, statusCode = 500) {
  return res.status(statusCode).json({
    success: false,
    data: null,
    message
  });
}

module.exports = {
  sendSuccess,
  sendError
};
