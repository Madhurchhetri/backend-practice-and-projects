require('dotenv').config()
const connectToDB = require('./src/config/database')
const app = require('./src/app')

connectToDB()

app.listen(3000,()=>{
    console.log("server is runing on port 3000");
    
})