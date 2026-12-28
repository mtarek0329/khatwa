const express = require('express');
const router = express.Router();
const listingController = require('../controllers/listingController');
const { verifyToken, isEmployer } = require('../middleware/authmiddleware');

// Create a new listing (Employer Only)
router.post('/create', verifyToken, isEmployer, listingController.createListing);

// Get all listings (Public)
router.get('/', listingController.getAllListings);

// Get a specific listing by ID (Public)
router.get('/:id', listingController.getListingById);

// Update a listing (Employer Only)
router.put('/:id', verifyToken, isEmployer, listingController.updateListing);

// Delete a listing (Employer Only)
router.delete('/:id', verifyToken, isEmployer, listingController.deleteListing);

module.exports = router;
