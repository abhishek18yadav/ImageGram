
import express from 'express';
import {parser} from '../../config/cloudinaryConfig.js'
import {createPost, getAllPosts ,deletePost} from '../../controller/postController.js'
import { validate } from '../../validators/zodValidators.js';
import {zodPostSchema} from '../../validators/zodPostSchema.js'

const router = express.Router();

router.post('/posts', parser.single('image'),validate(zodPostSchema), createPost);
router.get('/', getAllPosts);
router.delete('/:id', deletePost);
export default router;