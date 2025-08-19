import express from 'express';
import { authenticate } from '../middlewares/authMiddleware.js';
import { addComment, getComments, toggleLikeComment } from '../controllers/commentController.js';
const router = express.Router();

router.post("/", authenticate, addComment);
router.get("/:podcast_id",authenticate, getComments);
router.post("/like", authenticate, toggleLikeComment); // for future


export default router;