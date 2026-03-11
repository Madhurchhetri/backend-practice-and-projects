const userModel = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


async function registerController (req, res) {
    const { username, email, password, contactnumber } = req.body;

    const isAlreadyExist = await userModel.findOne({ $or: [{ username }, { email }, { contactnumber }] })
    if (isAlreadyExist) {
        return res.status(400).json({
  message:
    isAlreadyExist.username === username
      ? "Username already exists"
      : isAlreadyExist.email === email
      ? "Email already exists"
      : "Contact number already exists",
})
    }

    const hasPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        username,
        email,
        password: hasPassword,
        contactnumber
        
    })
    const token = jwt.sign({ 
        id: user._id,
        username: user.username
     }, process.env.JWT_SECRET, { expiresIn: "1d" })

    res.cookie("token", token)

    res.status(201).json({ message: "User registered successfully",
        user: {
            username: user.username,
            email: user.email,
            contactnumber: user.contactnumber,
        }
     })
}


async function loginController (req, res)  {
    const { email, password, username } = req.body;
    
    const user = await userModel.findOne({
        $or: [{ username: username },
             { email: email }]
    })
    if (!user) {
        return res.status(404).json({ 
            message: "User not found"
         })
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
        return res.status(400).json({
            message: "Invalid password"
        })
    }

    const token = jwt.sign({ 
        id: user._id,
        username: user.username,

     }, process.env.JWT_SECRET, { expiresIn: "1d" })
    res.cookie("token", token)
    res.status(200).json({
        message: "User logged in successfully",
        user: {
            username: user.username,
            email: user.email,
            contactnumber: user.contactnumber,
            
        }
    })
}

module.exports = {
    registerController,
    loginController
}