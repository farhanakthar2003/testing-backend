// Authentication controller for login, logout, and registration flows.
const jwt = require('jsonwebtoken');
const users = require('../data/users');
const { sendSuccess, sendError } = require('../utils/responseHelper');

function sanitizeUser(user) {
  const { password, ...safeUser } = user;
  return safeUser;
}

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = users.find((item) => item.email === email && item.password === password);

    if (!user) {
      return sendError(res, 'Invalid email or password', 401);
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your_secret_here',
      { expiresIn: '1h' }
    );

    return sendSuccess(
      res,
      {
        token,
        user: sanitizeUser(user)
      },
      'Login successful'
    );
  } catch (error) {
    return next(error);
  }
};

exports.logout = async (req, res, next) => {
  try {
    return sendSuccess(res, null, 'Logout successful');
  } catch (error) {
    return next(error);
  }
};

exports.register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    const emailExists = users.some((item) => item.email === email);
    if (emailExists) {
      return sendError(res, 'Email already registered', 409);
    }

    const newUser = {
      id: `u${Date.now()}`,
      name,
      email,
      password,
      role: role || 'user',
      createdAt: new Date().toISOString()
    };

    users.push(newUser);

    return sendSuccess(res, sanitizeUser(newUser), 'User registered successfully', 201);
  } catch (error) {
    return next(error);
  }
};
