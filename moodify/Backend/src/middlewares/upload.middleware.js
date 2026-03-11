const multer = require('multer')

const storage = multer.memoryStorage()

const upload = multer({

    storage:storage,
    limits:{
        fileSize: 1024*1024*25 //10mb
    }
})

module.exports = upload