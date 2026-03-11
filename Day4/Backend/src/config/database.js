const mongoose = require('mongoose')

async function connectToDB(){
    await mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("connect to the database");
        
    })
}

module.exports = connectToDB