const userModel = require('../models/user.model')
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")


 async function registerController(req,res) {
    const {username,email,password,bio,profilePicture} = req.body;

    const existingUser = await userModel.findOne(
        {$or :[
            {username},
            {email}
        ]}
    )
    if(existingUser){
        return res.status(409).json({
            message :"user already exists" + (existingUser.email === email ? "email already exist" : "username already exist")
        })
    }

    const hashedPassword = await bcrypt.hash(password,10)

    const user = await userModel.create({
        username,
        email,
        password : hashedPassword,
        bio,
        profilePicture
    })
    const token = jwt.sign( {
            id: user._id,
            username : user.username
        },process.env.JWT_SECRET,{expiresIn:"1d"})

        res.cookie("token", token,{
             httpOnly: true,
    secure: false,       // localhost me false
    sameSite: "lax"
        }

        )

    res.status(201).json({
        message : "user created successfully",
        user : {
            id : user._id,
            username : user.username,
            email : user.email,
            bio : user.bio,
            profilePicture : user.profilePicture
        }
    })
}

async function loginController(req,res) {
    const {email,username,password} = req.body;

    const user = await userModel.findOne({
        $or : [
           {username},
           {email}
        ]
    })

    if(!user){
        return res.status(404).json({
            message : "user not found"
        })
    }

    const isPasswordValid = await bcrypt.compare(password,user.password)

    if(!isPasswordValid){
        return res.status(401).json({
            message : "invalid password"
        })
    }

    const token = jwt.sign( {
        id: user._id,
        username : user.username
    },process.env.JWT_SECRET,{expiresIn:"1d"})
        
    res.cookie("token", token,{
         httpOnly: true,
    secure: false,       // localhost me false
    sameSite: "lax"
    })
    res.status(200).json({
        message : "login successful",
        user : {
            id : user._id,
            username : user.username,
            email : user.email,
            bio : user.bio,
            profilePicture : user.profilePicture
        }
    })
}

async function getMeController(req, res) {
    const userId = req.user.id

    const user = await userModel.findById(userId)

    res.status(200).json({
        user: {
            username: user.username,
            email: user.email,
            bio: user.bio,
            profileImage: user.profileImage
        }
    })
}

module.exports = {
    getMeController,
    registerController,
    loginController
}