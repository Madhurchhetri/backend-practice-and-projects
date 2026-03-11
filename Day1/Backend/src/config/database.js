const mongoose = require('mongoose');

async function connectToDB(){
   await  mongoose.connect(process.env.MONGO_URI)

   console.log("connect to the db");
   
}

module.exports = connectToDB;