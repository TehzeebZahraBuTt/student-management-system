const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { loginValidation, registerValidation, handleValidationErrors } = require('../utils/validation');
const { isAuthenticated, isNotAuthenticated } = require('../middleware/auth');

// Public routes (not authenticated)
router.get('/login', isNotAuthenticated, authController.renderLoginPage);
router.get('/signup', isNotAuthenticated, authController.renderSignupPage);

// Login and signup actions
router.post('/login', isNotAuthenticated, loginValidation, handleValidationErrors, authController.login);
router.post('/signup', isNotAuthenticated, registerValidation, handleValidationErrors, authController.signup);

// Protected routes (authenticated)
router.get('/logout', isAuthenticated, authController.logout);
router.get('/profile', isAuthenticated, authController.renderProfile);
router.post('/profile', isAuthenticated, authController.updateProfile);
router.post('/change-password', isAuthenticated, authController.changePassword);

module.exports = router;
