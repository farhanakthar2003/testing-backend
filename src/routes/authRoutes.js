// Auth routes for login, logout, and registration endpoints.
const express = require('express');
const authController = require('../controllers/authController');
const validateRequest = require('../middlewares/validateRequest');

const router = express.Router();

router.post('/login', validateRequest(['email', 'password']), authController.login);
router.post('/logout', authController.logout);
router.post('/register', validateRequest(['name', 'email', 'password']), authController.register);

module.exports = router;
