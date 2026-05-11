const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        require: true,
        trim: true
    },
    email: {
        type: String,
        require: true,
        unique: true,
        trim: true
    },
    phoneNumber: {
        type: String,
        require: true,
        unique: true
    },
    password: {
        type: String,
        unique: true
    },
    role : {
        type: String,
        enum: ['user', 'admin'],
        default: "user"
    },
    otp: {
        type: String,
        trim: true,
        // default: ()=>{
        //     return Math.round(Math.random() * 1e6).toString().padStart(6,"0");}
        },
    otpExpires: {
        type: Number,
        default: () => {
        return Date.now() + ( 100 * 60 * 1000)   
    }
},
    profilePicture: {
        secureUrl:{
            type: String,
            trim: true
        },
        profileId: {
            type: String,
            trim: true
        }
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    bankName: {
        type: String,
        trim: true
    },
    accountNumber: {
        type: String,
        trim: true,
        sparse : true
    },
     username: {
        type: String,
        default: function(){
        return `${this.fullName.slice(0,4).trim() +Math.round( Math.random() * 1e3)
            .toString().padStart(3,"0")}`;
     },
     },
    },
{timestamps:true},
);
const userModel = mongoose.model('userInfo', userSchema);

module.exports = userModel