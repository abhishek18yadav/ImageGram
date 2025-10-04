import express from 'express';
import { getProfile } from '../../controller/userController.js';

const router = express.Router();

router.use('/profile', getProfile);


export default router;