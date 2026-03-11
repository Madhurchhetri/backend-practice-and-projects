const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    username:{
        type: String,
        required:[true,"username is requires"],
        unique:[true, "username must be unique"]
    },
    email:{
         type: String,
        required:[true,"email is requires"],
        unique:[true, "email must be unique"]
    },
    password:{
        type:String,
         required:[true,"password is requires"],
         select : false
    }
})

const userModel = mongoose.model('users', userSchema)

module.exports = userModel