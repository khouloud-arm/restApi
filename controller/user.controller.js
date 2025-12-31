const User = require('../models/User');

// Add a new user
exports.addUser =  async(req, res) => {
    try {
        //console.log(req.body);
        const { name, email, password, phone } = req.body;
        const newUser = new User({ name, email, password, phone });
        await newUser.save();
        res.status(201).json({msg:'User added successfully',newUser});
    } catch (error) {
        res.status(500).json({ msg: 'Server error', error });
    }
};

// Get all users
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find();            
        res.status(200).json({msg:"list of users", users});
    } catch (error) {
        res.status(500).json({ msg: 'Server error', error });
    }
};

// Get user by ID
exports.getUserById = async (req, res) => {
    try {
        const {userId} = req.params;
        const usertoget = await User.findById(userId);
        if (!usertoget) {
            return res.status(404).json({ msg: 'User not found' });
        }
        res.status(200).json({msg:"User found", user: usertoget});
    } catch (error) {
        res.status(500).json({ msg: 'Server error', error });
    }
};

//update user
exports.updateUser = async (req, res) => {
    try {
        const { userId } = req.params;
        const updatedUser = await User.findByIdAndUpdate(userId,{$set:{...req.body}},{ new: true });
        if (!updatedUser) {
            return res.status(404).json({ msg: 'User not found' });
        }
        res.status(200).json({msg:"User updated", user: updatedUser});
    } catch (error) {
        res.status(500).json({ msg: 'Server error', error });
    }
};

//delete user
exports.deleteUser = async (req, res) => {
    try {
        const { userId } = req.params;  
        const deletedUser = await User.findByIdAndDelete(userId);
        if (!deletedUser) {
            return res.status(404).json({ msg: 'User not found' });
        }
        res.status(200).json({msg:"User deleted", user: deletedUser});
    } catch (error) {
        res.status(500).json({ msg: 'Server error', error });
    }
};