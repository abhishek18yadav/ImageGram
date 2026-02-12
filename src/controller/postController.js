import { findPostById } from "../repositiories/postrepositiory.js";
import {createPostService} from "../services/postService.js"
import { getAllPostsServices,deletePostServices } from "../services/postService.js";
export async function createPost(req, res) {
    // console.log("req,",req.user.userId);
    const userDetails = req.user;
    console.log(req.file);// req.file.loc
    if (!req.file ) {
        return res.status(400).json({
            success: false,
            message: "Image is required"
        });
    }
    const post = await createPostService({
      caption: req.body.caption,
      image: req.file.location,
      user: userDetails.userId,
    });
    // console.log("details after poplate", userDetails);
    return res.status(201).json({
        success: true,
        message: "post crested successfully",
        data: post
    });
}
export async function getAllPosts(req, res) {
    try {
        const limit = req.query.limit || 10;
        const offset = req.query.offset || 0;
        const paginatedPosts = await getAllPostsServices(limit, offset);
        return res.status(201).json({
            success: true,
            message: 'all posts fetched successfully',
            data: paginatedPosts
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "internal server error"
        });
    }
}
export async function deletePost(req,res) {
    try {
        const postId = req.params.id;
        const response = await deletePostServices(postId,req.user._id);
        if (!response) {
            return res.status(404).json({
                success: false,
                message: "post not found"
            });
        }
        return res.status(200).json({
            success: true,
            message: "post deleted successfully",
            data: response
        });
    } catch (error) {
        console.log("error in delete post", error);
        if (error.status) {
            return res.status(error.status).json({
                success: false,
                message:error.message
            })
        }
        return res.status(500).json({
            success: false,
            message: "internal server error"
        });
    }
}
export async function updatePost(req,res){
    try {
        const postId = req.params.id;
        console.log("postId",postId);
        const response = await findPostById(postId);
        if (!response) {
            return res.status(404).json({
                success: false,
                message:"post to be updated , not found"
            })
        }
        // console.log("post to be updated is", response._id.toString(), response.user.toString());
        // delate 
        const delRes = await deletePostServices(response._id.toString(), response.user.toString());
        console.log("delRes is", delRes);
        // create
        const reCreateRes = await createPostService({
            caption: req.body.caption,
            image: req.body.file,
            user:req.user.userId
        })
        return res.status(200).json({
            success: true,
            message:"post updated successfully"
        })
    } catch (error) {
        console.log("error in update post controller", error);
        if (error.status) {
            return res.status(error.status).json({
                success: false,
                message:error.message
            })
        } else {
            return res.status(404).json({
              success: false,
              message: "Internal server error"
            });
        }
    }
}
