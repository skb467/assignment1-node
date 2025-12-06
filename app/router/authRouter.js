const express = require('express');
const authController = require('../controller/authController');
const AuthCheck = require('../middleware/authCheck');
const AdminAuth = require('../middleware/adminAuth')

const router = express.Router();


router.post('/register', authController.Register)
router.post('/verify-email', authController.VerifyEmail)
router.post('/login', authController.Login)

//auth protected route
router.get('/dashboard', AuthCheck, authController.Dashboard)
router.get('/all-users', AuthCheck, AdminAuth, authController.allUsers)
router.delete('/delete-user/:id', AuthCheck, AdminAuth, authController.deleteUsers)
router.get('/profile/:id', AuthCheck, authController.profile)
router.post('/update-profile/:id', AuthCheck, authController.updateProfile)


module.exports = router;


