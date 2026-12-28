const db = require('../config/db');

// Create a new listing
const createListing = async (title, description, category, location, salary, postedBy) => {
  const [rows] = await db.execute(
    'INSERT INTO listings (title, description, category, location, salary, posted_by) VALUES (?, ?, ?, ?, ?, ?)',
    [title, description, category, location, salary, postedBy]
  );
  return rows.insertId;
};

// Get all listings
const getAllListings = async () => {
  const [rows] = await db.execute('SELECT * FROM listings');
  return rows;
};

// Get a listing by ID
const getListingById = async (id) => {
  const [rows] = await db.execute('SELECT * FROM listings WHERE id = ?', [id]);
  return rows[0];  // Returns the listing or null if not found
};

// Update a listing (Only the employer who posted it can update)
const updateListing = async (id, title, description, category, location, salary, postedBy) => {
  const [rows] = await db.execute(
    'UPDATE listings SET title = ?, description = ?, category = ?, location = ?, salary = ? WHERE id = ? AND posted_by = ?',
    [title, description, category, location, salary, id, postedBy]
  );
  return rows.affectedRows;  // Returns 0 if no rows were affected (not the correct employer)
};

// Delete a listing (Only the employer who posted it can delete)
const deleteListing = async (id, postedBy) => {
  const [rows] = await db.execute(
    'DELETE FROM listings WHERE id = ? AND posted_by = ?',
    [id, postedBy]
  );
  return rows.affectedRows;  // Returns 0 if no rows were affected (not the correct employer)
};

module.exports = {
  createListing,
  getAllListings,
  getListingById,
  updateListing,
  deleteListing,
};
