// User controller for in-memory user CRUD operations.
const users = require('../data/users');

function sanitizeUser(user) {
  const { password, ...safeUser } = user;
  return safeUser;
}

exports.getUsers = async (req, res, next) => {
  try {
    const safeUsers = users.map(sanitizeUser);
    return res.status(200).json({
      success: true,
      data: safeUsers,
      message: 'Users fetched successfully'
    });
  } catch (error) {
    return next(error);
  }
};

exports.getUserById = async (req, res, next) => {
  try {
    const user = users.find((item) => item.id === req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        data: null,
        message: 'User not found'
      });
    }

    return res.status(200).json({
      success: true,
      data: sanitizeUser(user),
      message: 'User fetched successfully'
    });
  } catch (error) {
    return next(error);
  }
};

exports.updateUser = async (req, res, next) => {
  try {
    const userIndex = users.findIndex((item) => item.id === req.params.id);

    if (userIndex === -1) {
      return res.status(404).json({
        success: false,
        data: null,
        message: 'User not found'
      });
    }

    const currentUser = users[userIndex];
    users[userIndex] = {
      ...currentUser,
      ...req.body,
      id: currentUser.id,
      createdAt: currentUser.createdAt
    };

    return res.status(200).json({
      success: true,
      data: sanitizeUser(users[userIndex]),
      message: 'User updated successfully'
    });
  } catch (error) {
    return next(error);
  }
};

exports.deleteUser = async (req, res, next) => {
  try {
    const userIndex = users.findIndex((item) => item.id === req.params.id);

    if (userIndex === -1) {
      return res.status(404).json({
        success: false,
        data: null,
        message: 'User not found'
      });
    }

    const deletedUser = users.splice(userIndex, 1)[0];

    return res.status(200).json({
      success: true,
      data: sanitizeUser(deletedUser),
      message: 'User deleted successfully'
    });
  } catch (error) {
    return next(error);
  }
};
