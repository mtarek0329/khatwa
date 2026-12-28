const db = require('../config/db'); // Database connection
const bcrypt = require('bcryptjs');

// Columns that are safe to return from the API (no password hash)
const PUBLIC_COLUMNS = 'id, name, email, role, status, created_at';

// Create a new user
const createUser = async (name, email, password, role) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  const [rows] = await db.execute(
    'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
    [name, email, hashedPassword, role]
  );
  return rows.insertId; // Return the new user's ID
};

// Find a user by email (includes the password hash, needed for login)
const findUserByEmail = async (email) => {
  const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
  return rows[0];
};

// Find a user by ID
const findUserById = async (id) => {
  const [rows] = await db.execute(`SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = ?`, [id]);
  return rows[0];
};

// Update user profile
const updateUserProfile = async (id, name, email) => {
  const [rows] = await db.execute(
    'UPDATE users SET name = ?, email = ? WHERE id = ?',
    [name, email, id]
  );
  return rows.affectedRows; // Number of affected rows
};

const getAllUsers = async () => {
    const [rows] = await db.execute(`SELECT ${PUBLIC_COLUMNS} FROM users`);
    return rows;  // Returns all users, including deleted ones.
};



// Delete a user (Admin only)
const deleteUser = async (id) => {
    const [rows] = await db.execute('DELETE FROM users WHERE id = ?', [id]);
    return rows;  // Directly deletes the user from the database.
};


// Employer dashboard (Fetch listings created by the employer)
const getEmployerDashboard = async (employerId) => {
  const [rows] = await db.execute(
    'SELECT id, title, description, category, location, salary, created_at FROM listings WHERE posted_by = ?',
    [employerId]
  );
  return rows;
};

// Update user role
const updateUserRole = async (id, role) => {
  const [rows] = await db.execute('UPDATE users SET role = ? WHERE id = ?', [role, id]);
  return rows.affectedRows; // Number of affected rows
};

// Update user status (active/inactive)
const updateUserStatus = async (id, status) => {
  const [rows] = await db.execute('UPDATE users SET status = ? WHERE id = ?', [status, id]);
  return rows.affectedRows; // Number of affected rows
};

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  updateUserProfile,
  getAllUsers,
  deleteUser,
  getEmployerDashboard,
  updateUserRole,
  updateUserStatus,
};
