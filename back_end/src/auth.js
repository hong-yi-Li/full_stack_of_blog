const mongoose = require('mongoose');
const userSchema = require('./schemas/userSchema');
const profileSchema = require('./schemas/profileSchema');
require('dotenv').config();
const User = mongoose.model('user', userSchema);
const Profile = mongoose.model('profile', profileSchema);
const md5 = require('md5');
const passport = require('passport');
const jwt = require('jsonwebtoken');
const session = require('express-session');
const GoogleStrategy = require('passport-google-oauth20').Strategy;


let sessionUser = {};
let cookieKey = "sid";

const isLoggedIn = (req, res, next) => {
    let sid = req.cookies[cookieKey];
    if (!req.cookies || !sid) {
        return res.sendStatus(401);
    }
    if (sessionUser[sid]) {
        req.username = sessionUser[sid];
        next();
    } else {
        return res.sendStatus(401);
    }
};

const login = async (req, res) => {
    let curUsername = req.body.username;
    let curPassword = req.body.password;

    if (!curUsername || !curPassword) {
        return res.sendStatus(400);
    }

    
    try {
        await mongoose.connect(process.env.MONGO_CONNECT_STRING);
        const user = await User.findOne({ username: curUsername });
        if (!user) {
            return res.sendStatus(401);
        }
        if (md5(user.salt + curPassword) === user.hash) {
            let sid = md5(new Date().getTime() + curUsername);
            sessionUser[sid] = curUsername;
            res.cookie(cookieKey, sid, { maxAge: 3600 * 1000, secure: true, sameSite: 'None'} );
            res.send({username: curUsername, result: 'success'});
        } else {
            res.sendStatus(401);
        }
    } catch (error) {

        console.error('Login error:', error);
        res.status(500).send('Internal server error');
    }

};

async function register(req, res) {
    console.log('Payload received', req.body);
    let username = req.body.username;
    let password = req.body.password;
    const dobPattern = /^\d{4}-\d{2}-\d{2}$/;
    if (!dobPattern.test(req.body.dob)) {
        return res.status(400).send('Format invalid, birthday should be of form yyyy-mm-dd');
    }
    if (!username || !password) {
        return res.sendStatus(400);
    }
    try {
        let salt = username + new Date().getTime();
        await mongoose.connect(process.env.MONGO_CONNECT_STRING);
        const userCount = await User.countDocuments();
        const userid = userCount + 1;
        const newUser = new User({ 
            username: username, 
            created: new Date(), 
            salt: salt, 
            hash: md5(salt + password), 
            userid: userid,
            following: []
        });
        await newUser.save();
        let dob = new Date(req.body.dob);
        const newProfile = new Profile({ 
            accountname: req.body.accountname, 
            username: username, 
            email: req.body.email, 
            dob: dob.getTime(),
            zipcode: req.body.zipcode, 
            phone: req.body.phone, 
            headline:"", 
            userid: userid, 
            avatar: ""
        });
        await newProfile.save();
        res.status(200).send({ username: username, result: 'success' });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).send({ error: error.message });
    }
}

const logout = (req, res) => {
    delete sessionUser[req.cookies[cookieKey]];
    res.send('OK');
};

const putPassword = async (req, res) => {
    try {
        let user = await User.findOne({ username: req.username});
        if (!user) {
            return res.status(404).send({ error: 'fail to find user' });
        } else {
            let salt = req.username + new Date().getTime();
            user.salt = salt;
            user.hash = md5(salt + req.body.password);
            await user.save();
            res.status(200).send({ username: req.username, result:"success" });
        }
    } catch (error) {
        console.error("Database error:", error);
        res.status(500).send({ error: 'Internal server error' });
    }
}

module.exports = (app) => {
    app.use(session({secret: 'doNotGuessTheSecret', resave: true, saveUninitialized: true }));
    app.use(passport.initialize());
    app.use(passport.session());
    
    passport.use(new GoogleStrategy({clientID: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: process.env.CALLBACKURL,},
      async function(accessToken, refreshToken, profile, cb) {
        sessionUser[accessToken] = profile.displayName;
        await mongoose.connect(process.env.MONGO_CONNECT_STRING);
        try {
            const existingProfile = await Profile.findOne({ 'username': profile.displayName });

            if (existingProfile) {
                const customUserObject = {
                    userId: profile.id,
                    accountname: profile.displayName,
                    username: profile.displayName,
                    email: profile.emails[0].value,
                    phone: existingProfile.phone,
                    zipcode: existingProfile.zipcode,
                    dob: existingProfile.dob,
                    password: existingProfile.password,
                    image: existingProfile.avatar,
                    sid: accessToken
                };
                return cb(null, customUserObject);
            }

            let salt = profile.displayName + new Date().getTime();
            let hash = md5(salt + profile.emails[0].value);
    
            // If user is not found, create a new user
            const newUser = new User({
                username: profile.displayName,
                google: {
                id: profile.id,
                token: accessToken
                },
                created: new Date(),
                salt: salt,
                hash: hash,
                userid: profile.id,
            });
            await newUser.save();

            const newProfile = new Profile({
                accountname: profile.displayName,
                username: profile.displayName,
                email: profile.emails[0].value,
                dob: null,
                zipcode: null,
                phone: null,
                headline: "",
                userid: profile.id,
                avatar: null
                });
            await newProfile.save();
    
            const customUserObject = {
                userId: profile.id,
                accountname: profile.displayName,
                username: profile.displayName,
                email: profile.emails[0].value,
                phone: null,
                zipcode: null,
                dob: null,
                password: null,
                image: "https://res.cloudinary.com/dcmxhpg3z/image/upload/v1701503767/o3av5d5bf5pww2uf1i4h.png",
                sid: accessToken,
            };
            cb(null, customUserObject);
        } catch (err) {
            cb(err, null);
        }
      }
    ));
    
    passport.serializeUser(function(customUserObject, done) { done(null, customUserObject); });
    passport.deserializeUser(function(user, done) {done(null, user);});

    app.get('/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

    app.get('/auth/google/callback', 
        passport.authenticate('google', { failureRedirect: '/login' }),
        function(req, res) {
            const token = jwt.sign({ user: req.user }, 'your_jwt_secret', { expiresIn: '2h' });
            res.redirect(`${process.env.FRONTEND_URL}/main?token=${token}`);
    });

    app.post('/login', login);
    app.post('/register', register);
    app.use(isLoggedIn);
    app.put('/logout', logout);
    app.put('/password', putPassword);
}