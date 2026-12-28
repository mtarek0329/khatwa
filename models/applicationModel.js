const db = require('../config/db');

// Create a new application
const createApplication = async (userId, listingId) => {
  const [rows] = await db.execute(
    'INSERT INTO applications (user_id, listing_id) VALUES (?, ?)',
    [userId, listingId]
  );
  return rows.insertId; // Return the new application's ID
};

// Get all applications (Admin only)
const getAllApplications = async () => {
  const [rows] = await db.execute('SELECT * FROM applications');
  return rows;
};

// Get applications for a specific listing (Employers only)
const getApplicationsForListing = async (listingId, employerId) => {
  const [rows] = await db.execute(
    `SELECT a.id, a.user_id, a.status, a.applied_at
     FROM applications a
     JOIN listings l ON a.listing_id = l.id
     WHERE a.listing_id = ? AND l.posted_by = ?`,
    [listingId, employerId]
  );
  return rows;
};

// Get applications by a specific job seeker (Admin only)
const getApplicationsByJobSeeker = async (userId) => {
  const [rows] = await db.execute(
    `SELECT a.id, a.listing_id, a.status, a.applied_at
     FROM applications a
     WHERE a.user_id = ?`,
    [userId]
  );
  return rows;
};

// Update application status (Employers only)
const updateApplicationStatus = async (applicationId, status, employerId) => {
  const [rows] = await db.execute(
    `UPDATE applications a
     JOIN listings l ON a.listing_id = l.id
     SET a.status = ?
     WHERE a.id = ? AND l.posted_by = ?`,
    [status, applicationId, employerId]
  );
  return rows.affectedRows; // Returns number of rows updated
};

module.exports = {
  createApplication,
  getAllApplications,
  getApplicationsForListing,
  getApplicationsByJobSeeker,
  updateApplicationStatus,
};
