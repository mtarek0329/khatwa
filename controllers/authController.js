const User = require('../models/userModel');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Admin accounts can't be created through registration
const PUBLIC_ROLES = ['job_seeker', 'employer'];

// Register a new user
const registerUser = async (req, res) => {
  const { name, email, password, role } = req.body;
  if (!PUBLIC_ROLES.includes(role)) {
    return res.status(400).json({ error: 'Role must be job_seeker or employer' });
  }
  try {
    const existingUser = await User.findUserByEmail(email);
    if (existingUser) return res.status(400).json({ error: 'Email already exists' });

    const userId = await User.createUser(name, email, password, role);
    return res.status(201).json({ message: 'User registered successfully', userId });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
};

// Login a user
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findUserByEmail(email);  // Corrected function name

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: user.id, role: user.role }, process.env.SECRET_KEY, { expiresIn: '1h' });
        return res.status(200).json({ message: 'Login successful', token });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: 'Server error' });
    }
};


// Update user profile (Both Employer and Job Seeker)
const updateUser = async (req, res) => {
  const { name, email } = req.body;
  const userId = req.user.id;
  try {
    await User.updateUserProfile(userId, name, email);
    return res.status(200).json({ message: 'Profile updated successfully' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Failed to update profile' });
  }
};

// Get all users (Admin only)
const getAllUsers = async (req, res) => {
  try {
    const users = await User.getAllUsers();
    return res.status(200).json(users);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Failed to fetch users' });
  }
};

// Get user by ID (Admin only)
const getUserById = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await User.findUserById(id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    return res.status(200).json(user);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Failed to fetch user' });
  }
};

// Delete a user (Admin only)
const deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await User.deleteUser(id);
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'User not found' });
        }
        return res.status(200).json({ message: 'User deleted successfully' });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: 'Failed to delete user' });
    }
};

// Employer dashboard
const getEmployerDashboard = async (req, res) => {
  const employerId = req.user.id;
  try {
    const dashboardData = await User.getEmployerDashboard(employerId);
    return res.status(200).json(dashboardData);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Failed to fetch dashboard data' });
  }
};

module.exports = { 
  registerUser, 
  loginUser, 
  updateUser, 
  getAllUsers, 
  getUserById,  
  deleteUser, 
  getEmployerDashboard 
};
