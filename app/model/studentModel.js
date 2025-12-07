const mongoose = require('mongoose');
const {Schema} = mongoose;


const studentSchema = new Schema ({
    name:{
        type: String,
        required :[true,'Please Add a Name']
    },
    email: {
        type: String,
        required :true,
        unique: [true,'Email Already Exists']
    },
    phone: {
        type: String,
        required: true,
        unique:[true, 'User already created with this phone number']
    },
    address: {
        type: String,
        required:true
    }
}, {
    timestamps:true 
    
})


const studentModel = mongoose.model('student',studentSchema);

module.exports = studentModel;