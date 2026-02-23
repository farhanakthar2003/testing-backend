// Chat controller for in-memory chat send/read/delete operations.
const chats = require('../data/chats');
const history = require('../data/history');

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

    return res.status(201).json({
      success: true,
      data: newChat,
      message: 'Message processed successfully'
    });
  } catch (error) {
    return next(error);
  }
};

exports.getSessionChats = async (req, res, next) => {
  try {
    const sessionChats = chats.filter((item) => item.sessionId === req.params.sessionId);

    return res.status(200).json({
      success: true,
      data: sessionChats,
      message: 'Session chats fetched successfully'
    });
  } catch (error) {
    return next(error);
  }
};

exports.deleteChat = async (req, res, next) => {
  try {
    const chatIndex = chats.findIndex((item) => item.id === req.params.id);

    if (chatIndex === -1) {
      return res.status(404).json({
        success: false,
        data: null,
        message: 'Chat not found'
      });
    }

    const deletedChat = chats.splice(chatIndex, 1)[0];

    return res.status(200).json({
      success: true,
      data: deletedChat,
      message: 'Chat deleted successfully'
    });
  } catch (error) {
    return next(error);
  }
};
