
import { findAllPosts,countAllPosts, createPost, deletePostById } from "../repositiories/postrepositiory.js";

export const createPostService = async (createPostObject) => {
    console.log("createPostObject", createPostObject);
    const caption = createPostObject.caption?.trim();
    const image = createPostObject.image;
    const post = await createPost(caption, image);
    return post;
}
export const getAllPostsServices = async (limit, offset) => {
    const posts = await findAllPosts(limit, offset);
    const totalDocuments = await countAllPosts();
    const totalPages = Math.ceil(totalDocuments / limit);
    return { posts, totalDocuments, totalPages };
}
export const deletePostServices = async (postId) => {
    const response = await deletePostById(postId);
    return response;
}