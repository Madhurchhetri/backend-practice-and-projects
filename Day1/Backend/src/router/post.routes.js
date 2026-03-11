const express = require('express');
// const postModel = require('../models/post.model');
const postController = require('../controllers/post.controller')
const postRouter = express.Router()
const multer = require('multer')
const upload = multer({storage : multer.memoryStorage()})
const identifyUser = require('../middlewares/auth.middleware')

postRouter.post("/", upload.single("image"), identifyUser, postController.createPost)
postRouter.post("/like/:postId", identifyUser, postController.likePostController)

postRouter.get('/', identifyUser, postController.getPostController)
postRouter.get('/details/:postId', identifyUser, postController.getPostDetails)


module.exports = postRouter;