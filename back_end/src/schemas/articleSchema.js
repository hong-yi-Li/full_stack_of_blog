const mongoose = require('mongoose');

// Create articleSchema.
const articleSchema = new mongoose.Schema({
    author: {type: String, required: [true, 'Author is required']},
    userid: {type: Number, required: [true, 'Userid is required']},
    id: {type: Number, required: [true, 'Article id is required'], unique: true},
    title:{type: String},
    text: {type: String},
    comments: {type: [{id: Number, author: String, content: String,}]}, 
    date: {type: Date, required: [true, 'Date is required']},
    image: {type: String}
});

module.exports = articleSchema;