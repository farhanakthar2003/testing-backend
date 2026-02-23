// Authentication controller for login, logout, and registration flows.
const jwt = require('jsonwebtoken');
const users = require('../data/users');

function sanitizeUser(user) {
  const { password, ...safeUser } = user;
  return safeUser;
}

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = users.find((item) => item.email === email && item.password === password);

    if (!user) {
      return res.status(401).json({
        success: false,
        data: null,
        message: 'Invalid email or password'
      });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your_secret_here',
      { expiresIn: '1h' }
    );

    return res.status(200).json({
      success: true,
      data: {
        token,
        user: sanitizeUser(user)
      },
      message: 'Login successful'
    });
  } catch (error) {
    return next(error);
  }
};

exports.logout = async (req, res, next) => {
  try {
    return res.status(200).json({
      success: true,
      data: null,
      message: 'Logout successful'
    });
  } catch (error) {
    return next(error);
  }
};

exports.register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    const emailExists = users.some((item) => item.email === email);
    if (emailExists) {
      return res.status(409).json({
        success: false,
        data: null,
        message: 'Email already registered'
      });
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

    return res.status(201).json({
      success: true,
      data: sanitizeUser(newUser),
      message: 'User registered successfully'
    });
  } catch (error) {
    return next(error);
  }
};
