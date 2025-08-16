const userSchema = require('./schemas/userSchema');
mongoose = require('mongoose');
const User = mongoose.model('user', userSchema);

// Function to get following.
const getFollowing = async (req, res) => {
    let curUsername = req.params.user || req.username;
    try{
        const user = await User.findOne({username: curUsername});
        if (!user) {
            return res.status(404).send({ message: "fail to find user" });
        } else {
            res.send({ username: user.username, following: user.following });
        }
    } catch(error) {
        console.error("Database error:", error);
        res.status(500).send({ message:error });
    }
}

// Function to put following.
const putFollowing = async (req, res) => {
    try {
        let user = await User.findOne({ username: req.username });
        if (!user) {
            return res.status(404).send({ error: "fail to find user" });
        }
        if (user.following.includes(req.params.user)) {
            return res.status(400).send({ error: 'Already follow this user.' });
        }
        let followUser = await User.findOne({ username: req.params.user });
        if (!followUser) {
            return res.status(404).send({ error: 'Follow User not found.' });
        }
        user.following.push(req.params.user);
        await user.save();
        res.status(200).send({ username: user.username, following: user.following});
    } catch (error) {
        console.error("Database error:", error);
        res.status(500).send({ error: 'Internal server error' });
    }
}

// Function to delete following.
const deleteFollowing = async (req, res) => {
    try {
        let user = await User.findOne({ username: req.username });
        if (!user) {
            return res.status(404).send({ error: 'fail to find user' });
        } else {
            user.following = user.following.filter((username) => {return username !== req.params.user;});
            await user.save();
            res.status(200).send({ username: user.username, following: user.following});
        }
    } catch( error) {
        console.error("Database error:", error);
        res.status(500).send({ error: 'Internal server error' });
    }
}

module.exports = (app) => {
    app.get('/following/:user?', getFollowing);
    app.put('/following/:user', putFollowing);
    app.delete('/following/:user', deleteFollowing);
}