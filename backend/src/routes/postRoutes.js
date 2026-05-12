import express from 'express';
const router = express.Router();
import {
  getPosts,
  createPost,
  deletePost,
} from '../controllers/postController.js';
import { protect } from '../middleware/authMiddleware.js';

router.route('/').get(getPosts).post(protect, createPost);
router.route('/:id').delete(protect, deletePost);

export default router;