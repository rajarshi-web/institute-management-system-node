const mongoose = require('mongoose');


const examSchema = new mongoose.Schema({
batch: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Batch' 
},
name: String,
date: Date,
duration: Number,
totalMarks: Number,
marks: [{
            student: { 
                type: mongoose.Schema.Types.ObjectId, 
                ref: 'User' 
            },
            score: Number
    }]
});
module.exports = mongoose.model('Exam', examSchema);