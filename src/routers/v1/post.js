
import express from 'express';
import {parser} from '../../config/cloudinaryConfig.js'
import {createPost, getAllPosts ,deletePost, updatePost} from '../../controller/postController.js'
import { validate } from '../../validators/zodValidators.js';
import {zodPostSchema} from '../../validators/zodPostSchema.js'
import {isAuthenticated} from '../../middlewares/authMiddleware.js'
const router = express.Router();
/**
 * @swagger
 * /posts:
 *  post:
 *      summary: Create a new post
 *      description: Create a new post
 * 
 */
router.post('/', isAuthenticated, parser.single('image'), validate(zodPostSchema), createPost);
/**
 * @swagger
 * /posts:
 *  get:
 *      summary: get all your posts
 *      description: get all your posts
 * 
 */

router.get('/', getAllPosts);
/**
 * @swagger
 * /posts/:id:
 *  delete:
 *      summary: delete  your post
 *      description: delete  your post
 * 
 */
router.delete('/:id', isAuthenticated, deletePost);
/**
 * @swagger
 * /posts/:id:
 *  put:
 *      summary: update  your post
 *      description: it deletes and then create the fresh one
 * 
 */

router.put("/:id", isAuthenticated, parser.single("image"), updatePost);
export default router;