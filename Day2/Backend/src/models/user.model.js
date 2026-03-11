const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:[true, "Username is required"],
        unique:[true, "Username is already taken"]
    },
    email:{
        type:String,
        required:[true, "Email is required"],
        unique:[true, "Email is already taken"]
    },
    password:{
        type:String,
        required:[true, "Password is required"]
    },
    contactnumber:{
        type:String,
        required:[true, "Contact number is required"],
        unique:[true, "Contact number is already taken"]
    },
    profilePicture:{
        type:String,
        default:"https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png"
    }


})

const userModel = mongoose.model("user", userSchema);
module.exports = userModel;