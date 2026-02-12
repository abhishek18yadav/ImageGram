import express from 'express';
import { getProfile, signup ,signin} from '../../controller/userController.js';
import {zodSignupSchema} from '../../validators/zodSignupSchema.js'
import { validate } from '../../validators/zodValidators.js';
import { zodSigninSchema } from '../../validators/zodSigninSchema.js';
const router = express.Router();
/**
 * @swagger
 * /users/profile:
 *  get:
 *      summary: know  your profile
 *      description: your updates in application
 * 
 */
router.get('/profile', getProfile);
/**
 * @swagger
 * /users/signup:
 *  post:
 *      summary: create fresh account
 *      description: you are new ?.  create account
 * 
 */
router.post('/signup', validate(zodSignupSchema), signup);
/**
 * @swagger
 * /users/signin:
 *  post:
 *      summary: go to your existing account
 *      description: go to your existing account
 * 
 */
router.post('/signin', validate(zodSigninSchema), signin);

export default router;