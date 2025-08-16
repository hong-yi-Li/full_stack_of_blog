const auth = require('./src/auth');
const articles = require('./src/articles');
const following = require('./src/following');
const profile = require('./src/profile');

const bodyParser = require('body-parser');
const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const userSchema = require('./src/schemas/userSchema');
const profileSchema = require('./src/schemas/profileSchema');
const User = mongoose.model('user', userSchema);
const Profile = mongoose.model('profile', profileSchema);

const app = express();
app.enable('trust proxy');
const port = process.env.PORT || 3000;

app.use(cors({
    origin: "https://comp431hl93finalfront.surge.sh",
    credentials: true
}));

app.use(bodyParser.json());
app.use(cookieParser());

auth(app);
articles(app);
profile(app);
following(app);

// Start the server.
const server = app.listen(port, () => {
     const addr = server.address();
     console.log(`Server listening at http://${addr.address}:${addr.port}`)
});