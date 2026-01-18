const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
name: { 
    type: String, 
    required: true 
},
description: String,
duration: String,
fees: Number
}, { timestamps: true });
module.exports = mongoose.model('course', courseSchema);