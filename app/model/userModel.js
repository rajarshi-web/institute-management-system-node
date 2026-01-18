const mongoose = require('mongoose');
const aggregatePaginate = require('mongoose-aggregate-paginate-v2');

const userSchema = new mongoose.Schema({
 
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        required:true
    },
    role: { 
        type: String, 
        enum: ['admin','student','teacher'], 
        default:'student',
        required: false 
    },
    isAdmin:{
        type:Boolean,
        default:false
    },
    skills: { 
        type: String,
        required: false,
    }, // Only for freelancers
    avatar: { 
        type: String, 
        default: "" 
    },
    rating: { 
        type: Number, 
        default: 0 
    },
    is_verified:{
        type:Boolean,
        default:false
    }
},{timestamps:true});
userSchema.plugin(aggregatePaginate);
const UserModel = mongoose.model('user',userSchema);
module.exports = UserModel;