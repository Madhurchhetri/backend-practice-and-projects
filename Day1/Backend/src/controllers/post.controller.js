const postModel = require('../models/post.model');
const ImageKit  = require('@imagekit/nodejs')
const {toFile} = require('@imagekit/nodejs')
const jwt = require('jsonwebtoken')
const likeModel = require('../models/like.model')

const imagekit = new ImageKit({
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY,
})

async function createPost(req,res){
    console.log(req.body, req.file);

    // const token = req.cookies.token 

    // if(!token){
    //     return res.status(401).json({
    //         message : "token not provided ,Unauthorized access"
    //     })
    // }

    //     let decoded = null;
    // try{
    //      decoded = jwt.verify(token, process.env.JWT_SECRET)
    // }catch(err){
    //      console.log("DB ERROR:", err);
    //     return res.status(401).json({
    //         message : "user not authenticated"
    //     })
    // }

    // console.log(decoded);
    
    

    const file = await imagekit.files.upload({
        file : await toFile(Buffer.from(req.file.buffer),'file'),
        fileName : "test",
        folder:"cohort-2-practice1"
    })
    // res.send(file)
    const post = await postModel.create({
        caption : req.body.caption,
        imgUrl : file.url,
        // user : decoded.id
        user: req.user.id
        
    })

    console.log("Image URL:", file.url);
    res.status(201).json({
        message : "post created successfully",
        post
    })
}

async function getPostController(req,res){
   

    // const userId = decoded.id
    const userId = req.user.id

    const posts = await postModel.find({
        user : userId
    })
   res.status(200).json({
    message : "posts fetched successfully",
    posts
   })
}

async function getPostDetails(req,res){
   
    // const userId = decoded.id
    const userId = req.user.id
    const postId = req.params.postId
    const post = await postModel.findById(postId)

    if(!post){
        return res.status(404).json({
            message : "post not found"
        })
    }

    const isValidUser = post.user.toString() === userId

    if(!isValidUser){
        return res.status(403).json({
            message : "forbidden content"
        })
    }

    res.status(200).json({
        message : "post details fetched successfully",
        post
    })
}

async function likePostController(req,res){
    const username = req.user.username
    const postId = req.params.postId
    
    const post = await postModel.findById(postId)

    if(!post){
        return res.status(404).json({
            message : "post not found"
        })
    }

    const like = await likeModel.create({
        post : postId,
        user : username
    })

    res.status(200).json({
        message : "post liked successfully",
        like
    })
}

module.exports = {createPost,
    getPostController,
    getPostDetails,
    likePostController
}