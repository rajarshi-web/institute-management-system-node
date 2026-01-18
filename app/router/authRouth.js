const express = require('express');
const authController = require('../controller/authController');
const AuthCheck = require('../middleware/authCheck');

const router = express.Router();


router.post('/register', authController.Register)
router.post('/verify-email', authController.VerifyEmail)
router.post('/login', authController.Login)
router.post('/reset-password-link', authController.resetPasswordLink);
router.post('/reset-password/:id/:token', authController.resetPassword);

//auth protected route
router.post('/update-password', AuthCheck, authController.updatePassword)
router.get('/dashboard', AuthCheck, authController.Dashboard)
router.post("/refresh-token",apiController.refreshToken);


module.exports = router;