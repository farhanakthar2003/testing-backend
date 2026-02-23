// Chat controller for in-memory chat send/read/delete operations.
const chats = require('../data/chats');
const history = require('../data/history');
const { sendSuccess, sendError } = require('../utils/responseHelper');

function buildFakeResponse(message, model) {
  return `[${model}] Simulated AI response: I received your message -> "${message}"`;
}

exports.sendMessage = async (req, res, next) => {
  try {
    const { userId, message, model, sessionId } = req.body;

    const activeSessionId = sessionId || `s${Date.now()}`;
    const aiResponse = buildFakeResponse(message, model);

    const newChat = {
      id: `c${Date.now()}`,
      sessionId: activeSessionId,
      userId,
      message,
      response: aiResponse,
      model,
      timestamp: new Date().toISOString()
    };

    chats.push(newChat);

    const existingHistory = history.find((item) => item.sessionId === activeSessionId && item.userId === userId);

    if (existingHistory) {
      existingHistory.messages.push(
        { role: 'user', content: message },
        { role: 'assistant', content: aiResponse }
      );
    } else {
      history.push({
        id: `h${Date.now()}`,
        userId,
        sessionId: activeSessionId,
        messages: [
          { role: 'user', content: message },
          { role: 'assistant', content: aiResponse }
        ],
        createdAt: new Date().toISOString()
      });
    }

    return sendSuccess(res, newChat, 'Message processed successfully', 201);
  } catch (error) {
    return next(error);
  }
};

exports.getSessionChats = async (req, res, next) => {
  try {
    const sessionChats = chats.filter((item) => item.sessionId === req.params.sessionId);
    return sendSuccess(res, sessionChats, 'Session chats fetched successfully');
  } catch (error) {
    return next(error);
  }
};

exports.deleteChat = async (req, res, next) => {
  try {
    const chatIndex = chats.findIndex((item) => item.id === req.params.id);

    if (chatIndex === -1) {
      return sendError(res, 'Chat not found', 404);
    }

    const deletedChat = chats.splice(chatIndex, 1)[0];
    return sendSuccess(res, deletedChat, 'Chat deleted successfully');
  } catch (error) {
    return next(error);
  }
};
