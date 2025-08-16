const mongoose = require('mongoose');

// Create profileSchema.
const profileSchema = new mongoose.Schema({
    username: {type: String, required: [true, 'Username is required'], unique: true},
    accountname: {type: String},
    email: {type: String, required: [true, 'Email is required']},
    dob: {type: String},
    phone: {type: String},
    zipcode: {type: String},
    headline: {type: String},
    avatar:{type: String}
});

module.exports = profileSchema;