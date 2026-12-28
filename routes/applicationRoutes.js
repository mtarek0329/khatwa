const express = require('express');
const router = express.Router();
const applicationController = require('../controllers/applicationController');
const { verifyToken, isAdmin, isEmployer, isJobSeeker } = require('../middleware/authmiddleware');

// Job Seeker: Apply for a job
router.post('/apply', verifyToken, isJobSeeker, applicationController.applyForJob);

// Get all applications
router.get('/', verifyToken, applicationController.getAllApplications);

// Employer: Get applications for a specific listing
router.get('/listing/:listingId', verifyToken, isEmployer, applicationController.getApplicationsByListing);

// Admin: Get applications by a specific job seeker
router.get('/jobseeker/:userId', verifyToken, isAdmin, applicationController.getApplicationsByJobSeeker);

// Employer: Update application status
router.put('/:id/status', verifyToken, isEmployer, applicationController.updateApplicationStatus);

module.exports = router;
