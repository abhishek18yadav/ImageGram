
import express from 'express';
import {parser} from '../../config/cloudinaryConfig.js'
import {createPost, getAllPosts ,deletePost} from '../../controller/postController.js'

const router = express.Router();

router.post('/posts', parser.single('image'), createPost);
router.get('/', getAllPosts);
router.delete('/:id', deletePost);
export default router;