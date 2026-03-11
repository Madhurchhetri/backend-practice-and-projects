const followModel = require('../models/follow.model')
const userModel = require('../models/user.model')

async function followUserController(req,res){

    
    const followerUsername = req.user.username
    const followingUsername = req.params.username

    if(followerUsername === followingUsername){
        return res.status(400).json({
            message : "you cannot follow yourself"
        })
    }

    const isFollowingExist = await userModel.findOne({
        username : followingUsername
    })

    if(!isFollowingExist){
        return res.status(404).json({
            message : "the user you are trying to follow does not exist"
        })
    }

    const isAlreadyFollowing = await followModel.findOne({
        follower : followerUsername,
        following : followingUsername
    })

    if(isAlreadyFollowing){
        return res.status(400).json({
            message : `you are already following ${followingUsername}`,
            follow : isAlreadyFollowing
        })
    }

    const followRecord = await followModel.create({
        follower : followerUsername,
        following : followingUsername
    })
    res.status(200).json({
        message : `you are now following ${followingUsername}`,
        follow : followRecord
    })

}

async function unfollowUserController(req,res){
    const followerUsername = req.user.username
    const followingUsername = req.params.username

    const isUserFollowing = await followModel.findOne({
        follower : followerUsername,
        following : followingUsername
    })

    if(!isUserFollowing){
        return res.status(400).json({
            message : `you are not following ${followingUsername}`
        })
    }

    await followModel.findByIdAndDelete(isUserFollowing._id)

    res.status(200).json({
        message : `you have unfollowed ${followingUsername}`
    })
}

module.exports = {
    followUserController,
    unfollowUserController
}