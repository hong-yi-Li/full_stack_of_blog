const profileSchema = require('./schemas/profileSchema');
const userSchema = require('./schemas/userSchema');
const mongoose = require('mongoose');
const Profile = mongoose.model('profile', profileSchema);
const User = mongoose.model('user', userSchema);
const md5 = require('md5');

const multer = require('multer');
const stream = require('stream');
const cloudinary = require('cloudinary').v2;
const upload = multer({ storage: multer.memoryStorage() });
cloudinary.config({ cloud_name: process.env.CLOUD_NAME, api_key: process.env.API_KEY, api_secret: process.env.API_SECRET});

// Function to get headline.
const getHeadline = async (req, res) => {
    let username = req.params.user || req.username;
    try {
        const userProfile = await Profile.findOne({username: username});
        if (!userProfile) {
            return res.status(404).send({ message: "fail to find user" });
        } else {
            res.send({ username: userProfile.username, headline: userProfile.headline });
        }
    } catch (error) {
        console.error("Database error:", error);
        res.status(500).send({ message:error });
    }
}

// Function to put headline.
const putHeadline = async (req, res) => {
    try {
        let user = await Profile.findOne({ username: req.username});
        if (!user) {
            return res.status(404).send({ error: 'fail to find user' });
        } else {
            user.headline = req.body.headline;
            await user.save();
            res.status(200).send({ username: req.username, headline: req.body.headline });
        }
    } catch (error) {
        console.error("Database error:", error);
        res.status(500).send({ error: 'Internal server error' });
    }
}

// Function to get email.
const getEmail = async (req, res) => {
    let username = req.params.user || req.username;
    try {
        const userProfile = await Profile.findOne({username: username});
        if (!userProfile) {
            return res.status(404).send({ message: "fail to find user" });
        } else {
            res.send({ username: userProfile.username, email: userProfile.email });
        }         
    } catch (error) {
        console.error("Database error:", error);
        res.status(500).send({ message:error });
    }
}

// Function to put email.
const putEmail = async (req, res) => {
    try {
        let user = await Profile.findOne({ username: req.username});
        if (!user) {
            return res.status(404).send({ error: 'fail to find user' });
        } else {
            user.email = req.body.email;
            await user.save();
            res.status(200).send({ username: req.username, email: req.body.email });
        }
    } catch (error) {
        console.error("Database error:", error);
        res.status(500).send({ error: 'Internal server error' });
    }
};

// Function to get date of birth.
const getDob = async (req, res) => {
    let username = req.params.user || req.username;
    try {
        const userProfile = await Profile.findOne({username: username});
        if (!userProfile) {
            return res.status(404).send({ message: "fail to find user" });
        } else {
            const date = new Date(userProfile.dob);
            res.send({ username: userProfile.username, dob: date.toUTCString()}) 
        }        
    } catch (error) {
        console.error("Database error:", error);
        res.status(500).send({ message:error });
    }
};

// Function to get zipcode.
const getZipcode = async (req, res) => {
    let username = req.params.user || req.username;
    try {
        const userProfile = await Profile.findOne({username: username});
        if (!userProfile) {
            return res.status(404).send({ message: "fail to find user" });
        } else {
            res.send({ username: userProfile.username, zipcode: userProfile.zipcode });
        }
    } catch (error) {
        console.error("Database error:", error);
        res.status(500).send({ message:error });
    }
};

// Function to put zipcode.
const putZipcode = async (req, res) => {
    try {
        let user = await Profile.findOne({ username: req.username});
        if (!user) {
            return res.status(404).send({ error: 'fail to find user' });
        } else {
            user.zipcode = req.body.zipcode;
            await user.save();
            res.status(200).send({ username: req.username, zipcode: req.body.zipcode });
        } 
    } catch (error) {
        console.error("Database error:", error);
        res.status(500).send({ error: 'Internal server error' });
    }
};

// Function to get phone.
const getPhone = async (req, res) => {
    let username = req.params.user || req.username;
    try {
        const userProfile = await Profile.findOne({username: username});
        if (!userProfile) {
            return res.status(404).send({ message: "fail to find user" });
        } else {
            res.send({ username: userProfile.username, phone: userProfile.phone });
        }
    } catch (error) {
        console.error("Database error:", error);
        res.status(500).send({ message:error });
    }
};

// Function to put phone.
const putPhone = async (req, res) => {
    try {
        let user = await Profile.findOne({ username: req.username});
        if (!user) {
            return res.status(404).send({ error: 'fail to find user' });
        } else {
            user.phone = req.body.phone;
            await user.save();
            res.status(200).send({ username: req.username, phone: req.body.phone });
        }
    } catch (error) {
        console.error("Database error:", error);
        res.status(500).send({ error: 'Internal server error' });
    }
}

// Function to get avatar.
const getAvatar = async (req, res) => {
    let username = req.params.user || req.username;
    try {
        const userProfile = await Profile.findOne({username: username});
        if (!userProfile) {
            return res.status(404).send({ message: "fail to find user" });
        } else {
            res.send({ username: userProfile.username, avatar: userProfile.avatar });
        }
    } catch (error) {
        console.error("Database error:", error);
        res.status(500).send({ message:error });
    }
}

async function uploadImageToCloudinary(file) {
    return new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream({ resource_type: 'auto' }, (error, result) => {
            console.log('error', error);
            if (error) {
                reject(error);
            } else {
                resolve(result.url);
            }
        }).end(file.buffer);
    });
}

// Function to put avatar.
const putAvatar = async (req, res) => {
    try{
        let imageUrl = null;
        if(req.file) {
            imageUrl = await uploadImageToCloudinary(req.file);
        }
        let user = await Profile.findOne({ username: req.username });
        if (!user) {
            return res.status(404).send({ error: 'fail to find user' });
        } else {
            user.avatar = imageUrl;
            await user.save();
            res.status(200).send({ username: req.username, avatar: imageUrl });
        }
    }catch(error){
        console.log(error);
    }
};

const getProfile = async (req, res) => {
    let username = req.params.user || req.username;
    try {
        const userProfile = await Profile.findOne({username: username});
        const user = await User.findOne({username: username});

        if (!userProfile) {
            return res.status(404).send({ message: "User not found" });
        } else {
            res.send({ username: userProfile.username, dob: userProfile.dob, email: userProfile.email,
                zipcode: userProfile.zipcode, phone: userProfile.phone, headline: userProfile.headline,
                 image: userProfile.avatar, password: user.hash, accountname: userProfile.accountname, userid: user.userid})
        }
    } catch (error) {
        console.error("Database error:", error);
        res.status(500).send({ message:error });
    }

}

module.exports = (app) => {
    app.get('/headline/:user?', getHeadline);
    app.put('/headline', putHeadline);
    app.get('/email/:user?', getEmail);
    app.put('/email', putEmail);
    app.get('/dob/:user?', getDob);
    app.get('/zipcode/:user?', getZipcode);
    app.put('/zipcode', putZipcode);
    app.get('/phone/:user?', getPhone);
    app.put('/phone', putPhone);
    app.get('/avatars/:user?', getAvatar);
    app.put('/avatar', upload.single('image'), putAvatar);
    app.get('/profile/:user?', getProfile);
}