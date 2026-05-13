const Users = require('../models/Users');

class usersController {

    createUser = async (req, res) => {
        const { username, email, age, bio } = req.body;
        const user = await Users.create({ username, email, age, bio });
        res.status(201).json({ user });
    }

    getUserById = async (req, res) => {
        const id = req.params.id;
        const user = await Users.findById(id);
        if (!user) {
            return res.status(404).json("User not found");
        }
        res.status(200).json({ user });
    }
    updateUser = async (req, res) => {
        const id = req.params.id;
        const user = await Users.findById(id);
        if (!user) {
            return res.status(404).json("User not found"); 
        }
        const { username, email, age, bio } = req.body;
        user.username = username || user.username;
        user.email = email || user.email;
        user.age = age || user.age;
        user.bio = bio || user.bio;
        await user.save();

        res.status(200).json(user);
    }

    removeUser = async (req, res) => {
        const id = req.params.id;
        const user = await Users.findById(id);
        if (!user) {
            return res.status(404).json("User not found");
        }
        await Users.findByIdAndDelete(id);
        res.status(200).json("User deleted successfully");
    }
}

module.exports = new usersController();