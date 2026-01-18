const mongoose = require('mongoose');


const attendanceSchema = new mongoose.Schema({
batch: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Batch' 
},
date: Date,
present: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User' 
}],
absent: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User' 
}]
});
module.exports = mongoose.model('attendance', attendanceSchema);