const mongoose = require('mongoose');

// Create userSchema.
const userSchema = new mongoose.Schema({
    username: {type: String, required: [true, 'Username is required'], unique: true},
    created: {type: Date, required: [true, 'Created date is required']},
    salt: {type: String},
    hash: {type: String, required: [true, 'Hash is required']},
    userid: {type: Number, required: [true, 'Userid is required']},
    following: [{type: String}],
    google: {id: String, email: String}
});

module.exports = userSchema;