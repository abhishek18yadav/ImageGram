import {createPostService} from "../services/postService.js"
import { getAllPostsServices,deletePostServices } from "../services/postService.js";
export async function createPost(req, res) {
    
    console.log(req.file);// req.file.loc
    if (!req.file ) {
        return res.status(400).json({
            success: false,
            message: "Image is required"
        });
    }
    const post = await createPostService({
        caption: req.body.caption,
        image: req.file.location
    });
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
        const response = deletePostServices(postId);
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
        return res.status(500).json({
            success: false,
            message: "internal server error"
        });
    }
}
