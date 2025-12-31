const express = require('express');

const{ addUser, getAllUsers, getUserById, updateUser, deleteUser } = require('../controller/user.controller');
const router = express.Router();

// Route to add a new user
router.post('/add', addUser);

// Route to get all users
router.get('/all', getAllUsers);

//route to get user by id
router.get('/:userId', getUserById);


//route to update user by id
router.put('/:userId', updateUser);

//route to delete user by id
router.delete('/:userId', deleteUser);
module.exports = router;