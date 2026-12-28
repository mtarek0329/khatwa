const Application = require('../models/applicationModel');

// Job Seeker: Apply for a job
const applyForJob = async (req, res) => {
  const { listingId } = req.body;
  const userId = req.user.id; // Job seeker ID from the token
  try {
    const applicationId = await Application.createApplication(userId, listingId);
    return res.status(201).json({ message: 'Application submitted successfully', applicationId });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Failed to apply for the job' });
  }
};

// Admin: Get all applications
const getAllApplications = async (req, res) => {
  try {
    const applications = await Application.getAllApplications();
    return res.status(200).json(applications);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Failed to fetch applications' });
  }
};

// Employer: Get applications for a specific listing
const getApplicationsByListing = async (req, res) => {
  const { listingId } = req.params;
  const employerId = req.user.id;
  try {
    const applications = await Application.getApplicationsForListing(listingId, employerId);
    return res.status(200).json(applications);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Failed to fetch applications' });
  }
};

// Admin: Get applications by a specific job seeker
const getApplicationsByJobSeeker = async (req, res) => {
  const { userId } = req.params;
  try {
    const applications = await Application.getApplicationsByJobSeeker(userId);
    return res.status(200).json(applications);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Failed to fetch applications' });
  }
};

// Employer: Update application status
const updateApplicationStatus = async (req, res) => {
  const { id } = req.params; // Application ID
  const { status } = req.body; // New status: 'pending', 'accepted', or 'rejected'
  const employerId = req.user.id;
  try {
    const result = await Application.updateApplicationStatus(id, status, employerId);
    if (!result) {
      return res.status(404).json({ error: 'Application not found or not authorized' });
    }
    return res.status(200).json({ message: 'Application status updated successfully' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Failed to update application status' });
  }
};

module.exports = {
  applyForJob,
  getAllApplications,
  getApplicationsByListing,
  getApplicationsByJobSeeker,
  updateApplicationStatus,
};
