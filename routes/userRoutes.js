const express = require('express');
const router = express.Router();

// Destructure your controller functions
const { 
    getUsers, 
    getUser, 
    addUser, 
    editUser, 
    removeUser 
} = require('../controllers/userController');

// Import your middleware
const validateUser = require('../middlewares/validateUser');

// Routes
router.get('/', getUsers);                // Fetch all users
router.get('/:id', getUser);              // Fetch a single user by ID
router.post('/', validateUser, addUser);  // Create a user (with validation)
router.put('/:id', editUser);             // Update a user
router.delete('/:id', removeUser);        // Delete a user

module.exports = router;