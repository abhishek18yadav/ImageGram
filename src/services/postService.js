
import { findAllPosts,countAllPosts, createPost, deletePostById } from "../repositiories/postrepositiory.js";
import { findPostById } from "../repositiories/postrepositiory.js";
export const createPostService = async (createPostObject) => {
    console.log("createPostObject", createPostObject);
    const caption = createPostObject.caption?.trim();
    const image = createPostObject.image;
    const user = createPostObject.user;
    const post = await createPost(caption, image, user);
    
    return post;
}
export const getAllPostsServices = async (limit, offset) => {
    const posts = await findAllPosts(limit, offset);
    const totalDocuments = await countAllPosts();
    const totalPages = Math.ceil(totalDocuments / limit);
    return { posts, totalDocuments, totalPages };
}
export const deletePostServices = async (id, user) => {
    const post = await findPostById(id);
    console.log("post found, to be del");
    if (post.user != user) {
        throw {
            status: 401,
            message:"unauthorized"
        }
    }
    
    const response = await deletePostById(id);
    return response;
}