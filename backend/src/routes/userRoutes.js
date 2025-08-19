import express from 'express';
import { updateProfile } from '../controllers/userController.js';
import { authenticate } from '../middlewares/authMiddleware.js';
import { uploadProfilePhoto } from '../middlewares/uploadProfilePhoto.js';
import { getDashboardSummary, getUserLikedPodcasts, getUserPlayHistory } from '../controllers/podcastController.js';
const router = express.Router();

router.post(
  '/update-profile',
  authenticate,
  uploadProfilePhoto,
  updateProfile
);

router.get("/play-history", authenticate, getUserPlayHistory);
router.get("/liked-podcast", authenticate, getUserLikedPodcasts);
router.get("/dashboard/summary", authenticate, getDashboardSummary);

export default router;