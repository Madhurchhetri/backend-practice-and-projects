const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username :{
        type : String,
        required : [true, "username is required"],
        unique:[true,"username is already exists"]
    },
    email:{
        type : String,
        required : [true, "email is required"],
        unique:[true,"email is already exists"]
    },
    password:{
        type : String,
        required : [true, "password is required"],
    },
    bio:String,
    profilePicture:{
        type : String,
        default : "https://www.pngall.com/wp-content/uploads/5/Profile-PNG-High-Quality-Image.png"
    }
})

const userModel = mongoose.model("user", userSchema)

module.exports = userModel;