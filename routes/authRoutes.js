const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { verifyToken, isAdmin, isEmployer, isJobSeeker } = require('../middleware/authmiddleware');

// User registration and login
router.post('/register', authController.registerUser);
router.post('/login', authController.loginUser);

// User profile update (accessible only to authenticated users)
// For job seekers
router.put('/profile', verifyToken, isJobSeeker, authController.updateUser);

// For employers
router.put('/profile/employer', verifyToken, isEmployer, authController.updateUser);


// Admin routes (e.g., fetching all users, deleting a user)
router.get('/admin/users', verifyToken, isAdmin, authController.getAllUsers);
router.get('/admin/user/:id', verifyToken, isAdmin, authController.getUserById);  // Added this route
router.delete('/admin/user/:id', verifyToken, isAdmin, authController.deleteUser);

// Employer-specific route
router.get('/employer/dashboard', verifyToken, isEmployer, authController.getEmployerDashboard);

module.exports = router;
